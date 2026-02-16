import type { Meta, StoryObj } from '@storybook/react-vite'
import type { InspectionResult } from '../../types'
import { InspectionCard } from './InspectionCard'

const baseInspection: InspectionResult = {
  id: 'insp-2048',
  productId: 'PRD-8821',
  productName: 'Hydraulic Valve Housing',
  inspectionDate: '2026-01-31T10:42:00.000Z',
  inspector: 'INS-17',
  status: 'fail',
  defectCount: 2,
  score: 71,
  station: 'Line A',
}

const meta: Meta<typeof InspectionCard> = {
  title: 'Components/InspectionCard',
  component: InspectionCard,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof InspectionCard>

export const AllStatuses: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--spacing-md)' }}>
      <InspectionCard inspection={{ ...baseInspection, status: 'pass', score: 96 }} />
      <InspectionCard inspection={{ ...baseInspection, status: 'warning', score: 78 }} />
      <InspectionCard inspection={{ ...baseInspection, status: 'fail', score: 52 }} />
      <InspectionCard inspection={{ ...baseInspection, status: 'pending', score: 0 }} />
    </div>
  ),
}

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--spacing-md)' }}>
      <InspectionCard inspection={baseInspection} variant="compact" />
      <InspectionCard inspection={baseInspection} variant="expanded" />
    </div>
  ),
}

export const Interactive: Story = {
  args: {
    inspection: baseInspection,
    onClick: () => {},
  },
}

export const DifferentDefectCounts: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--spacing-md)' }}>
      <InspectionCard inspection={{ ...baseInspection, defectCount: 0, status: 'pass' }} />
      <InspectionCard inspection={{ ...baseInspection, defectCount: 3, status: 'warning' }} />
      <InspectionCard inspection={{ ...baseInspection, defectCount: 9, status: 'fail' }} />
    </div>
  ),
}
