#!/usr/bin/env node

import { ensureEmptyTargetDir } from './cli/ensureEmptyTargetDir.js';
import { detectPackageManager } from './cli/packageManager.js';
import { parseCliArgs } from './cli/parseCliArgs.js';
import { printHelp } from './cli/printHelp.js';
import { promptBrandColor } from './cli/promptBrandColor.js';
import { promptProjectName } from './cli/promptProjectName.js';
import { promptTokenUnit } from './cli/promptTokenUnit.js';
import { promptViewStorybook, printNextSteps, runCommand } from './cli/ui.js';
import { DEFAULT_PROJECT_NAME, MESSAGES } from './consts.js';
import { initGitRepo } from './core/initGitRepo.js';
import { loadConfig } from './core/loadConfig.js';
import { resolveTemplateInfo } from './core/resolveTemplateInfo.js';
import { scaffoldProject } from './core/scaffoldProject.js';
import { CliError, EXIT_CODES } from './errors.js';
import { setVerbose } from './logger.js';
import * as fs from 'node:fs';
import * as path from 'node:path';
import * as process from 'node:process';
import { fileURLToPath } from 'node:url';

const cwd = fs.realpathSync(process.cwd());

export async function resolveTargetDir(
  baseDir: string,
  initialName: string,
  force: boolean,
  interactive = true
): Promise<{ targetDir: string; resolvedName: string }> {
  let resolvedName = initialName;

  while (true) {
    const targetDir = path.resolve(baseDir, resolvedName);

    // Headless or --yes: never prompt, require --force
    if (fs.existsSync(targetDir) && (!process.stdin.isTTY || !interactive) && !force) {
      console.error(MESSAGES.DIR_EXISTS_ERROR(resolvedName));
      process.exit(EXIT_CODES.INPUT);
    }

    const status = await ensureEmptyTargetDir({ targetDir, displayName: resolvedName, force });

    if (status === 'cancelled') {
      console.log(MESSAGES.CANCELLED);
      process.exit(EXIT_CODES.INPUT);
    }

    if (status === 'ok') {
      return { targetDir, resolvedName };
    }

    // status === 'rename'
    const nextName = await promptProjectName(MESSAGES.RENAME_PROMPT);
    if (!nextName) {
      console.log(MESSAGES.CANCELLED);
      process.exit(EXIT_CODES.INPUT);
    }
    resolvedName = nextName;
  }
}

export async function main() {
  const cli = parseCliArgs(process.argv.slice(2));

  if (cli.help) {
    printHelp();
    return;
  }

  const config = loadConfig(cwd);
  const force = cli.force || config.force === true;
  setVerbose(cli.verbose);
  let projectName = cli.projectName;

  if (!projectName && cli.yes) {
    projectName = DEFAULT_PROJECT_NAME;
  }

  if (!projectName) {
    projectName = await promptProjectName();
    if (!projectName) {
      console.log(MESSAGES.CANCELLED);
      process.exit(EXIT_CODES.INPUT);
    }
  }

  const presetUnit = cli.unit ?? (cli.yes ? (config.unit ?? 'rem') : undefined);
  const tokenUnit = presetUnit ?? (await promptTokenUnit(config.unit));
  const brand = cli.brand ?? (cli.yes ? config.brand : await promptBrandColor(config.brand));

  console.log(`\n🔍 Resolving template...`);
  const templateInfo = resolveTemplateInfo();
  console.log(`   Using template from: ${templateInfo.templateDir}`);

  const { targetDir, resolvedName } = await resolveTargetDir(cwd, projectName, force, !cli.yes);

  await scaffoldProject({
    templateDir: templateInfo.templateDir,
    templatePackageJsonPath: templateInfo.packageJsonPath,
    targetDir,
    projectName: resolvedName,
    tokenUnit,
    brand,
  });

  const pm = detectPackageManager();
  let installed = false;

  if (cli.install) {
    try {
      await runCommand(pm, ['install'], targetDir, MESSAGES.INSTALLING);
      installed = true;
    } catch {
      console.warn(MESSAGES.INSTALL_FAILED(`${pm} install`));
    }
  }

  if (cli.git) {
    const git = await initGitRepo(targetDir);
    if (git === 'committed') {
      console.log(`\n${MESSAGES.GIT_COMMITTED}`);
    } else if (git === 'initialized') {
      console.warn(`\n${MESSAGES.GIT_NOT_COMMITTED}`);
    }
  }

  const viewStorybookNow = installed && !cli.yes ? await promptViewStorybook() : false;

  if (viewStorybookNow) {
    await runCommand(pm, ['run', 'storybook'], targetDir, MESSAGES.STARTING_STORYBOOK);
  } else {
    printNextSteps(resolvedName, pm, installed);
  }
}

// Only auto-run when executed directly (not when imported by tests or other modules).
const isMain = (() => {
  try {
    return fileURLToPath(import.meta.url) === fs.realpathSync(process.argv[1] ?? '');
  } catch {
    return false;
  }
})();

if (isMain) {
  main().catch((err) => {
    console.error(MESSAGES.ERROR_PREFIX, err?.message ?? err);
    process.exit(err instanceof CliError ? err.exitCode : EXIT_CODES.ERROR);
  });
}
