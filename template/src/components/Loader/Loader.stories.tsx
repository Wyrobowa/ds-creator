import type { Meta, StoryObj } from '@storybook/react-vite';

import { Loader } from './Loader.tsx';
import { Box } from '../Box/Box.tsx';

const meta = {
  title: 'Components/Loader',
  component: Loader,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    intent: {
      control: 'select',
      options: ['neutral', 'info', 'success', 'warning', 'danger'],
    },
  },
} satisfies Meta<typeof Loader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    size: 'md',
    intent: 'info',
  },
};

export const Intents: Story = {
  render: () => (
    <Box display="flex" gap={6} alignItems="center">
      <Loader intent="neutral" />
      <Loader intent="info" />
      <Loader intent="success" />
      <Loader intent="warning" />
      <Loader intent="danger" />
    </Box>
  ),
};

export const Sizes: Story = {
  render: () => (
    <Box display="flex" gap={6} alignItems="center">
      <Loader size="sm" />
      <Loader size="md" />
      <Loader size="lg" />
    </Box>
  ),
};

export const All: Story = {
  name: 'Gallery',
  render: () => (
    <Box display="flex" flexDirection="column" gap={8}>
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Box key={size} display="flex" flexDirection="column" gap={4}>
          <Box as="h3" margin={0} style={{ textTransform: 'capitalize' }}>
            Size: {size}
          </Box>
          <Box display="flex" gap={6} alignItems="center">
            {(['neutral', 'info', 'success', 'warning', 'danger'] as const).map((intent) => (
              <Loader key={intent} size={size} intent={intent} />
            ))}
          </Box>
        </Box>
      ))}
    </Box>
  ),
};
