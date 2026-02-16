import type { Meta, StoryObj } from '@storybook/react-vite'
import { MetricCard } from './MetricCard'

const meta: Meta<typeof MetricCard> = {
  title: 'Components/MetricCard',
  component: MetricCard,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof MetricCard>

export const DefaultMetric: Story = {
  args: {
    data: {
      label: 'Total Inspections',
      value: 12480,
    },
  },
}

export const PositiveTrend: Story = {
  args: {
    data: {
      label: 'Pass Rate',
      value: '97.7%',
      trend: 0.8,
      status: 'pass',
    },
  },
}

export const NegativeTrend: Story = {
  args: {
    data: {
      label: 'Critical Issues',
      value: 3,
      trend: -1.2,
      status: 'fail',
    },
  },
}

export const WithStatusIndicator: Story = {
  args: {
    data: {
      label: 'Defect Rate',
      value: '2.3%',
      trend: -0.4,
      status: 'warning',
    },
  },
}

export const LoadingState: Story = {
  args: {
    data: {
      label: 'Quality Score',
      value: 88,
    },
    loading: true,
  },
}
