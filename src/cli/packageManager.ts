export type PackageManager = 'npm' | 'pnpm' | 'yarn' | 'bun';

const KNOWN: readonly PackageManager[] = ['pnpm', 'yarn', 'bun', 'npm'];

/**
 * Detects which package manager started the CLI (`npx`, `pnpm dlx`, `yarn dlx`, `bunx`)
 * from the `npm_config_user_agent` variable they all set, e.g. "pnpm/10.2.0 npm/? node/v24".
 * Falls back to npm.
 */
export function detectPackageManager(env: NodeJS.ProcessEnv = process.env): PackageManager {
  const name = env.npm_config_user_agent?.split('/')[0]?.trim();

  return KNOWN.find((pm) => pm === name) ?? 'npm';
}
