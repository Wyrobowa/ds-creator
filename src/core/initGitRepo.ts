import { execa } from 'execa';

export type GitInitResult = 'committed' | 'initialized' | 'skipped';

const COMMIT_MESSAGE = 'Initial commit from ds-creator';

async function succeeds(args: string[], cwd: string, env?: NodeJS.ProcessEnv) {
  try {
    await execa('git', args, { cwd, env });

    return true;
  } catch {
    return false;
  }
}

/**
 * Turns the new project into a git repository with a first commit.
 *
 * - `skipped`: git isn't installed, or the project sits inside an existing repository.
 * - `initialized`: the repository exists but the commit failed (usually no git identity).
 * - `committed`: repository and first commit created.
 */
export async function initGitRepo(
  targetDir: string,
  env?: NodeJS.ProcessEnv
): Promise<GitInitResult> {
  if (!(await succeeds(['--version'], targetDir, env))) {
    return 'skipped';
  }

  if (await succeeds(['rev-parse', '--is-inside-work-tree'], targetDir, env)) {
    return 'skipped';
  }

  if (!(await succeeds(['init', '--quiet'], targetDir, env))) {
    return 'skipped';
  }

  const committed =
    (await succeeds(['add', '--all'], targetDir, env)) &&
    (await succeeds(['commit', '--quiet', '--no-verify', '-m', COMMIT_MESSAGE], targetDir, env));

  return committed ? 'committed' : 'initialized';
}
