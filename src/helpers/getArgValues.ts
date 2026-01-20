export function getArgValue(args: string[], keys: string[]) {
  for (let i = 0; i < args.length; i++) {
    if (keys.includes(args[i])) return args[i + 1];
  }

  return undefined;
}
