import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';

import { Modal } from './Modal.tsx';
import { Box } from '../Box/Box.tsx';
import { Button } from '../Button/Button.tsx';
import { Text } from '../Text/Text.tsx';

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
  render: function Render(args) {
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
            <Box display="flex" gap={2} justifyContent="flex-end" fullWidth>
              <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
              <Button variant="solid" intent="info" onClick={() => setIsOpen(false)}>Save Changes</Button>
            </Box>
          }
        >
          <Text>
            This is the modal content. You can put any React components here.
          </Text>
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
  render: function Render(args) {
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
          <Box 
            height="1000px" 
            padding={4}
            backgroundColor="info-subtle"
            borderRadius="md"
          >
            <Text>
              This is a large modal with scrolling content.
            </Text>
          </Box>
        </Modal>
      </>
    );
  },
};
