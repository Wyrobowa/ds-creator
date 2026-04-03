import prompts from 'prompts';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

import { promptTokenUnit } from '../../cli/promptTokenUnit.js';
import { MESSAGES } from '../../consts.js';

vi.mock('prompts');

describe('promptTokenUnit', () => {
  const originalStdinIsTTY = process.stdin.isTTY;
  const originalStdoutIsTTY = process.stdout.isTTY;

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    process.stdin.isTTY = originalStdinIsTTY;
    process.stdout.isTTY = originalStdoutIsTTY;
  });

  it('defaults to rem in non-TTY (headless) environment', async () => {
    process.stdin.isTTY = false;
    process.stdout.isTTY = false;

    const result = await promptTokenUnit();

    expect(result).toBe('rem');
    expect(prompts).not.toHaveBeenCalled();
  });

  it('defaults to rem when only stdin is not a TTY', async () => {
    process.stdin.isTTY = false;
    process.stdout.isTTY = true;

    const result = await promptTokenUnit();

    expect(result).toBe('rem');
    expect(prompts).not.toHaveBeenCalled();
  });

  it('prompts user in TTY environment and returns selected unit', async () => {
    process.stdin.isTTY = true;
    process.stdout.isTTY = true;
    vi.mocked(prompts).mockResolvedValue({ unit: 'px' });

    const result = await promptTokenUnit();

    expect(result).toBe('px');
    expect(prompts).toHaveBeenCalledWith(
      expect.objectContaining({
        message: MESSAGES.UNIT_PROMPT,
        type: 'select',
        name: 'unit',
      }),
      expect.anything()
    );
  });

  it('returns rem when prompt result is missing unit (cancelled via onCancel)', async () => {
    process.stdin.isTTY = true;
    process.stdout.isTTY = true;
    vi.mocked(prompts).mockResolvedValue({});

    const result = await promptTokenUnit();

    expect(result).toBe('rem');
  });

  it('returns em when user selects em', async () => {
    process.stdin.isTTY = true;
    process.stdout.isTTY = true;
    vi.mocked(prompts).mockResolvedValue({ unit: 'em' });

    const result = await promptTokenUnit();

    expect(result).toBe('em');
  });

  it('returns rem when user selects rem', async () => {
    process.stdin.isTTY = true;
    process.stdout.isTTY = true;
    vi.mocked(prompts).mockResolvedValue({ unit: 'rem' });

    const result = await promptTokenUnit();

    expect(result).toBe('rem');
  });
});
