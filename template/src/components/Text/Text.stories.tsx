import type { Meta, StoryObj } from '@storybook/react-vite';

import { Text } from './Text.tsx';
import { Box } from '../Box/Box.tsx';

const meta = {
  title: 'Components/Text',
  component: Text,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'h1',
        'h2',
        'h3',
        'h4',
        'h5',
        'h6',
        'body-lg',
        'body-md',
        'body-sm',
        'label',
        'code',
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
      options: ['main', 'subtle', 'subtle', 'on-brand', 'danger', 'success', 'warning', 'info'],
    },
    as: {
      control: 'text',
    },
    margin: { control: 'number' },
    marginX: { control: 'number' },
    marginY: { control: 'number' },
    marginTop: { control: 'number' },
    marginBottom: { control: 'number' },
    marginLeft: { control: 'number' },
    marginRight: { control: 'number' },
    padding: { control: 'number' },
    paddingX: { control: 'number' },
    paddingY: { control: 'number' },
    paddingTop: { control: 'number' },
    paddingBottom: { control: 'number' },
    paddingLeft: { control: 'number' },
    paddingRight: { control: 'number' },
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Tharaday Typography',
    variant: 'body-md',
  },
};

export const Spacing: Story = {
  args: {
    children: '',
  },
  render: () => (
    <Box display="flex" flexDirection="column" gap={4} border padding={4}>
      <Box border backgroundColor="subtle">
        <Text padding={4} margin={4}>
          Text with Padding 4 and Margin 4
        </Text>
      </Box>
      <Box border backgroundColor="subtle">
        <Text marginTop={8} marginBottom={2} paddingX={6}>
          Text with marginTop 8, marginBottom 2 and paddingX 6
        </Text>
      </Box>
    </Box>
  ),
};

export const Headings: Story = {
  args: {
    children: '',
  },
  render: () => (
    <Box display="flex" flexDirection="column" gap={4}>
      <Text variant="h1">Heading 1</Text>
      <Text variant="h2">Heading 2</Text>
      <Text variant="h3">Heading 3</Text>
      <Text variant="h4">Heading 4</Text>
      <Text variant="h5">Heading 5</Text>
      <Text variant="h6">Heading 6</Text>
    </Box>
  ),
};

export const Body: Story = {
  args: {
    children: '',
  },
  render: () => (
    <Box display="flex" flexDirection="column" gap={4}>
      <Text variant="body-lg">Body Large: The quick brown fox jumps over the lazy dog.</Text>
      <Text variant="body-md">
        Body Medium (Default): The quick brown fox jumps over the lazy dog.
      </Text>
      <Text variant="body-sm">Body Small: The quick brown fox jumps over the lazy dog.</Text>
    </Box>
  ),
};

export const Other: Story = {
  args: {
    children: '',
  },
  render: () => (
    <Box display="flex" flexDirection="column" gap={4}>
      <Text variant="label">Label / Overline Text</Text>
      <Text variant="code">const typography = 'awesome';</Text>
    </Box>
  ),
};

export const Colors: Story = {
  args: {
    children: '',
  },
  render: () => (
    <Box display="flex" flexDirection="column" gap={2}>
      <Text color="main">Main Text Color</Text>
      <Text color="subtle">Subtle Text Color</Text>
      <Text color="info">Info Text Color</Text>
      <Text color="success">Success Text Color</Text>
      <Text color="warning">Warning Text Color</Text>
      <Text color="danger">Danger Text Color</Text>
      <Box padding={2} backgroundColor="main" borderRadius="sm">
        <Text color="on-brand">On Brand Text Color</Text>
      </Box>
    </Box>
  ),
};

export const NoWrap: Story = {
  args: {
    children:
      'This is a very long text that should be truncated when the container is small. It will show ellipsis at the end.',
    noWrap: true,
  },
  render: (args) => (
    <Box width="200px" border padding={2}>
      <Text {...args} />
    </Box>
  ),
};
