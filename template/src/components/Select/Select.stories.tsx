import type { Meta, StoryObj } from '@storybook/react-vite';

import { Select } from './Select.tsx';
import { Box } from '../Box/Box.tsx';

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
    fullWidth: {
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

export const Gallery: Story = {
  render: () => (
    <Box display="flex" flexDirection="column" gap={8} width="400px">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Box key={size} display="flex" flexDirection="column" gap={4}>
          <Box as="h3" margin={0} style={{ textTransform: 'capitalize' }}>
            Size: {size}
          </Box>
          <Select size={size} label="Default" options={options} />
          <Select
            size={size}
            label="With Error"
            options={options}
            error
            helperText="This field is required"
          />
          <Select size={size} label="Disabled" options={options} disabled />
        </Box>
      ))}
    </Box>
  ),
};
