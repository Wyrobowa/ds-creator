import type { Meta, StoryObj } from '@storybook/react-vite';
import { List } from './List';

const meta = {
  title: 'Components/List',
  component: List,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['unordered', 'ordered', 'none'],
    },
    spacing: {
      control: 'number',
    },
  },
} satisfies Meta<typeof List>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Unordered: Story = {
  args: {
    variant: 'unordered',
    children: (
      <>
        <List.Item>First item</List.Item>
        <List.Item>Second item</List.Item>
        <List.Item>Third item</List.Item>
      </>
    ),
  },
};

export const Ordered: Story = {
  args: {
    variant: 'ordered',
    children: (
      <>
        <List.Item>First step</List.Item>
        <List.Item>Second step</List.Item>
        <List.Item>Third step</List.Item>
      </>
    ),
  },
};

export const Spacing: Story = {
  args: {
    variant: 'unordered',
    spacing: 4,
    children: (
      <>
        <List.Item>Item with more spacing</List.Item>
        <List.Item>Item with more spacing</List.Item>
        <List.Item>Item with more spacing</List.Item>
      </>
    ),
  },
};

export const WithIcons: Story = {
  args: {
    variant: 'none',
    spacing: 2,
    children: (
      <>
        <List.Item icon="✅">Success item</List.Item>
        <List.Item icon="❌">Error item</List.Item>
        <List.Item icon="ℹ️">Info item</List.Item>
      </>
    ),
  },
};

export const Nested: Story = {
  args: {
    variant: 'unordered',
    children: (
      <>
        <List.Item>
          Parent item
          <List variant="unordered" marginTop={2}>
            <List.Item>Nested item A</List.Item>
            <List.Item>Nested item B</List.Item>
          </List>
        </List.Item>
        <List.Item>Another parent item</List.Item>
      </>
    ),
  },
};
