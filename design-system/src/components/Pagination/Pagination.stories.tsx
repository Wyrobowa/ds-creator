import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Pagination } from './Pagination.tsx';

const meta = {
  title: 'Components/Pagination',
  component: Pagination,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    count: 24,
    page: 6,
  },
};

export const Compact: Story = {
  args: {
    count: 12,
    page: 5,
    siblingCount: 0,
    boundaryCount: 1,
    showEllipsis: true,
    size: 'xs',
  },
};

export const Minimal: Story = {
  args: {
    count: 10,
    page: 4,
    showFirstLast: false,
    showPrevNext: false,
    showEllipsis: false,
  },
};

export const WithEllipsis: Story = {
  args: {
    count: 40,
    page: 20,
    siblingCount: 1,
    boundaryCount: 2,
    showEllipsis: true,
  },
};

export const FirstPage: Story = {
  args: {
    count: 12,
    page: 1,
  },
};

export const LastPage: Story = {
  args: {
    count: 12,
    page: 12,
  },
};

export const Disabled: Story = {
  args: {
    count: 18,
    page: 7,
    disabled: true,
  },
};

export const CustomLabels: Story = {
  args: {
    count: 16,
    page: 8,
    labels: {
      first: '<<',
      prev: '<',
      next: '>',
      last: '>>',
    },
  },
};

export const VariantIntent: Story = {
  args: {
    count: 20,
    page: 9,
    variant: 'subtle',
    intent: 'info',
    activeVariant: 'solid',
    activeIntent: 'info',
  },
};

export const WithActions: Story = {
  args: {
    count: 24,
    page: 6,
  },
  render: () => <WithActionsStory />,
};

const WithActionsStory = () => {
  const [page, setPage] = useState(3);

  return (
    <Pagination
      count={18}
      page={page}
      onPageChange={(nextPage) => {
        setPage(nextPage);
        console.log('onPageChange', nextPage);
      }}
      onFirstClick={(nextPage) => console.log('onFirstClick', nextPage)}
      onPrevClick={(nextPage) => console.log('onPrevClick', nextPage)}
      onNextClick={(nextPage) => console.log('onNextClick', nextPage)}
      onLastClick={(nextPage) => console.log('onLastClick', nextPage)}
      labels={{ first: 'First', prev: 'Previous', next: 'Next', last: 'Last' }}
    />
  );
};
