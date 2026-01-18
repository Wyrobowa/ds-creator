import { describe, it, expect } from 'vitest';

import { normalizePackageName } from '../../core/normalizePackageName.js';

describe('normalizePackageName', () => {
  it('lowercases and trims input', () => {
    expect(normalizePackageName('  MyPackage  ')).toBe('mypackage');
  });

  it('replaces spaces and invalid characters with hyphens', () => {
    expect(normalizePackageName('My Package Name')).toBe('my-package-name');
    expect(normalizePackageName('My@Package!Name')).toBe('my-package-name');
  });

  it('collapses multiple hyphens into one', () => {
    expect(normalizePackageName('my---package----name')).toBe('my-package-name');
  });

  it('removes leading and trailing separators', () => {
    expect(normalizePackageName('-my-package-')).toBe('my-package');
    expect(normalizePackageName('._my-package._')).toBe('my-package');
  });

  it('keeps dots and underscores inside the name', () => {
    expect(normalizePackageName('my.package_name')).toBe('my.package_name');
  });

  it('handles emojis and non-latin characters', () => {
    expect(normalizePackageName('Mój pakiet 🚀')).toBe('m-j-pakiet');
  });

  it('returns empty string if nothing valid remains', () => {
    expect(normalizePackageName('---')).toBe('');
    expect(normalizePackageName(' 😺 ')).toBe('');
  });
});
