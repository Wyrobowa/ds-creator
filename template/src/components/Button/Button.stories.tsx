import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { Button } from './Button.tsx';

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

export const Gallery: Story = {
  name: 'Gallery',
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {(['solid', 'subtle', 'outline'] as const).map((variant) => (
        <div key={variant} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <h3 style={{ margin: 0, textTransform: 'capitalize' }}>{variant}</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {(['brand', 'neutral', 'success', 'warning', 'danger'] as const).map((intent) => (
              <div key={intent} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((size) => (
                  <Button key={size} variant={variant} intent={intent} size={size}>
                    Button
                  </Button>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
};
