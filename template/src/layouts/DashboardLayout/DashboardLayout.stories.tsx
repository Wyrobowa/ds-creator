import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { DashboardLayout } from './DashboardLayout.tsx';
import { Badge } from '../../components/Badge/Badge.tsx';
import type { BadgeIntent } from '../../components/Badge/Badge.types.ts';
import { Box } from '../../components/Box/Box.tsx';
import { Breadcrumbs, BreadcrumbItem } from '../../components/Breadcrumbs/Breadcrumbs.tsx';
import { Button } from '../../components/Button/Button.tsx';
import { Card, CardHeader, CardContent } from '../../components/Card/Card.tsx';
import { Text } from '../../components/Text/Text.tsx';

const meta = {
  title: 'Examples/Layouts/Dashboard',
  component: DashboardLayout,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    headerTitle: 'DS Creator',
    onLogin: fn(),
    onLogout: fn(),
    onCreateAccount: fn(),
  },
} satisfies Meta<typeof DashboardLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

const logo = (
  <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
    <g fill="none" fillRule="evenodd">
      <path
        d="M10 0h12a10 10 0 0110 10v12a10 10 0 01-10 10H10A10 10 0 010 22V10A10 10 0 0110 0z"
        fill="#3b82f6"
      />
      <path d="M16 8l8 12H8l8-12z" fill="#FFF" />
    </g>
  </svg>
);

export const Overview: Story = {
  args: {
    headerLogo: logo,
    user: { name: 'Design Creator' },
    breadcrumbs: (
      <Breadcrumbs>
        <BreadcrumbItem href="#">Home</BreadcrumbItem>
        <BreadcrumbItem isCurrent>Dashboard</BreadcrumbItem>
      </Breadcrumbs>
    ),
    actions: (
      <Box display="flex" gap={2}>
        <Button size="sm" variant="outline">
          Export
        </Button>
        <Button size="sm" variant="solid" intent="info">
          New Component
        </Button>
      </Box>
    ),
    stats: (
      <Box display="grid" gridTemplateColumns="repeat(4, 1fr)" gap={4}>
        <Card padding="md">
          <CardHeader title="Total Components" />
          <CardContent>
            <Text variant="h3">12</Text>
            <Badge intent="success" size="sm">
              +2 this week
            </Badge>
          </CardContent>
        </Card>
        <Card padding="md">
          <CardHeader title="Active Tokens" />
          <CardContent>
            <Text variant="h3">156</Text>
            <Badge intent="neutral" size="sm">
              Stable
            </Badge>
          </CardContent>
        </Card>
        <Card padding="md">
          <CardHeader title="System Health" />
          <CardContent>
            <Text variant="h3">98%</Text>
            <Badge intent="info" size="sm">
              Optimal
            </Badge>
          </CardContent>
        </Card>
        <Card padding="md">
          <CardHeader title="Open Issues" />
          <CardContent>
            <Text variant="h3">3</Text>
            <Badge intent="danger" size="sm">
              Requires action
            </Badge>
          </CardContent>
        </Card>
      </Box>
    ),
    children: (
      <Card bordered>
        <CardHeader
          title="Recent Activity"
          subtitle="Updates from your team in the last 24 hours"
        />
        <CardContent>
          <Box display="flex" flexDirection="column" gap={3}>
            {[
              { user: 'Alex', action: 'updated Button.tsx', time: '2h ago', status: 'success' },
              { user: 'Sam', action: 'added Modal component', time: '5h ago', status: 'info' },
              { user: 'Jo', action: 'deprecated legacy colors', time: '1d ago', status: 'warning' },
            ].map((item, i) => (
              <Box
                key={i}
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                paddingY={2}
                borderBottom={i < 2}
              >
                <Text variant="body-md">
                  <Text as="span" weight="bold">
                    {item.user}
                  </Text>{' '}
                  {item.action}
                </Text>
                <Box display="flex" alignItems="center" gap={2}>
                  <Text variant="body-sm" color="subtle">
                    {item.time}
                  </Text>
                  <Badge intent={item.status as BadgeIntent} size="sm">
                    {item.status}
                  </Badge>
                </Box>
              </Box>
            ))}
          </Box>
        </CardContent>
      </Card>
    ),
  },
};
