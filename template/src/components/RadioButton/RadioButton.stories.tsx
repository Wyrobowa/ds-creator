import type { Meta, StoryObj } from '@storybook/react-vite';

import { RadioButton } from './RadioButton.tsx';
import { Box } from '../Box/Box.tsx';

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
    <Box display="flex" flexDirection="column" gap={3}>
      <RadioButton name="group" label="Option 1" defaultChecked />
      <RadioButton name="group" label="Option 2" />
      <RadioButton name="group" label="Option 3" />
    </Box>
  ),
};

export const Sizes: Story = {
  render: () => (
    <Box display="flex" flexDirection="column" gap={4}>
      <RadioButton size="sm" name="sizes" label="Small Radio" />
      <RadioButton size="md" name="sizes" label="Medium Radio" defaultChecked />
      <RadioButton size="lg" name="sizes" label="Large Radio" />
    </Box>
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
    <Box display="flex" flexDirection="column" gap={3}>
      <RadioButton name="disabled" label="Disabled unchecked" disabled />
      <RadioButton name="disabled" label="Disabled checked" disabled defaultChecked />
    </Box>
  ),
};

export const Gallery: Story = {
  render: () => (
    <Box display="flex" flexDirection="column" gap={8}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Box key={size} display="flex" flexDirection="column" gap={4}>
          <Box as="h3" margin={0} style={{ textTransform: 'capitalize' }}>
            Size: {size}
          </Box>
          <Box display="flex" gap={4}>
            <RadioButton size={size} name={`radio-${size}`} label="Default" />
            <RadioButton size={size} name={`radio-${size}`} label="Checked" defaultChecked />
            <RadioButton
              size={size}
              name={`radio-helper-${size}`}
              label="With helper"
              helperText="Help text"
            />
            <RadioButton
              size={size}
              name={`radio-error-${size}`}
              label="Error"
              error
              helperText="Error text"
            />
            <RadioButton size={size} name={`radio-disabled-${size}`} label="Disabled" disabled />
          </Box>
        </Box>
      ))}
    </Box>
  ),
};
