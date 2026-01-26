import type { Meta, StoryObj } from '@storybook/react-vite';

import { Select } from './Select.tsx';

const meta = {
  title: 'Components/Select',
  component: Select,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    error: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

const options = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3', disabled: true },
  { value: 'option4', label: 'Option 4' },
];

export const Default: Story = {
  args: {
    label: 'Select option',
    options,
    helperText: 'Please select an option from the list.',
  },
};

export const WithError: Story = {
  args: {
    label: 'Select option',
    options,
    error: true,
    helperText: 'This field is required.',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Select option',
    options,
    disabled: true,
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
    label: 'Small Select',
    options,
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    label: 'Large Select',
    options,
  },
};
