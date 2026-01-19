import type { Meta, StoryObj } from '@storybook/react-vite';

import { Box } from './Box.tsx';

const meta = {
  title: 'Components/Box',
  component: Box,
  tags: ['autodocs'],
  argTypes: {
    display: {
      control: 'select',
      options: ['block', 'flex', 'inline-flex', 'grid', 'inline-block', 'none'],
    },
    padding: {
      control: 'select',
      options: [0, 1, 2, 3, 4, 6, 8, 12, 14],
    },
    gap: {
      control: 'select',
      options: [0, 1, 2, 3, 4, 6, 8, 12, 14],
    },
    flexDirection: {
      control: 'select',
      options: ['row', 'column', 'row-reverse', 'column-reverse'],
    },
    alignItems: {
      control: 'select',
      options: ['stretch', 'flex-start', 'center', 'flex-end', 'baseline'],
    },
    justifyContent: {
      control: 'select',
      options: ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'],
    },
  },
} satisfies Meta<typeof Box>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'This is a Box component',
    padding: 4,
    style: { border: '1px solid #ccc' },
  },
};

export const FlexRow: Story = {
  args: {
    display: 'flex',
    flexDirection: 'row',
    gap: 4,
    padding: 4,
    style: { border: '1px solid #ccc' },
    children: (
      <>
        <div style={{ padding: '10px', background: '#eee' }}>Item 1</div>
        <div style={{ padding: '10px', background: '#eee' }}>Item 2</div>
        <div style={{ padding: '10px', background: '#eee' }}>Item 3</div>
      </>
    ),
  },
};

export const FlexColumn: Story = {
  args: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    padding: 4,
    style: { border: '1px solid #ccc' },
    children: (
      <>
        <div style={{ padding: '10px', background: '#eee' }}>Item 1</div>
        <div style={{ padding: '10px', background: '#eee' }}>Item 2</div>
        <div style={{ padding: '10px', background: '#eee' }}>Item 3</div>
      </>
    ),
  },
};

export const CustomElement: Story = {
  args: {
    as: 'section',
    padding: 8,
    style: { background: '#f0f0f0', borderRadius: '8px' },
    children: 'This box is rendered as a <section> element',
  },
};
