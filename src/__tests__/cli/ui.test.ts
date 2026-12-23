import { execa } from 'execa';
import prompts from 'prompts';
import { describe, it, expect, vi, beforeEach } from 'vitest';

import { promptViewStorybook, printNextSteps, runCommand } from '../../cli/ui.js';
import { MESSAGES } from '../../consts.js';

vi.mock('prompts');
vi.mock('execa');

describe('ui helpers', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(console, 'log').mockImplementation(() => {});
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  describe('promptViewStorybook', () => {
    it('returns true when user confirms', async () => {
      vi.mocked(prompts).mockResolvedValue({ view: true });
      // Simulate TTY
      const originalIsTTY = process.stdin.isTTY;
      process.stdin.isTTY = true;
      process.stdout.isTTY = true;

      const result = await promptViewStorybook();

      expect(result).toBe(true);
      expect(prompts).toHaveBeenCalledWith(
        expect.objectContaining({
          message: MESSAGES.STORYBOOK_PROMPT,
        }),
        expect.anything()
      );

      process.stdin.isTTY = originalIsTTY;
    });

    it('returns false when not a TTY', async () => {
      const originalIsTTY = process.stdin.isTTY;
      process.stdin.isTTY = false;

      const result = await promptViewStorybook();

      expect(result).toBe(false);
      expect(prompts).not.toHaveBeenCalled();

      process.stdin.isTTY = originalIsTTY;
    });
  });

  describe('printNextSteps', () => {
    it('logs next steps with project name', () => {
      printNextSteps('my-test-ds');
      expect(console.log).toHaveBeenCalledWith(MESSAGES.SUCCESS);
      expect(console.log).toHaveBeenCalledWith(expect.stringContaining('cd my-test-ds'));
      expect(console.log).toHaveBeenCalledWith(expect.stringContaining('npm install'));
    });

    it('uses the given package manager and skips install when already installed', () => {
      printNextSteps('my-test-ds', 'pnpm', true);
      const output = vi.mocked(console.log).mock.calls.flat().join('\n');

      expect(output).toContain('pnpm run storybook');
      expect(output).not.toContain('install');
    });
  });

  describe('runCommand', () => {
    it('executes the command and logs description', async () => {
      await runCommand('npm', ['test'], './', 'Testing');
      expect(console.log).toHaveBeenCalledWith(expect.stringContaining('Testing'));
      expect(execa).toHaveBeenCalledWith(
        'npm',
        ['test'],
        expect.objectContaining({
          cwd: './',
          stdio: 'inherit',
        })
      );
    });

    it('throws and logs error on failure', async () => {
      vi.mocked(execa).mockRejectedValue(new Error('failed'));
      await expect(runCommand('npm', ['test'], './', 'Testing')).rejects.toThrow('failed');
      expect(console.error).toHaveBeenCalledWith(expect.stringContaining('Failed to testing'));
    });
  });
});
