import { describe, it, expect } from 'vitest';

import { detectPackageManager } from '../../cli/packageManager.js';

describe('detectPackageManager', () => {
  it.each([
    ['npm/11.6.0 node/v24.11.0 darwin arm64 workspaces/false', 'npm'],
    ['pnpm/10.20.0 npm/? node/v24.11.0 darwin arm64', 'pnpm'],
    ['yarn/4.10.3 npm/? node/v24.11.0 darwin arm64', 'yarn'],
    ['bun/1.3.2 npm/? node/v24.11.0 darwin arm64', 'bun'],
  ])('reads %s as %s', (userAgent, expected) => {
    expect(detectPackageManager({ npm_config_user_agent: userAgent })).toBe(expected);
  });

  it('falls back to npm when the user agent is missing or unknown', () => {
    expect(detectPackageManager({})).toBe('npm');
    expect(detectPackageManager({ npm_config_user_agent: 'deno/2.5.0' })).toBe('npm');
  });
});
