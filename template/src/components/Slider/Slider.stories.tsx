import type { Meta, StoryObj } from '@storybook/react-vite';

import { Box } from '../Box/Box.tsx';
import { Slider } from './Slider.tsx';

const meta = {
  title: 'Components/Slider',
  component: Slider,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    min: 0,
    max: 100,
    defaultValue: 45,
    label: 'Volume',
    showValue: true,
  },
};

export const Disabled: Story = {
  args: {
    min: 0,
    max: 100,
    defaultValue: 30,
    label: 'Disabled',
    disabled: true,
    showValue: true,
  },
};

export const Sizes: Story = {
  render: () => (
    <Box display="flex" flexDirection="column" gap={4} width="320px">
      <Slider size="sm" min={0} max={100} defaultValue={20} label="Small" showValue />
      <Slider size="md" min={0} max={100} defaultValue={50} label="Medium" showValue />
      <Slider size="lg" min={0} max={100} defaultValue={80} label="Large" showValue />
    </Box>
  ),
};

export const FullWidth: Story = {
  render: () => (
    <Box width="420px">
      <Slider
        min={0}
        max={200}
        step={10}
        defaultValue={90}
        label="Budget"
        helperText="Move the slider to set your budget cap."
        showValue
        fullWidth
      />
    </Box>
  ),
};

export const DualValue: Story = {
  args: {
    min: 0,
    max: 100,
    defaultValue: [20, 70],
    label: 'Price range',
    helperText: 'Choose minimum and maximum.',
    showValue: true,
  },
};

export const WithInputs: Story = {
  args: {
    min: 0,
    max: 500,
    step: 10,
    defaultValue: [100, 350],
    label: 'Budget range',
    helperText: 'Drag the handles or type exact values.',
    showValue: true,
    showInputs: true,
    fullWidth: true,
  },
  render: (args) => (
    <Box width="420px">
      <Slider {...args} />
    </Box>
  ),
};
