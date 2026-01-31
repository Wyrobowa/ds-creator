import type { Meta, StoryObj } from '@storybook/react';

import { Dropdown } from './Dropdown.tsx';

const meta: Meta<typeof Dropdown> = {
  title: 'Components/Dropdown',
  component: Dropdown,
  tags: ['autodocs'],
  argTypes: {
    onChange: { action: 'changed' },
  },
};

export default meta;
type Story = StoryObj<typeof Dropdown>;

const options = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry', description: 'Sweet red fruit' },
  { value: 'dragonfruit', label: 'Dragonfruit', disabled: true },
  { value: 'elderberry', label: 'Elderberry' },
];

export const Default: Story = {
  args: {
    options,
    placeholder: 'Select a fruit',
  },
};

export const WithLabel: Story = {
  args: {
    options,
    label: 'Fruits',
    helperText: 'Choose your favorite fruit',
  },
};

export const WithValue: Story = {
  args: {
    options,
    label: 'Prefilled',
    defaultValue: 'cherry',
  },
};

export const Error: Story = {
  args: {
    options,
    label: 'Fruit selection',
    error: true,
    helperText: 'This field is required',
  },
};

export const Disabled: Story = {
  args: {
    options,
    label: 'Disabled dropdown',
    disabled: true,
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <Dropdown options={options} size="sm" placeholder="Small" />
      <Dropdown options={options} size="md" placeholder="Medium" />
      <Dropdown options={options} size="lg" placeholder="Large" />
    </div>
  ),
};

export const FullWidth: Story = {
  args: {
    options,
    label: 'Full Width',
    fullWidth: true,
  },
  render: (args) => (
    <div style={{ width: '400px' }}>
      <Dropdown {...args} />
    </div>
  ),
};
