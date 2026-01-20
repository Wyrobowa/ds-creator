import type { Meta, StoryObj } from '@storybook/react-vite';

import { Switch } from './Switch.tsx';

const meta = {
  title: 'Components/Switch',
  component: Switch,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Dark Mode',
  },
};

export const Checked: Story = {
  args: {
    label: 'Enable push notifications',
    defaultChecked: true,
  },
};

export const WithHelperText: Story = {
  args: {
    label: 'Public Profile',
    helperText: 'Making your profile public allows others to find you.',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled setting',
    disabled: true,
  },
};
