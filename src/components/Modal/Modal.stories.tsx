import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';

import { Modal } from './Modal.tsx';
import { Button } from '../Button/Button.tsx';

const meta = {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl', 'full'],
    },
  },
  args: {
    onClose: fn(),
  },
} satisfies Meta<typeof Modal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    isOpen: false,
  },
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
        <Modal
          {...args}
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false);
            args.onClose();
          }}
          title="Modal Title"
          footer={
            <>
              <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
              <Button variant="solid" intent="info" onClick={() => setIsOpen(false)}>Save Changes</Button>
            </>
          }
        >
          <p style={{ margin: 0, fontFamily: 'var(--ds-font-family-base)', color: 'var(--ds-color-fg-main)' }}>
            This is the modal content. You can put any React components here.
          </p>
        </Modal>
      </>
    );
  },
};

export const Large: Story = {
  args: {
    isOpen: false,
    size: 'lg',
    title: 'Large Modal',
  },
  render: (args) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Large Modal</Button>
        <Modal
          {...args}
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false);
            args.onClose();
          }}
        >
          <div style={{ height: '1000px', background: 'linear-gradient(to bottom, var(--ds-color-info-muted), var(--ds-color-success-muted))', padding: '20px', borderRadius: '8px' }}>
            <p style={{ margin: 0, fontFamily: 'var(--ds-font-family-base)', color: 'var(--ds-color-fg-main)' }}>
              This is a large modal with scrolling content.
            </p>
          </div>
        </Modal>
      </>
    );
  },
};
