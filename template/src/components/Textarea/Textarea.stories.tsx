import type { Meta, StoryObj } from '@storybook/react-vite';

import { Textarea } from './Textarea.tsx';
import { Box } from '../Box/Box.tsx';

const meta = {
  title: 'Components/Textarea',
  component: Textarea,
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
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Bio',
    placeholder: 'Tell us about yourself',
    helperText: 'Brief description for your profile.',
  },
};

export const WithError: Story = {
  args: {
    label: 'Comments',
    placeholder: 'Enter your comments',
    error: true,
    helperText: 'This field is required.',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Notes',
    placeholder: 'Read-only notes',
    disabled: true,
    defaultValue: 'This note cannot be edited.',
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
    label: 'Small Textarea',
    placeholder: 'Small textarea',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    label: 'Large Textarea',
    placeholder: 'Large textarea',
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
          <Textarea size={size} label="Default" placeholder="Default placeholder" />
          <Textarea
            size={size}
            label="With Error"
            placeholder="Error placeholder"
            error
            helperText="This field is required"
          />
          <Textarea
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
