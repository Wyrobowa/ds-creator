import type { Meta, StoryObj } from '@storybook/react-vite';

import { Badge } from './Badge.tsx';

const meta = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    intent: {
      control: 'select',
      options: ['neutral', 'success', 'warning', 'danger', 'info'],
    },
    variant: {
      control: 'select',
      options: ['solid', 'subtle', 'outline'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Solid: Story = {
  args: {
    variant: 'solid',
    children: 'Badge',
    intent: 'neutral',
  },
};

export const Subtle: Story = {
  args: {
    variant: 'subtle',
    children: 'Subtle Badge',
    intent: 'success',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Outline Badge',
    intent: 'danger',
  },
};

export const Success: Story = {
  args: {
    intent: 'success',
    children: 'Success',
  },
};

export const Warning: Story = {
  args: {
    intent: 'warning',
    children: 'Warning',
  },
};

export const Danger: Story = {
  args: {
    intent: 'danger',
    children: 'Danger',
  },
};

export const Info: Story = {
  args: {
    intent: 'info',
    children: 'Info',
  },
};
