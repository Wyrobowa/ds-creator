#!/usr/bin/env node
import * as path from 'node:path';
import * as process from 'node:process';
import { fileURLToPath } from 'node:url';

import { createProjectFromTemplate } from './createProjectFromTemplate.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function printHelp() {
  console.log(`
    Usage:
      ds-creator <project-name>
    
    Example:
      ds-creator my-design-system
  `);
}

async function main() {
  const args = process.argv.slice(2);
  const projectName = args[0];

  if (!projectName || projectName === '-h' || projectName === '--help') {
    printHelp();
    process.exit(projectName ? 0 : 1);
  }

  const templateDir = path.resolve(__dirname, '..', 'template');
  const targetDir = path.resolve(process.cwd(), projectName);

  await createProjectFromTemplate({
    templateDir,
    targetDir,
    projectName,
  });

  console.log('\n✅ Done!');
  console.log(`\nNext:\n  cd ${projectName}\n  npm install\n  npm run storybook\n`);
}

main().catch((err) => {
  console.error('\n❌ Error:', err?.message ?? err);
  process.exit(1);
});
