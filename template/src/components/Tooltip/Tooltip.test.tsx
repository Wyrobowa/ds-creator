import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Button } from '../Button/Button.tsx';
import { Tooltip } from './Tooltip.tsx';

describe('Tooltip', () => {
  it('renders the trigger element', () => {
    render(
      <Tooltip content="Save file">
        <Button>Save</Button>
      </Tooltip>
    );
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument();
  });

  it('keeps tooltip element in DOM when not visible', () => {
    render(
      <Tooltip content="Save file">
        <Button>Save</Button>
      </Tooltip>
    );
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
    expect(screen.getByRole('tooltip')).toHaveTextContent('Save file');
  });

  it('always applies aria-describedby to the trigger', () => {
    render(
      <Tooltip content="Save file">
        <Button>Save</Button>
      </Tooltip>
    );
    const trigger = screen.getByRole('button');
    const tooltip = screen.getByRole('tooltip');
    expect(trigger).toHaveAttribute('aria-describedby', tooltip.id);
  });

  it('shows tooltip on hover', async () => {
    render(
      <Tooltip content="Tooltip text" delay={0}>
        <Button>Hover me</Button>
      </Tooltip>
    );
    const tooltip = screen.getByRole('tooltip');
    expect(tooltip).not.toHaveClass('visible');
    await userEvent.hover(screen.getByRole('button'));
    expect(tooltip).toHaveClass('visible');
  });

  it('hides tooltip on mouse leave', async () => {
    render(
      <Tooltip content="Tooltip text" delay={0}>
        <Button>Hover me</Button>
      </Tooltip>
    );
    const trigger = screen.getByRole('button');
    await userEvent.hover(trigger);
    await userEvent.unhover(trigger);
    expect(screen.getByRole('tooltip')).not.toHaveClass('visible');
  });

  it('hides tooltip on Escape key', async () => {
    render(
      <Tooltip content="Tooltip text" delay={0}>
        <Button>Focus me</Button>
      </Tooltip>
    );
    await userEvent.tab(); // focuses the button, onFocus shows the tooltip
    expect(screen.getByRole('tooltip')).toHaveClass('visible');
    await userEvent.keyboard('{Escape}');
    expect(screen.getByRole('tooltip')).not.toHaveClass('visible');
  });
});
