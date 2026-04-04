import prompts, { PromptObject } from 'prompts';
import { describe, it, expect, vi, beforeEach } from 'vitest';

import { promptProjectName } from '../../cli/promptProjectName.js';
import { DEFAULT_PROJECT_NAME } from '../../consts.js';

type PromptValidate = (value: string) => boolean | string;

vi.mock('prompts');

describe('promptProjectName', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns the trimmed project name from prompt', async () => {
    vi.mocked(prompts).mockResolvedValue({ projectName: '  new-ds  ' });

    const result = await promptProjectName();

    expect(result).toBe('new-ds');
  });

  it('returns default project name if input is empty', async () => {
    vi.mocked(prompts).mockResolvedValue({ projectName: '' });

    const result = await promptProjectName();

    expect(result).toBe(DEFAULT_PROJECT_NAME);
  });

  it('returns null if prompt is cancelled', async () => {
    vi.mocked(prompts).mockResolvedValue(null as never);

    const result = await promptProjectName();

    expect(result).toBeNull();
  });

  it('uses custom message if provided', async () => {
    vi.mocked(prompts).mockResolvedValue({ projectName: 'my-ds' });
    const message = 'Custom question?';

    await promptProjectName(message);

    expect(prompts).toHaveBeenCalledWith(
      expect.objectContaining({
        message: message,
      }),
      expect.anything()
    );
  });

  it('validates that name is required', async () => {
    vi.mocked(prompts).mockResolvedValue({ projectName: 'my-ds' });

    await promptProjectName();

    const firstPromptConfig = vi.mocked(prompts).mock.calls[0]?.[0] as PromptObject;
    if (!firstPromptConfig?.validate) {
      throw new Error('Expected prompts validate() to be provided');
    }

    const validate = firstPromptConfig.validate as unknown as PromptValidate;

    expect(validate('  ')).toBe('Name is required');
    expect(validate('valid')).toBe(true);
    expect(validate('.')).toBe('Name cannot be "." or ".."');
    expect(validate('..')).toBe('Name cannot be "." or ".."');
    expect(validate('/absolute/path')).toBe('Name cannot be an absolute path');
  });
});
