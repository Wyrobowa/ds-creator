import type { Meta, StoryObj } from '@storybook/react-vite';

import { Divider } from './Divider.tsx';
import { Box } from '../Box/Box.tsx';
import { Text } from '../Text/Text.tsx';

const meta = {
  title: 'Components/Divider',
  component: Divider,
  tags: ['autodocs'],
  args: {
    orientation: 'horizontal',
  },
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {};

export const Inset: Story = {
  args: {
    inset: '1rem',
    thickness: 2,
  },
};

export const Spacing: Story = {
  render: () => (
    <Box>
      <Text>Above content</Text>
      <Divider spacing="1rem" />
      <Text>Below content</Text>
    </Box>
  ),
};

export const Vertical: Story = {
  render: () => (
    <Box display="flex" alignItems="center" gap={4} height="64px">
      <Text>Left section</Text>
      <Divider orientation="vertical" spacing="1rem" />
      <Text>Right section</Text>
    </Box>
  ),
};
