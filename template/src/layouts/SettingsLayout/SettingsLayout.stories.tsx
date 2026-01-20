import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';

import { SettingsLayout } from './SettingsLayout.tsx';
import { Box } from '../../components/Box/Box.tsx';
import { Breadcrumbs, BreadcrumbItem } from '../../components/Breadcrumbs/Breadcrumbs.tsx';
import { Button } from '../../components/Button/Button.tsx';
import { Card, CardHeader, CardContent, CardFooter } from '../../components/Card/Card.tsx';
import { Input } from '../../components/Input/Input.tsx';
import { Notification } from '../../components/Notification/Notification.tsx';
import { Text } from '../../components/Text/Text.tsx';
import { Textarea } from '../../components/Textarea/Textarea.tsx';

const meta = {
  title: 'Examples/Layouts/Settings',
  component: SettingsLayout,
  parameters: {
    layout: 'fullscreen',
  },
  args: {
    headerTitle: 'DS Creator',
    onLogin: fn(),
    onLogout: fn(),
    onCreateAccount: fn(),
  },
} satisfies Meta<typeof SettingsLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ProfileSettings: Story = {
  args: {
    user: { name: 'Design Creator' },
    breadcrumbs: (
      <Breadcrumbs>
        <BreadcrumbItem href="#">Home</BreadcrumbItem>
        <BreadcrumbItem href="#">Settings</BreadcrumbItem>
        <BreadcrumbItem isCurrent>Profile</BreadcrumbItem>
      </Breadcrumbs>
    ),
    sidebar: (
      <Box display="flex" flexDirection="column" gap={1} width="200px">
        <Button variant="solid" intent="info" className="justify-start">
          Profile
        </Button>
        <Button variant="subtle" className="justify-start">
          Account
        </Button>
        <Button variant="subtle" className="justify-start">
          Security
        </Button>
        <Button variant="subtle" className="justify-start">
          Notifications
        </Button>
        <Button variant="subtle" className="justify-start">
          Integrations
        </Button>
      </Box>
    ),
    children: (
      <Box display="flex" flexDirection="column" gap={6}>
        <Notification intent="info" title="Public Profile">
          Your profile information will be visible to other members of your organization.
        </Notification>

        <Card bordered>
          <CardHeader
            title="General Information"
            subtitle="Update your personal details and how others see you."
          />
          <CardContent>
            <Box display="flex" flexDirection="column" gap={4}>
              <Box display="grid" gridTemplateColumns="1fr 1fr" gap={4}>
                <Input label="First Name" defaultValue="Design" />
                <Input label="Last Name" defaultValue="Creator" />
              </Box>
              <Input label="Email Address" defaultValue="creator@designsystem.com" disabled />
              <Textarea label="Bio" placeholder="Tell us a bit about yourself..." rows={4} />
            </Box>
          </CardContent>
          <CardFooter className="justify-end gap-2">
            <Button variant="outline">Cancel</Button>
            <Button variant="solid" intent="info">
              Save Changes
            </Button>
          </CardFooter>
        </Card>

        <Card bordered borderColor="danger">
          <CardHeader title="Danger Zone" subtitle="Irreversible actions for your account." />
          <CardContent>
            <Text color="subtle" className="mb-4">
              Once you delete your account, there is no going back. Please be certain.
            </Text>
            <Button variant="outline" intent="danger">
              Delete Account
            </Button>
          </CardContent>
        </Card>
      </Box>
    ),
  },
};
