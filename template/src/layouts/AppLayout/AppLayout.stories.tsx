import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { AppLayout } from './AppLayout.tsx';
import { Box } from '../../components/Box/Box.tsx';
import { Button } from '../../components/Button/Button.tsx';
import { Card, CardHeader, CardContent } from '../../components/Card/Card.tsx';
import { Text } from '../../components/Text/Text.tsx';

const meta = {
  title: 'Layouts/AppLayout',
  component: AppLayout,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    headerTitle: 'Tharaday',
    onLogin: fn(),
    onLogout: fn(),
    onCreateAccount: fn(),
    onNavItemClick: fn(),
  },
} satisfies Meta<typeof AppLayout>;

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

const navItems = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'components', label: 'Components' },
  { id: 'tokens', label: 'Design Tokens' },
  { id: 'settings', label: 'Settings' },
];

export const Default: Story = {
  args: {
    headerLogo: logo,
    user: { name: 'John Doe' },
    navItems,
    activeNavId: 'dashboard',
    navActions: (
      <Button size="sm" variant="outline">
        Feedback
      </Button>
    ),
    children: (
      <Box display="flex" flexDirection="column" gap={6}>
        <Box>
          <Text variant="h2">Dashboard Overview</Text>
          <Text variant="body-lg" color="subtle">
            Welcome to the demonstration of combined Header and NavBar.
          </Text>
        </Box>

        <Box display="grid" gridTemplateColumns="1fr 1fr" gap={6}>
          <Card bordered>
            <CardHeader title="Role: Header" />
            <CardContent>
              <Text variant="body-md">
                The top bar is the <strong>Header</strong>. It handles:
              </Text>
              <ul>
                <li>Global Branding (Logo & Title)</li>
                <li>User Identity (Welcome message)</li>
                <li>Session State (Log out button)</li>
              </ul>
            </CardContent>
          </Card>

          <Card bordered>
            <CardHeader title="Role: NavBar" />
            <CardContent>
              <Text variant="body-md">
                The second bar is the <strong>NavBar</strong>. It handles:
              </Text>
              <ul>
                <li>Information Architecture (Main sections)</li>
                <li>Active State (Current location)</li>
                <li>Contextual Actions (Feedback button)</li>
              </ul>
            </CardContent>
          </Card>
        </Box>

        <Card bordered>
          <CardHeader title="Why use both?" />
          <CardContent>
            <Text variant="body-md">
              Using both components allows you to separate <strong>who</strong> the user is (Header)
              from <strong>where</strong> the user is going (NavBar). This separation of concerns
              keeps your UI clean and intuitive as the application grows in complexity.
            </Text>
          </CardContent>
        </Card>
      </Box>
    ),
  },
};

export const LoggedOut: Story = {
  args: {
    ...Default.args,
    user: undefined,
    navItems: [
      { id: 'home', label: 'Home' },
      { id: 'features', label: 'Features' },
      { id: 'pricing', label: 'Pricing' },
      { id: 'docs', label: 'Documentation' },
    ],
    activeNavId: 'home',
  },
};

export const LoggedOutWithoutHeaderActions: Story = {
  args: {
    ...LoggedOut.args,
    onLogin: undefined,
    onCreateAccount: undefined,
  },
};

export const LongHeaderContent: Story = {
  args: {
    ...Default.args,
    headerTitle: 'Tharaday Design System Platform',
    user: { name: 'Alexandria Catherine Montgomery' },
    maxWidth: '48rem',
  },
};
