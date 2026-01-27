import type { Meta, StoryObj } from '@storybook/react';

import { Accordion } from './Accordion.tsx';
import { Badge } from '../Badge/Badge.tsx';
import { Button } from '../Button/Button.tsx';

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
    variant: 'default',
  },
};

export const Ghost: Story = {
  args: {
    items,
    variant: 'ghost',
  },
};

export const Bordered: Story = {
  args: {
    items,
    variant: 'bordered',
  },
};

export const Separated: Story = {
  args: {
    items,
    variant: 'separated',
  },
};

export const Small: Story = {
  args: {
    items,
    size: 'sm',
  },
};

export const Large: Story = {
  args: {
    items,
    size: 'lg',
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

export const ComplexContent: Story = {
  args: {
    items: [
      {
        id: '1',
        title: 'Mixed Content',
        content: (
          <div>
            <p style={{ marginBottom: '16px' }}>
              This section contains various elements to demonstrate flexibility.
            </p>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              <Badge intent="success">Active</Badge>
              <Badge intent="info">New</Badge>
            </div>
            <p style={{ marginBottom: '16px' }}>
              You can nest buttons, images, or even other components here.
            </p>
            <Button size="sm">Action Item</Button>
          </div>
        ),
      },
      {
        id: '2',
        title: 'Long Text',
        content: (
          <div>
            <p style={{ marginBottom: '12px' }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
              exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <p>
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
              officia deserunt mollit anim id est laborum.
            </p>
          </div>
        ),
      },
    ],
  },
};

export const WithPeek: Story = {
  args: {
    items,
    showPeek: true,
    peekHeight: '60px',
  },
};
