import { execa } from 'execa';
import semver from 'semver';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const type = process.argv[2]; // 'cli', 'ds', or 'all'
const isPrerelease = process.argv.includes('--prerelease');
let prereleaseTag = isPrerelease ? process.argv[process.argv.indexOf('--prerelease') + 1] : null;

if (isPrerelease && (!prereleaseTag || prereleaseTag.startsWith('-'))) {
  prereleaseTag = 'alpha';
}

async function getLatestTag(prefix) {
  try {
    const { stdout } = await execa('git', ['tag', '-l', `${prefix}*`, '--sort=-v:refname']);
    const tags = stdout.split('\n').filter(Boolean);
    return tags[0] || null;
  } catch {
    return null;
  }
}

async function tagExists(tag) {
  try {
    const { stdout } = await execa('git', ['tag', '-l', tag]);
    return stdout.trim() === tag;
  } catch {
    return false;
  }
}

async function runRelease() {
  console.log(`🚀 Starting release wrapper for type: ${type}`);

  const releaseConfigs = {
    cli: {
      prefix: 'v',
      command: 'release:cli:internal',
      pkgPath: 'package.json',
    },
    ds: {
      prefix: 'design-system-v',
      command: 'release:ds:internal',
      pkgPath: 'design-system/package.json',
    },
  };

  if (type === 'all') {
    console.log('Running release:all...');
    // For release:all, we'll try to detect if we need a force bump for either CLI or DS
    const cliTag = await getLatestTag('v');
    const dsTag = await getLatestTag('design-system-v');

    let extraArgs = [];
    let cliBump = false;
    let dsBump = false;

    if (cliTag) {
      const cliVer = cliTag.replace('v', '');
      const cliPkg = JSON.parse(readFileSync(join(process.cwd(), 'package.json'), 'utf8'));
      if (cliPkg.version && semver.valid(cliPkg.version) && semver.lte(cliPkg.version, cliVer)) {
        cliBump = true;
      }
    }

    if (dsTag) {
      const dsVer = dsTag.replace('design-system-v', '');
      const dsPkg = JSON.parse(
        readFileSync(join(process.cwd(), 'design-system/package.json'), 'utf8')
      );
      if (dsPkg.version && semver.valid(dsPkg.version) && semver.lte(dsPkg.version, dsVer)) {
        dsBump = true;
      }
    }

    const isDryRun = process.argv.includes('--dry-run');

    if (cliBump || dsBump) {
      console.log('⚠️ Amendment/Force-push detected in synchronized release.');

      const nextCli = cliTag
        ? semver.inc(cliTag.replace('v', ''), isPrerelease ? 'prerelease' : 'patch', prereleaseTag)
        : null;
      const nextDs = dsTag
        ? semver.inc(
            dsTag.replace('design-system-v', ''),
            isPrerelease ? 'prerelease' : 'patch',
            prereleaseTag
          )
        : null;

      // Take the max of nextCli and nextDs to keep them in sync
      let nextVer = null;
      if (nextCli && nextDs) {
        nextVer = semver.gt(nextCli, nextDs) ? nextCli : nextDs;
      } else {
        nextVer = nextCli || nextDs;
      }

      if (nextVer) {
        console.log(`Forcing synchronized version to: ${nextVer}`);
        extraArgs = ['--release-as', nextVer];
      }
    }

    let allArgs = [...process.argv.slice(3)];
    allArgs = [...allArgs, ...extraArgs];

    // If we have --release-as, we MUST remove --prerelease because standard-version 9.x
    // bug causes it to set version to 'null' if both are present.
    if (allArgs.includes('--release-as')) {
      const prereleaseIdx = allArgs.indexOf('--prerelease');
      if (prereleaseIdx !== -1) {
        allArgs.splice(prereleaseIdx, 2); // remove --prerelease and its value
      }
    }

    // First call to bump both packages and update root CHANGELOG
    await execa('npm', ['run', 'release:all:internal', '--', ...allArgs], {
      stdio: 'inherit',
    });

    const cliPkg = JSON.parse(readFileSync(join(process.cwd(), 'package.json'), 'utf8'));
    const finalVer = cliPkg.version;

    if (!finalVer || finalVer === 'null') {
      throw new Error(`Invalid version detected in package.json after release: ${finalVer}`);
    }

    // Second call to update design-system/CHANGELOG.md with the SAME version
    console.log(`Updating design-system/CHANGELOG.md for version ${finalVer}...`);
    await execa(
      'npm',
      [
        'run',
        'release:ds:internal',
        '--',
        '--release-as',
        finalVer,
        '--skip.bump',
        '--skip.commit',
        ...(isDryRun ? ['--dry-run'] : []),
      ],
      {
        stdio: 'inherit',
      }
    );

    let finalCliTag = `v${finalVer}`;
    let finalDsTag = `design-system-v${finalVer}`;

    if ((await tagExists(finalCliTag)) || (await tagExists(finalDsTag))) {
      console.log(`⚠️ One of the tags already exists. Finding a unique synchronized version...`);
      let nextVer = finalVer;
      while ((await tagExists(`v${nextVer}`)) || (await tagExists(`design-system-v${nextVer}`))) {
        nextVer = semver.inc(nextVer, isPrerelease ? 'prerelease' : 'patch', prereleaseTag);
      }
      finalCliTag = `v${nextVer}`;
      finalDsTag = `design-system-v${nextVer}`;
      console.log(`Using unique synchronized version: ${nextVer}`);
    }

    if (isDryRun) {
      console.log('--- DRY RUN: No tags will be created ---');
      return;
    }

    console.log(`✅ Release:all completed. Tagging with ${finalCliTag} and ${finalDsTag}`);

    await execa('git', ['tag', '-a', finalCliTag, '-m', `chore(release): ${finalCliTag}`]);
    await execa('git', ['tag', '-a', finalDsTag, '-m', `chore(release): ${finalDsTag}`]);
    return;
  }

  const config = releaseConfigs[type];
  if (!config) {
    console.error(`Invalid release type: ${type}`);
    process.exit(1);
  }

  await handleRelease(config);
}

