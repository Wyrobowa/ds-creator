import type { Meta, StoryObj } from '@storybook/react-vite';

import { Input } from './Input.tsx';
import { Box } from '../Box/Box.tsx';

const meta = {
  title: 'Components/Input',
  component: Input,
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
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
    helperText: 'We will never share your email.',
  },
};

export const WithError: Story = {
  args: {
    label: 'Password',
    placeholder: 'Enter password',
    error: true,
    helperText: 'Password is too short.',
    defaultValue: '123',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter username',
    disabled: true,
    defaultValue: 'janedoe',
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
    label: 'Small Input',
    placeholder: 'Small input',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    label: 'Large Input',
    placeholder: 'Large input',
  },
};

export const All: Story = {
  name: 'Gallery',
  render: () => (
    <Box display="flex" flexDirection="column" gap={8} width="400px">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Box key={size} display="flex" flexDirection="column" gap={4}>
          <Box as="h3" margin={0} style={{ textTransform: 'capitalize' }}>
            Size: {size}
          </Box>
          <Input size={size} label="Default" placeholder="Default placeholder" />
          <Input
            size={size}
            label="With Error"
            placeholder="Error placeholder"
            error
            helperText="This field is required"
          />
          <Input
            size={size}
            label="Disabled"
            placeholder="Disabled placeholder"
            disabled
            defaultValue="Some value"
          />
        </Box>
      ))}
    </Box>
  ),
};
