#!/usr/bin/env node
import * as path from 'node:path';
import * as process from 'node:process';
import { fileURLToPath } from 'node:url';

import { createProjectFromTemplate } from './helpers/createProjectFromTemplate.js';
import { ensureEmptyTargetDir } from './helpers/ensureEmptyTargetDir.js';
import { resolveProjectName } from './helpers/resolveProjectName.js';
import { promptProjectName } from './helpers/promptProjectName.js';
import { printHelp } from './helpers/printHelp.js';
import * as fs from 'node:fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
  const args = process.argv.slice(2);

  if (args.includes('--help') || args.includes('-h')) {
    printHelp();
    return;
  }

  const force = args.includes('--force');

  let projectName = await resolveProjectName(args);

  if (!projectName) {
    projectName = await promptProjectName();
    if (!projectName) {
      console.log('\nCancelled.');
      process.exit(1);
    }
  }

  const templateDir = path.resolve(__dirname, '..', 'template');

  // Loop until we have a usable target dir or user cancels
  while (true) {
    const targetDir = path.resolve(process.cwd(), projectName);

    // Headless safety: require --force
    if (fs.existsSync(targetDir) && !process.stdin.isTTY && !force) {
      console.error(
        `❌ Target directory already exists: ${projectName}. Use --force to overwrite.`
      );
      process.exit(1);
    }

    const status = await ensureEmptyTargetDir({
      targetDir,
      displayName: projectName,
      force,
    });

    if (status === 'cancelled') {
      console.log('\nCancelled.');
      process.exit(1);
    }

    if (status === 'rename') {
      const nextName = await promptProjectName(
        'That directory already exists. What would you like to name your design system instead?'
      );
      if (!nextName) {
        console.log('\nCancelled.');
        process.exit(1);
      }
      projectName = nextName;
      continue;
    }

    // status === 'ok'
    await createProjectFromTemplate({ templateDir, targetDir, projectName });

    console.log('\n✅ Done!');
    console.log(`\nNext:\n  cd ${projectName}\n  npm install\n  npm run storybook\n`);
    return;
  }
}

main().catch((err) => {
  console.error('\n❌ Error:', err?.message ?? err);
  process.exit(1);
});
