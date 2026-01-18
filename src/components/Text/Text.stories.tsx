import type { Meta, StoryObj } from '@storybook/react-vite';

import { Text } from './Text';

const meta = {
  title: 'Components/Text',
  component: Text,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 
        'body-lg', 'body-md', 'body-sm', 
        'label', 'code'
      ],
    },
    align: {
      control: 'select',
      options: ['left', 'center', 'right', 'justify'],
    },
    weight: {
      control: 'select',
      options: ['regular', 'medium', 'bold'],
    },
    color: {
      control: 'select',
      options: ['main', 'subtle', 'muted', 'on-brand', 'danger', 'success', 'warning', 'info'],
    },
    as: {
      control: 'text',
    },
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Design System Typography',
    variant: 'body-md',
  },
};

export const Headings: Story = {
  args: {
    children: '',
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Text variant="h1">Heading 1</Text>
      <Text variant="h2">Heading 2</Text>
      <Text variant="h3">Heading 3</Text>
      <Text variant="h4">Heading 4</Text>
      <Text variant="h5">Heading 5</Text>
      <Text variant="h6">Heading 6</Text>
    </div>
  ),
};

export const Body: Story = {
  args: {
    children: '',
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Text variant="body-lg">Body Large: The quick brown fox jumps over the lazy dog.</Text>
      <Text variant="body-md">Body Medium (Default): The quick brown fox jumps over the lazy dog.</Text>
      <Text variant="body-sm">Body Small: The quick brown fox jumps over the lazy dog.</Text>
    </div>
  ),
};

export const Other: Story = {
  args: {
    children: '',
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Text variant="label">Label / Overline Text</Text>
      <Text variant="code">const typography = 'awesome';</Text>
    </div>
  ),
};

export const Colors: Story = {
  args: {
    children: '',
  },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <Text color="main">Main Text Color</Text>
      <Text color="subtle">Subtle Text Color</Text>
      <Text color="muted">Muted Text Color</Text>
      <Text color="info">Info Text Color</Text>
      <Text color="success">Success Text Color</Text>
      <Text color="warning">Warning Text Color</Text>
      <Text color="danger">Danger Text Color</Text>
      <div style={{ padding: '8px', backgroundColor: 'var(--ds-color-neutral-main)', borderRadius: '4px' }}>
        <Text color="on-brand">On Brand Text Color</Text>
      </div>
    </div>
  ),
};

export const NoWrap: Story = {
  args: {
    children: 'This is a very long text that should be truncated when the container is small. It will show ellipsis at the end.',
    noWrap: true,
  },
  render: (args) => (
    <div style={{ width: '200px', border: '1px solid var(--ds-color-border-neutral-main)', padding: '8px' }}>
      <Text {...args} />
    </div>
  ),
};
