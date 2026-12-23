import { execa } from 'execa';

export type GitInitResult = 'committed' | 'initialized' | 'skipped';

const COMMIT_MESSAGE = 'Initial commit from ds-creator';

/**
 * Variables that point git at another repository. Git sets them for hooks (a partial commit
 * uses a temporary GIT_INDEX_FILE), so ds-creator run from a hook or a git-driven tool would
 * otherwise write into the caller's repository.
 */
const REPO_LOCATION_VARS = [
  'GIT_DIR',
  'GIT_WORK_TREE',
  'GIT_INDEX_FILE',
  'GIT_OBJECT_DIRECTORY',
  'GIT_ALTERNATE_OBJECT_DIRECTORIES',
  'GIT_COMMON_DIR',
  'GIT_PREFIX',
  'GIT_NAMESPACE',
  'GIT_CEILING_DIRECTORIES',
];

function isolatedEnv(env: NodeJS.ProcessEnv): NodeJS.ProcessEnv {
  const clean = { ...env };
  for (const name of REPO_LOCATION_VARS) {
    delete clean[name];
  }

  return clean;
}

async function succeeds(args: string[], cwd: string, env: NodeJS.ProcessEnv) {
  try {
    await execa('git', args, { cwd, env, extendEnv: false });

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
  baseEnv: NodeJS.ProcessEnv = process.env
): Promise<GitInitResult> {
  const env = isolatedEnv(baseEnv);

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
