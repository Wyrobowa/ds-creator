import type { Meta, StoryObj } from '@storybook/react-vite';

import { Card, CardHeader, CardContent, CardFooter } from './Card.tsx';
import { Button } from '../Button/Button.tsx';

const meta = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    padding: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg'],
    },
    shadow: {
      control: 'select',
      options: ['none', 'sm', 'md'],
    },
    bordered: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Card {...args} style={{ width: '400px' }}>
      <CardHeader 
        title="Card Title" 
        subtitle="This is a card subtitle providing more context." 
      />
      <CardContent>
        <p style={{ margin: 0, fontFamily: 'var(--ds-font-family-base)', color: 'var(--ds-color-fg-main)' }}>
          This is the main content area of the card. You can put any components or text here.
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="outline" size="sm">Cancel</Button>
        <Button variant="solid" size="sm" intent="info">Confirm</Button>
      </CardFooter>
    </Card>
  ),
};

export const Simple: Story = {
  render: (args) => (
    <Card {...args} style={{ width: '300px' }}>
      <CardContent>
        <p style={{ margin: 0, fontFamily: 'var(--ds-font-family-base)', color: 'var(--ds-color-fg-main)' }}>
          A simple card with only content and no border.
        </p>
      </CardContent>
    </Card>
  ),
  args: {
    bordered: false,
    shadow: 'md',
  },
};
