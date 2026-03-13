import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { Button } from './Button.tsx';
import { Box } from '../Box/Box.tsx';

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: { onClick: fn() },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Solid: Story = {
  args: {
    variant: 'solid',
    children: 'Button',
  },
};

export const Subtle: Story = {
  args: {
    variant: 'subtle',
    children: 'Button',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Button',
  },
};

export const ExtraSmall: Story = {
  args: {
    size: 'xs',
    children: 'Button',
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
    children: 'Button',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    children: 'Button',
  },
};

export const ExtraLarge: Story = {
  args: {
    size: 'xl',
    children: 'Button',
  },
};

export const All: Story = {
  name: 'Gallery',
  render: () => (
    <Box display="flex" flexDirection="column" gap={8}>
      {(['solid', 'subtle', 'outline'] as const).map((variant) => (
        <Box key={variant} display="flex" flexDirection="column" gap={4}>
          <Box as="h3" margin={0} style={{ textTransform: 'capitalize' }}>
            {variant}
          </Box>
          <Box display="flex" flexWrap="wrap" gap={4}>
            {(['neutral', 'success', 'warning', 'danger', 'info'] as const).map((intent) => (
              <Box key={intent} display="flex" gap={2} alignItems="center">
                {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
                  <Button key={size} variant={variant} intent={intent} size={size}>
                    Button
                  </Button>
                ))}
              </Box>
            ))}
          </Box>
        </Box>
      ))}
    </Box>
  ),
};
