#!/usr/bin/env node

import { ensureEmptyTargetDir } from './cli/ensureEmptyTargetDir.js';
import { printHelp } from './cli/printHelp.js';
import { promptProjectName } from './cli/promptProjectName.js';
import { resolveProjectName } from './cli/resolveProjectName.js';
import { promptViewStorybook, printNextSteps, runCommand } from './cli/ui.js';
import { MESSAGES } from './consts.js';
import { scaffoldProject } from './core/scaffoldProject.js';
import * as fs from 'node:fs';
import * as path from 'node:path';
import * as process from 'node:process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function main() {
  const args = process.argv.slice(2);

  if (args.includes('--help') || args.includes('-h')) {
    printHelp();
    return;
  }

  const force = args.includes('--force');
  let projectName = resolveProjectName(args);

  if (!projectName) {
    projectName = await promptProjectName();
    if (!projectName) {
      console.log(MESSAGES.CANCELLED);
      process.exit(1);
    }
  }

  const templateDir = path.resolve(__dirname, '..', 'template');

  // Loop until we have a usable target dir or user cancels
  while (true) {
    const targetDir = path.resolve(process.cwd(), projectName);

    // Headless safety: require --force
    if (fs.existsSync(targetDir) && !process.stdin.isTTY && !force) {
      console.error(MESSAGES.DIR_EXISTS_ERROR(projectName));
      process.exit(1);
    }

    const status = await ensureEmptyTargetDir({
      targetDir,
      displayName: projectName,
      force,
    });

    if (status === 'cancelled') {
      console.log(MESSAGES.CANCELLED);
      process.exit(1);
    }

    if (status === 'rename') {
      const nextName = await promptProjectName(MESSAGES.RENAME_PROMPT);
      if (!nextName) {
        console.log(MESSAGES.CANCELLED);
        process.exit(1);
      }
      projectName = nextName;
      continue;
    }

    // status === 'ok'
    await scaffoldProject({ templateDir, targetDir, projectName });

    const viewStorybookNow = await promptViewStorybook();

    if (viewStorybookNow) {
      await runCommand('npm', ['install'], targetDir, MESSAGES.INSTALLING);
      await runCommand('npm', ['run', 'storybook'], targetDir, MESSAGES.STARTING_STORYBOOK);
    } else {
      printNextSteps(projectName);
    }
    return;
  }
}

main().catch((err) => {
  console.error(MESSAGES.ERROR_PREFIX, err?.message ?? err);
  process.exit(1);
});
