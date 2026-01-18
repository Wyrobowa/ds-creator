export function resolveProjectName(args: string[]): string | null {
  const positional = args.find((a) => !a.startsWith('-'));
  return positional ?? null;
}
