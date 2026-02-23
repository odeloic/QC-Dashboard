import { Download, Settings } from 'lucide-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from './Button'

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  args: {
    children: 'Run Inspection',
  },
}

export default meta
type Story = StoryObj<typeof Button>

export const Primary: Story = {
  args: {
    variant: 'primary',
  },
}

export const Secondary: Story = {
  args: {
    variant: 'secondary',
  },
}

export const Ghost: Story = {
  args: {
    variant: 'ghost',
  },
}

export const Outline: Story = {
  args: {
    variant: 'outline',
  },
}

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--spacing-md)', alignItems: 'center' }}>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
}

export const WithLeftIcon: Story = {
  args: {
    icon: <Download size={16} />,
    children: 'Download CSV',
  },
}

export const WithRightIcon: Story = {
  args: {
    icon: <Settings size={16} />,
    iconPosition: 'right',
    children: 'Configure',
  },
}

export const Loading: Story = {
  args: {
    loading: true,
    children: 'Submitting',
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
    children: 'Disabled',
  },
}
