import type { Meta, StoryObj } from '@storybook/react-vite';

import { ProgressBar } from './ProgressBar.tsx';

const meta = {
  title: 'Components/ProgressBar',
  component: ProgressBar,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    value: {
      control: { type: 'range', min: 0, max: 100 },
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    intent: {
      control: 'select',
      options: ['info', 'success', 'warning', 'danger'],
    },
  },
} satisfies Meta<typeof ProgressBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: 40,
    showLabel: true,
    label: 'Loading files...',
  },
};

export const Intents: Story = {
  args: {
    value: 50,
  },
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '300px' }}>
      <ProgressBar {...args} intent="info" label="Info" value={25} showLabel />
      <ProgressBar {...args} intent="success" label="Success" value={50} showLabel />
      <ProgressBar {...args} intent="warning" label="Warning" value={75} showLabel />
      <ProgressBar {...args} intent="danger" label="Danger" value={100} showLabel />
    </div>
  ),
};

export const Sizes: Story = {
  args: {
    value: 50,
  },
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '300px' }}>
      <ProgressBar {...args} size="sm" label="Small" value={40} />
      <ProgressBar {...args} size="md" label="Medium" value={60} />
      <ProgressBar {...args} size="lg" label="Large" value={80} />
    </div>
  ),
};
