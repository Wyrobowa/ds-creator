import type { Meta, StoryObj } from '@storybook/react-vite';

import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from './Table.tsx';
import { Badge } from '../Badge/Badge.tsx';
import { Button } from '../Button/Button.tsx';

const meta = {
  title: 'Components/Table',
  component: Table,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    striped: { control: 'boolean' },
    hoverable: { control: 'boolean' },
    dense: { control: 'boolean' },
  },
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

const data = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Editor', status: 'Active' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Viewer', status: 'Inactive' },
  { id: 4, name: 'Alice Williams', email: 'alice@example.com', role: 'Admin', status: 'Active' },
];

export const Default: Story = {
  render: (args) => (
    <Table {...args}>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Role</TableHead>
          <TableHead>Status</TableHead>
          <TableHead align="right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((row) => (
          <TableRow key={row.id}>
            <TableCell>{row.name}</TableCell>
            <TableCell>{row.email}</TableCell>
            <TableCell>{row.role}</TableCell>
            <TableCell>
              <Badge
                intent={row.status === 'Active' ? 'success' : 'neutral'}
                variant="subtle"
                size="sm"
              >
                {row.status}
              </Badge>
            </TableCell>
            <TableCell align="right">
              <Button variant="subtle" size="xs">
                Edit
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};

export const Striped: Story = {
  ...Default,
  args: {
    striped: true,
  },
};

export const Hoverable: Story = {
  ...Default,
  args: {
    hoverable: true,
  },
};

export const Dense: Story = {
  ...Default,
  args: {
    dense: true,
  },
};

export const TanStackTableExample: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'This example shows how you could wrap TanStack Table using our Table components. (Simulated integration)',
      },
    },
  },
  render: (args) => {
    // This is a simplified example of how TanStack table would render.
    // In a real scenario, you'd use flexRender, getHeaderGroups, getRowModel, etc.
    return (
      <Table {...args}>
        <TableHeader>
          <TableRow>
            <TableHead>Column A</TableHead>
            <TableHead>Column B</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Data A1</TableCell>
            <TableCell>Data B1</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Data A2</TableCell>
            <TableCell>Data B2</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    );
  },
};
