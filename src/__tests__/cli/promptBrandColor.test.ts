import prompts from 'prompts';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

import { promptBrandColor } from '../../cli/promptBrandColor.js';
import { MESSAGES } from '../../consts.js';

vi.mock('prompts');

describe('promptBrandColor', () => {
  const originalStdin = process.stdin.isTTY;
  const originalStdout = process.stdout.isTTY;

  beforeEach(() => {
    vi.clearAllMocks();
    process.stdin.isTTY = true;
    process.stdout.isTTY = true;
  });

  afterEach(() => {
    process.stdin.isTTY = originalStdin;
    process.stdout.isTTY = originalStdout;
  });

  it('returns the default without asking when there is no TTY', async () => {
    process.stdin.isTTY = false;

    expect(await promptBrandColor('#123456')).toBe('#123456');
    expect(prompts).not.toHaveBeenCalled();
  });

  it('asks and normalizes the answer', async () => {
    vi.mocked(prompts).mockResolvedValue({ brand: 'E11D48' });

    expect(await promptBrandColor()).toBe('#e11d48');
    expect(prompts).toHaveBeenCalledWith(
      expect.objectContaining({ message: MESSAGES.BRAND_PROMPT, initial: '#3b82f6' }),
      expect.anything()
    );
  });

  it('validates hex input', async () => {
    vi.mocked(prompts).mockResolvedValue({ brand: '#000000' });
    await promptBrandColor();
    const { validate } = vi.mocked(prompts).mock.calls[0][0] as {
      validate: (v: string) => true | string;
    };

    expect(validate('#fa0')).toBe(true);
    expect(validate('blue')).toBe(MESSAGES.BRAND_INVALID);
  });
});
