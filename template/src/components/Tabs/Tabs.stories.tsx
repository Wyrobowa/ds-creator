import type { Meta, StoryObj } from '@storybook/react-vite';

import { Tabs } from './Tabs.tsx';

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

const items = [
  { id: 'account', label: 'Account', content: 'Account settings and information.' },
  { id: 'password', label: 'Password', content: 'Change your password and security settings.' },
  {
    id: 'notifications',
    label: 'Notifications',
    content: 'Manage your email and push notifications.',
  },
];

export const Line: Story = {
  args: {
    variant: 'line',
    items,
  },
};

export const Pill: Story = {
  args: {
    variant: 'pill',
    items,
  },
};

export const WithDisabled: Story = {
  args: {
    items: [
      ...items,
      { id: 'billing', label: 'Billing', content: 'Billing history and methods.', disabled: true },
    ],
  },
};
