import { Bell, Settings, Trash2 } from 'lucide-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { IconButton } from './IconButton'

const meta: Meta<typeof IconButton> = {
  title: 'Components/IconButton',
  component: IconButton,
  tags: ['autodocs'],
  args: {
    icon: <Settings />,
    ariaLabel: 'Open settings',
  },
}

export default meta
type Story = StoryObj<typeof IconButton>

export const Medium: Story = {}

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--spacing-md)', alignItems: 'center' }}>
      <IconButton icon={<Bell />} size="sm" ariaLabel="Notifications" />
      <IconButton icon={<Settings />} size="md" ariaLabel="Settings" />
      <IconButton icon={<Trash2 />} size="lg" ariaLabel="Delete" />
    </div>
  ),
}

export const WithTooltip: Story = {
  args: {
    tooltip: 'Open settings',
  },
}

export const Active: Story = {
  args: {
    active: true,
    tooltip: 'Filters active',
  },
}
