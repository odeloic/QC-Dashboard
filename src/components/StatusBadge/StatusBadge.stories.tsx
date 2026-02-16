import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatusBadge } from './StatusBadge'

const meta: Meta<typeof StatusBadge> = {
  title: 'Components/StatusBadge',
  component: StatusBadge,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof StatusBadge>

export const Pass: Story = {
  args: {
    status: 'pass',
  },
}

export const Fail: Story = {
  args: {
    status: 'fail',
  },
}

export const Warning: Story = {
  args: {
    status: 'warning',
  },
}

export const Pending: Story = {
  args: {
    status: 'pending',
  },
}

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--spacing-md)', alignItems: 'center' }}>
      <StatusBadge status="pass" size="sm" />
      <StatusBadge status="warning" size="md" />
      <StatusBadge status="fail" size="lg" />
    </div>
  ),
}

export const WithoutIcon: Story = {
  args: {
    status: 'pass',
    showIcon: false,
  },
}
