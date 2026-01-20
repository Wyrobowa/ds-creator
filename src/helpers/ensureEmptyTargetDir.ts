import * as fs from 'node:fs';
import * as fse from 'fs-extra';
import prompts from 'prompts';

type Params = {
  targetDir: string;
  displayName: string;
  force?: boolean;
};

export type EnsureDirResult = 'ok' | 'rename' | 'cancelled';

export async function ensureEmptyTargetDir({
  targetDir,
  displayName,
  force = false,
}: Params): Promise<EnsureDirResult> {
  if (!fs.existsSync(targetDir)) return 'ok';

  if (force) {
    await fse.remove(targetDir);
    return 'ok';
  }

  const res = await prompts(
    {
      type: 'confirm',
      name: 'overwrite',
      message: `Directory "${displayName}" already exists. Overwrite?`,
      initial: false,
    },
    {
      onCancel: () => null,
    }
  );

  if (!res) return 'cancelled';
  if (!res.overwrite) return 'rename';

  await fse.remove(targetDir);
  return 'ok';
}
