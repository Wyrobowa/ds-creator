let verbose = false;

export function setVerbose(enabled: boolean): void {
  verbose = enabled;
}

export function isVerbose(): boolean {
  return verbose;
}

export function logVerbose(...args: unknown[]): void {
  if (verbose) {
    console.log('[verbose]', ...args);
  }
}
