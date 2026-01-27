import type { Meta, StoryObj } from '@storybook/react';

import { Tooltip } from './Tooltip.tsx';
import { Button } from '../Button/Button.tsx';

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '200px',
          width: '100%',
        }}
      >
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Top: Story = {
  args: {
    content: 'Tooltip content',
    children: <Button>Hover me</Button>,
    position: 'top',
  },
};

export const Bottom: Story = {
  args: {
    content: 'Tooltip content',
    children: <Button>Hover me</Button>,
    position: 'bottom',
  },
};

export const Left: Story = {
  args: {
    content: 'Tooltip content',
    children: <Button>Hover me</Button>,
    position: 'left',
  },
};

export const Right: Story = {
  args: {
    content: 'Tooltip content',
    children: <Button>Hover me</Button>,
    position: 'right',
  },
};

export const LightVariant: Story = {
  args: {
    content: 'Light Tooltip',
    children: <Button variant="subtle">Hover me (Light)</Button>,
    variant: 'light',
  },
};
