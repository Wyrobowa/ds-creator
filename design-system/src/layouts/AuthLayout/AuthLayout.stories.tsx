import type { Meta, StoryObj } from '@storybook/react-vite';

import { AuthLayout } from './AuthLayout.tsx';
import { Box } from '../../components/Box/Box.tsx';
import { Button } from '../../components/Button/Button.tsx';
import { Input } from '../../components/Input/Input.tsx';
import { Text } from '../../components/Text/Text.tsx';

const meta = {
  title: 'Examples/Layouts/Auth',
  component: AuthLayout,
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof AuthLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

const logo = (
  <svg width="48" height="48" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
    <g fill="none" fillRule="evenodd">
      <path
        d="M10 0h12a10 10 0 0110 10v12a10 10 0 01-10 10H10A10 10 0 010 22V10A10 10 0 0110 0z"
        fill="#3b82f6"
      />
      <path d="M16 8l8 12H8l8-12z" fill="#FFF" />
    </g>
  </svg>
);

export const Login: Story = {
  args: {
    logo,
    title: 'Welcome Back',
    description: 'Please enter your details to sign in to your account.',
    children: (
      <Box
        as="form"
        display="flex"
        flexDirection="column"
        gap={6}
        onSubmit={(e) => e.preventDefault()}
      >
        <Input label="Email Address" type="email" placeholder="name@company.com" required />
        <Box display="flex" flexDirection="column" gap={2}>
          <Input label="Password" type="password" placeholder="••••••••" required />
          <Box display="flex" justifyContent="flex-end">
            <Button variant="subtle" size="sm" className="p-0">
              Forgot password?
            </Button>
          </Box>
        </Box>
        <Button variant="solid" intent="info" type="submit" className="w-full">
          Sign In
        </Button>
        <Box textAlign="center">
          <Text variant="body-sm" color="subtle">
            Don't have an account?{' '}
            <Button variant="subtle" size="sm" className="p-0">
              Sign up
            </Button>
          </Text>
        </Box>
      </Box>
    ),
  },
};

export const SignUp: Story = {
  args: {
    logo,
    title: 'Create an Account',
    description: 'Join thousands of designers building better products.',
    children: (
      <Box
        as="form"
        display="flex"
        flexDirection="column"
        gap={6}
        onSubmit={(e) => e.preventDefault()}
      >
        <Box display="grid" gridTemplateColumns="1fr 1fr" gap={4}>
          <Input label="First Name" placeholder="Jane" required />
          <Input label="Last Name" placeholder="Doe" required />
        </Box>
        <Input label="Email Address" type="email" placeholder="name@company.com" required />
        <Input
          label="Password"
          type="password"
          placeholder="Create a password"
          required
          helperText="Must be at least 8 characters."
        />
        <Button variant="solid" intent="info" type="submit" className="w-full">
          Get Started
        </Button>
        <Box textAlign="center">
          <Text variant="body-sm" color="subtle">
            Already have an account?{' '}
            <Button variant="subtle" size="sm" className="p-0">
              Log in
            </Button>
          </Text>
        </Box>
      </Box>
    ),
  },
};
