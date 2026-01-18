import type { Meta, StoryObj } from '@storybook/react-vite';

import { RadioButton } from './RadioButton.tsx';

const meta = {
  title: 'Components/RadioButton',
  component: RadioButton,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    disabled: {
      control: 'boolean',
    },
    error: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof RadioButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Radio Option',
    name: 'default',
  },
};

export const Group: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <RadioButton name="group" label="Option 1" defaultChecked />
      <RadioButton name="group" label="Option 2" />
      <RadioButton name="group" label="Option 3" />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <RadioButton size="sm" name="sizes" label="Small Radio" />
      <RadioButton size="md" name="sizes" label="Medium Radio" defaultChecked />
      <RadioButton size="lg" name="sizes" label="Large Radio" />
    </div>
  ),
};

export const WithHelperText: Story = {
  args: {
    label: 'Radio with helper',
    helperText: 'This is some useful information.',
    name: 'helper',
  },
};

export const Error: Story = {
  args: {
    label: 'Radio with error',
    error: true,
    helperText: 'Something went wrong.',
    name: 'error',
    defaultChecked: true,
  },
};

export const Disabled: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <RadioButton name="disabled" label="Disabled unchecked" disabled />
      <RadioButton name="disabled" label="Disabled checked" disabled defaultChecked />
    </div>
  ),
};
