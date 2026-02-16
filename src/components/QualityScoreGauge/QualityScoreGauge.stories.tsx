import type { Meta, StoryObj } from '@storybook/react-vite'
import { QualityScoreGauge } from './QualityScoreGauge'

const meta: Meta<typeof QualityScoreGauge> = {
  title: 'Components/QualityScoreGauge',
  component: QualityScoreGauge,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof QualityScoreGauge>

export const ScoreRanges: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--spacing-xl)' }}>
      <QualityScoreGauge score={45} />
      <QualityScoreGauge score={72} />
      <QualityScoreGauge score={91} />
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--spacing-xl)', alignItems: 'center' }}>
      <QualityScoreGauge score={84} size="sm" />
      <QualityScoreGauge score={84} size="md" />
      <QualityScoreGauge score={84} size="lg" />
    </div>
  ),
}

export const WithoutLabels: Story = {
  args: {
    score: 78,
    showLabel: false,
  },
}

export const AnimationOnMount: Story = {
  args: {
    score: 88,
  },
}