async function isTagUnique(ver) {
  const cliTag = `v${ver}`;
  const dsTag = `design-system-v${ver}`;
  return !(await tagExists(cliTag)) && !(await tagExists(dsTag));
}

async function handleRelease(config, checkOnly = false) {
  const latestTag = await getLatestTag(config.prefix);
  if (!latestTag) {
    if (!checkOnly) {
      await execa('npm', ['run', config.command, ...process.argv.slice(3)], { stdio: 'inherit' });
    }
    return;
  }

  const latestVersion = latestTag.replace(config.prefix, '');

  // Get current version from package.json
  const pkg = JSON.parse(readFileSync(join(process.cwd(), config.pkgPath), 'utf8'));
  const currentPkgVersion = pkg.version;

  console.log(`Latest tag: ${latestTag} (version: ${latestVersion})`);
  console.log(`Current package.json version: ${currentPkgVersion}`);

  // standard-version will look at reachable tags.
  // If we amended, the reachable tag is probably older than latestTag.

  let extraArgs = [];
  let allArgs = [...process.argv.slice(3)];

  // If latestTag exists in the whole repo but might not be reachable,
  // or if currentPkgVersion is <= latestVersion, we might need a force bump.
  if (
    currentPkgVersion &&
    semver.valid(currentPkgVersion) &&
    semver.lte(currentPkgVersion, latestVersion)
  ) {
    console.log('⚠️ Amendment or force-push detected (or version was not bumped).');

    let nextVersion;
    if (isPrerelease && prereleaseTag) {
      nextVersion = semver.inc(latestVersion, 'prerelease', prereleaseTag);
    } else {
      // If the latest tag was a prerelease, and we are NOT doing a prerelease now,
      // it means we are merging to main. We should ideally follow what standard-version would do.
      // But standard-version will think the current version is currentPkgVersion.
      // If we force a 'patch', it will be based on currentPkgVersion.
      // If currentPkgVersion is 0.1.0 and latestTag is 0.1.1-alpha.0,
      // semver.inc(0.1.1-alpha.0, 'patch') gives 0.1.1.
      nextVersion = semver.inc(latestVersion, 'patch');
    }

    console.log(`Forcing next version to: ${nextVersion}`);
    extraArgs = ['--release-as', nextVersion];
  }

  if (!checkOnly) {
    const isDryRun = process.argv.includes('--dry-run');

    let finalArgs = [...allArgs, ...extraArgs];
    // If we have --release-as, we MUST remove --prerelease because standard-version 9.x
    // bug causes it to set version to 'null' if both are present.
    if (finalArgs.includes('--release-as')) {
      const prereleaseIdx = finalArgs.indexOf('--prerelease');
      if (prereleaseIdx !== -1) {
        finalArgs.splice(prereleaseIdx, 2); // remove --prerelease and its value
      }
    }

    await execa('npm', ['run', config.command, '--', ...finalArgs], { stdio: 'inherit' });

    const pkg = JSON.parse(readFileSync(join(process.cwd(), config.pkgPath), 'utf8'));
    const finalVer = pkg.version;

    if (!finalVer || finalVer === 'null') {
      throw new Error(`Invalid version detected in ${config.pkgPath} after release: ${finalVer}`);
    }

    let finalTag = `${config.prefix}${finalVer}`;

    if (!(await isTagUnique(finalVer))) {
      console.log(`⚠️ Tag collision detected for version ${finalVer}. Finding a unique tag...`);
      let nextVer = finalVer;
      while (!(await isTagUnique(nextVer))) {
        nextVer = semver.inc(nextVer, isPrerelease ? 'prerelease' : 'patch', prereleaseTag);
      }
      finalTag = `${config.prefix}${nextVer}`;
      console.log(`Using unique tag: ${finalTag}`);
    }

    if (isDryRun) {
      console.log('--- DRY RUN: No tags will be created ---');
      return;
    }

    console.log(`✅ Release completed. Tagging with ${finalTag}`);
    await execa('git', ['tag', '-a', finalTag, '-m', `chore(release): ${finalTag}`]);
  }
}

runRelease().catch((err) => {
  console.error('Release wrapper failed:', err);
  process.exit(1);
});
