import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { fn } from 'storybook/test';

import { Modal } from './Modal.tsx';
import { Box } from '../Box/Box.tsx';
import { Button } from '../Button/Button.tsx';
import { Input } from '../Input/Input.tsx';
import { Text } from '../Text/Text.tsx';
import { Textarea } from '../Textarea/Textarea.tsx';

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
              <Button variant="outline" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button variant="solid" intent="info" onClick={() => setIsOpen(false)}>
                Save Changes
              </Button>
            </Box>
          }
        >
          <Text>This is the modal content. You can put any React components here.</Text>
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
          <Box height="1000px" padding={4} backgroundColor="info-subtle" borderRadius="md">
            <Text>This is a large modal with scrolling content.</Text>
          </Box>
        </Modal>
      </>
    );
  },
};

export const WithForm: Story = {
  args: {
    isOpen: false,
    size: 'sm',
    title: 'Quick Request',
  },
  render: function Render(args) {
    const [isOpen, setIsOpen] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const formId = 'modal-quick-request';

    return (
      <>
        <Button onClick={() => setIsOpen(true)}>Open Form Modal</Button>
        <Modal
          {...args}
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false);
            args.onClose();
          }}
          footer={
            <Box display="flex" gap={2} justifyContent="flex-end" fullWidth>
              <Button variant="outline" onClick={() => setIsOpen(false)}>
                Cancel
              </Button>
              <Button
                variant="solid"
                intent="info"
                type="submit"
                form={formId}
                onClick={() => setIsOpen(false)}
              >
                Send
              </Button>
            </Box>
          }
        >
          <Box
            as="form"
            id={formId}
            display="flex"
            flexDirection="column"
            gap={4}
            onSubmit={(event) => {
              event.preventDefault();
              setIsOpen(false);
            }}
          >
            <Text>Share a few details and we will get back to you.</Text>
            <Input
              label="Name"
              placeholder="Faraday"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <Textarea
              label="Message"
              rows={4}
              placeholder="Tell us what you need..."
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
          </Box>
        </Modal>
      </>
    );
  },
};
