import type { Meta, StoryObj } from '@storybook/react';

import { Accordion } from './Accordion.tsx';

const meta: Meta<typeof Accordion> = {
  title: 'Components/Accordion',
  component: Accordion,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Accordion>;

const items = [
  {
    id: '1',
    title: 'Section 1',
    content: 'This is the content of section 1. It can contain any elements.',
  },
  {
    id: '2',
    title: 'Section 2',
    content: 'This is the content of section 2. It is also very interesting.',
  },
  {
    id: '3',
    title: 'Disabled Section',
    content: 'You should not see this.',
    isDisabled: true,
  },
];

export const Default: Story = {
  args: {
    items,
  },
};

export const AllowMultiple: Story = {
  args: {
    items,
    allowMultiple: true,
  },
};

export const DefaultExpanded: Story = {
  args: {
    items,
    defaultExpanded: ['1'],
  },
};
