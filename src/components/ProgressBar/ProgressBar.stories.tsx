import type { Meta, StoryObj } from '@storybook/react-vite'
import { ProgressBar } from './ProgressBar'

const meta: Meta<typeof ProgressBar> = {
  title: 'Components/ProgressBar',
  component: ProgressBar,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof ProgressBar>

export const DifferentValues: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--spacing-md)' }}>
      <ProgressBar value={24} />
      <ProgressBar value={58} />
      <ProgressBar value={92} />
    </div>
  ),
}

export const StatusColors: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--spacing-md)' }}>
      <ProgressBar value={85} status="pass" />
      <ProgressBar value={62} status="warning" />
      <ProgressBar value={38} status="fail" />
      <ProgressBar value={50} status="pending" />
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--spacing-md)' }}>
      <ProgressBar value={56} size="sm" />
      <ProgressBar value={56} size="md" />
      <ProgressBar value={56} size="lg" />
    </div>
  ),
}

export const IndeterminateAnimation: Story = {
  args: {
    value: 0,
    indeterminate: true,
    showLabel: true,
  },
}

export const WithoutLabels: Story = {
  args: {
    value: 72,
    showLabel: false,
  },
}
