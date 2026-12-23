import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fs from 'node:fs';
import * as os from 'node:os';
import * as path from 'node:path';
import { loadConfig } from '../../core/loadConfig.js';

let tmpDir: string;

beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ds-creator-config-'));
});

afterEach(() => {
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

describe('loadConfig', () => {
  it('returns empty config when no file exists', () => {
    expect(loadConfig(tmpDir)).toEqual({});
  });

  it('returns empty config for invalid JSON', () => {
    fs.writeFileSync(path.join(tmpDir, '.ds-creator.json'), 'not json');
    expect(loadConfig(tmpDir)).toEqual({});
  });

  it('reads unit from config', () => {
    fs.writeFileSync(path.join(tmpDir, '.ds-creator.json'), JSON.stringify({ unit: 'px' }));
    expect(loadConfig(tmpDir)).toEqual({ unit: 'px' });
  });

  it('reads force from config', () => {
    fs.writeFileSync(path.join(tmpDir, '.ds-creator.json'), JSON.stringify({ force: true }));
    expect(loadConfig(tmpDir)).toEqual({ force: true });
  });

  it('ignores invalid unit values', () => {
    fs.writeFileSync(path.join(tmpDir, '.ds-creator.json'), JSON.stringify({ unit: 'vw' }));
    expect(loadConfig(tmpDir)).toEqual({});
  });

  it('ignores non-boolean force values', () => {
    fs.writeFileSync(path.join(tmpDir, '.ds-creator.json'), JSON.stringify({ force: 'yes' }));
    expect(loadConfig(tmpDir)).toEqual({});
  });

  it('reads a valid brand colour and ignores an invalid one', () => {
    const configPath = path.join(tmpDir, '.ds-creator.json');
    fs.writeFileSync(configPath, JSON.stringify({ brand: 'E11D48' }));
    expect(loadConfig(tmpDir).brand).toBe('#e11d48');

    fs.writeFileSync(configPath, JSON.stringify({ brand: 'red' }));
    expect(loadConfig(tmpDir).brand).toBeUndefined();
  });

  it('reads both unit and force together', () => {
    fs.writeFileSync(
      path.join(tmpDir, '.ds-creator.json'),
      JSON.stringify({ unit: 'em', force: true })
    );
    expect(loadConfig(tmpDir)).toEqual({ unit: 'em', force: true });
  });
});
