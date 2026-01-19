import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { DashboardLayout } from './DashboardLayout.tsx';
import { Badge } from '../../components/Badge/Badge.tsx';
import { Breadcrumbs, BreadcrumbItem } from '../../components/Breadcrumbs/Breadcrumbs.tsx';
import { Button } from '../../components/Button/Button.tsx';
import { Card, CardHeader, CardContent } from '../../components/Card/Card.tsx';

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
      <div style={{ display: 'flex', gap: '8px' }}>
        <Button size="sm" variant="outline">Export</Button>
        <Button size="sm" variant="solid" intent="info">New Component</Button>
      </div>
    ),
    stats: (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
        <Card padding="md">
          <CardHeader title="Total Components" />
          <CardContent>
            <div style={{ fontSize: '24px', fontWeight: 'bold' }}>12</div>
            <Badge intent="success" size="sm">+2 this week</Badge>
          </CardContent>
        </Card>
        <Card padding="md">
          <CardHeader title="Active Tokens" />
          <CardContent>
            <div style={{ fontSize: '24px', fontWeight: 'bold' }}>156</div>
            <Badge intent="neutral" size="sm">Stable</Badge>
          </CardContent>
        </Card>
        <Card padding="md">
          <CardHeader title="System Health" />
          <CardContent>
            <div style={{ fontSize: '24px', fontWeight: 'bold' }}>98%</div>
            <Badge intent="info" size="sm">Optimal</Badge>
          </CardContent>
        </Card>
        <Card padding="md">
          <CardHeader title="Open Issues" />
          <CardContent>
            <div style={{ fontSize: '24px', fontWeight: 'bold' }}>3</div>
            <Badge intent="danger" size="sm">Requires action</Badge>
          </CardContent>
        </Card>
      </div>
    ),
    children: (
      <Card bordered>
        <CardHeader title="Recent Activity" subtitle="Updates from your team in the last 24 hours" />
        <CardContent>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { user: 'Alex', action: 'updated Button.tsx', time: '2h ago', status: 'success' },
              { user: 'Sam', action: 'added Modal component', time: '5h ago', status: 'info' },
              { user: 'Jo', action: 'deprecated legacy colors', time: '1d ago', status: 'warning' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px', borderBottom: i < 2 ? '1px solid var(--ds-color-border-neutral-subtle)' : 'none' }}>
                <div>
                  <span style={{ fontWeight: '600' }}>{item.user}</span> {item.action}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ color: 'var(--ds-color-fg-subtle)', fontSize: '12px' }}>{item.time}</span>
                  <Badge intent={item.status as any} size="sm">{item.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    ),
  },
};
