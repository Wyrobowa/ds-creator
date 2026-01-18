import { describe, expect, it } from 'vitest';

import { applyTokensUnit } from '../../core/applyTokensUnit.js';
import * as fs from 'node:fs/promises';
import * as os from 'node:os';
import * as path from 'node:path';

async function setupTmpTokens(contents: string) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'ds-creator-'));
  const tokensPath = path.join(dir, 'src', 'styles');
  await fs.mkdir(tokensPath, { recursive: true });
  await fs.writeFile(path.join(tokensPath, 'tokens.css'), contents, 'utf8');
  return dir;
}

describe('applyTokensUnit', () => {
  it('converts rem to px for tokens.css', async () => {
    const dir = await setupTmpTokens(
      `:root{\n  --a: 1rem; /* 16px */\n  --b: 0.5rem; /* 8px */\n  --c: 9999px;\n}`
    );

    await applyTokensUnit({ targetDir: dir, unit: 'px' });
    const out = await fs.readFile(path.join(dir, 'src', 'styles', 'tokens.css'), 'utf8');

    expect(out).toContain('--a: 16px');
    expect(out).toContain('--b: 8px');
    expect(out).toContain('--c: 9999px');
  });

  it('converts rem to em for tokens.css', async () => {
    const dir = await setupTmpTokens(`:root{\n  --a: 1rem;\n}`);

    await applyTokensUnit({ targetDir: dir, unit: 'em' });
    const out = await fs.readFile(path.join(dir, 'src', 'styles', 'tokens.css'), 'utf8');

    expect(out).toContain('--a: 1em');
  });

  it('does nothing for rem', async () => {
    const input = `:root{\n  --a: 1rem;\n}`;
    const dir = await setupTmpTokens(input);

    await applyTokensUnit({ targetDir: dir, unit: 'rem' });
    const out = await fs.readFile(path.join(dir, 'src', 'styles', 'tokens.css'), 'utf8');
    expect(out).toBe(input);
  });
});
