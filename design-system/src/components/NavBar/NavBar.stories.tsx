import type { Meta, StoryObj } from '@storybook/react';

import { NavBar } from './NavBar.tsx';
import { Button } from '../Button/Button.tsx';

const meta: Meta<typeof NavBar> = {
  title: 'Components/NavBar',
  component: NavBar,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof NavBar>;

const defaultItems = [
  { id: 'home', label: 'Home' },
  { id: 'products', label: 'Products' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact', disabled: true },
];

export const Default: Story = {
  args: {
    items: defaultItems,
    activeId: 'home',
    logo: (
      <div style={{ fontWeight: 'bold', fontSize: '1.2rem', color: 'var(--ds-info-1)' }}>Logo</div>
    ),
  },
};

export const WithActions: Story = {
  args: {
    ...Default.args,
    actions: (
      <>
        <Button size="sm" variant="outline">
          Log in
        </Button>
        <Button size="sm">Get Started</Button>
      </>
    ),
  },
};

export const Simple: Story = {
  args: {
    items: defaultItems,
    activeId: 'services',
  },
};
