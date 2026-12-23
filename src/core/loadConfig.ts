import { normalizeHex } from './applyBrandColor.js';
import type { TokenUnit } from '../cli/promptTokenUnit.js';
import * as fs from 'node:fs';
import * as path from 'node:path';

const VALID_UNITS = new Set<string>(['rem', 'em', 'px']);

export type Config = {
  unit?: TokenUnit;
  force?: boolean;
  brand?: string;
};

/**
 * Loads optional user config from `.ds-creator.json` in the given directory.
 * Unknown or invalid fields are silently ignored.
 */
export function loadConfig(cwd: string): Config {
  const configPath = path.join(cwd, '.ds-creator.json');
  try {
    const raw = fs.readFileSync(configPath, 'utf8');
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const config: Config = {};

    if (typeof parsed.unit === 'string' && VALID_UNITS.has(parsed.unit)) {
      config.unit = parsed.unit as TokenUnit;
    }

    if (typeof parsed.force === 'boolean') {
      config.force = parsed.force;
    }

    if (typeof parsed.brand === 'string') {
      const brand = normalizeHex(parsed.brand);
      if (brand) {
        config.brand = brand;
      }
    }

    return config;
  } catch {
    return {};
  }
}
