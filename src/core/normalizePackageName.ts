export const normalizePackageName = (input: string) => {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-._]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[._-]+/, '')
    .replace(/[._-]+$/, '');
};
