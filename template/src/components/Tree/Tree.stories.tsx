import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tree } from './Tree';

const meta = {
  title: 'Components/Tree',
  component: Tree,
  tags: ['autodocs'],
} satisfies Meta<typeof Tree>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Simple: Story = {
  args: {
    data: {
      name: 'John Doe',
      age: 30,
      city: 'New York',
    },
  },
};

export const Nested: Story = {
  args: {
    data: {
      user: {
        id: 1,
        profile: {
          firstName: 'Jane',
          lastName: 'Smith',
          hobbies: ['reading', 'coding', 'hiking'],
        },
      },
      status: 'active',
      lastLogin: null,
    },
  },
};

export const ArrayOnly: Story = {
  args: {
    data: [
      { id: 1, text: 'Item 1' },
      { id: 2, text: 'Item 2', children: [1, 2, 3] },
    ],
  },
};

export const Primitive: Story = {
  args: {
    data: 'Hello World',
  },
};

export const NullValue: Story = {
  args: {
    data: null,
  },
};

export const Collapsed: Story = {
  args: {
    data: {
      nested: {
        deeply: {
          data: 'hidden',
        },
      },
      array: [1, 2, 3],
    },
    defaultExpanded: false,
  },
};

export const ExpandedByDefault: Story = {
  args: {
    data: {
      nested: {
        deeply: {
          data: 'visible',
        },
      },
    },
    defaultExpanded: true,
  },
};

export const CustomIcons: Story = {
  args: {
    data: {
      folder1: {
        file1: 'content',
      },
      folder2: {
        file2: 'content',
      },
    },
    expandIcon: '+',
    collapseIcon: '-',
  },
};

export const EmptyStructures: Story = {
  args: {
    data: {
      emptyObj: {},
      emptyArray: [],
      nullValue: null,
      undefinedValue: undefined,
      notEmpty: [1],
    },
  },
};
