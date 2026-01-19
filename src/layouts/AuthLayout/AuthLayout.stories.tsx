import type { Meta, StoryObj } from '@storybook/react-vite';

import { AuthLayout } from './AuthLayout.tsx';
import { Button } from '../../components/Button/Button.tsx';
import { Input } from '../../components/Input/Input.tsx';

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
      <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} onSubmit={(e) => e.preventDefault()}>
        <Input label="Email Address" type="email" placeholder="name@company.com" required />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <Input label="Password" type="password" placeholder="••••••••" required />
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button variant="subtle" size="sm" style={{ padding: 0 }}>Forgot password?</Button>
          </div>
        </div>
        <Button variant="solid" intent="info" type="submit" style={{ width: '100%' }}>Sign In</Button>
        <div style={{ textAlign: 'center', fontSize: '14px', color: 'var(--ds-color-fg-subtle)' }}>
          Don't have an account? <Button variant="subtle" size="sm" style={{ padding: 0 }}>Sign up</Button>
        </div>
      </form>
    ),
  },
};

export const SignUp: Story = {
  args: {
    logo,
    title: 'Create an Account',
    description: 'Join thousands of designers building better products.',
    children: (
      <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} onSubmit={(e) => e.preventDefault()}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Input label="First Name" placeholder="Jane" required />
          <Input label="Last Name" placeholder="Doe" required />
        </div>
        <Input label="Email Address" type="email" placeholder="name@company.com" required />
        <Input label="Password" type="password" placeholder="Create a password" required helperText="Must be at least 8 characters." />
        <Button variant="solid" intent="info" type="submit" style={{ width: '100%' }}>Get Started</Button>
        <div style={{ textAlign: 'center', fontSize: '14px', color: 'var(--ds-color-fg-subtle)' }}>
          Already have an account? <Button variant="subtle" size="sm" style={{ padding: 0 }}>Log in</Button>
        </div>
      </form>
    ),
  },
};
