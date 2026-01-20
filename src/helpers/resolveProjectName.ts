import { getArgValue } from './getArgValues.js';

export async function resolveProjectName(args: string[]) {
  const positional = args.find((a) => !a.startsWith('-'));
  const flagged = getArgValue(args, ['-p', '--project']);

  return positional ?? flagged ?? null;
}
