import type { Meta, StoryObj } from '@storybook/react-vite'
import type { DefectReport } from '../../types'
import { DefectItem } from './DefectItem'

const baseDefect: DefectReport = {
  id: 'def-1001',
  inspectionId: 'insp-2048',
  defectType: 'Surface Scratch',
  severity: 'major',
  location: 'Outer rim near mounting slot',
  description:
    'Scratch depth exceeds tolerance and may affect sealing performance under pressure. Rework team should polish and re-inspect before release.',
  imageUrl:
    'https://images.unsplash.com/photo-1581092919535-7146ff1a5902?auto=format&fit=crop&w=900&q=80',
  reportedBy: 'INS-17',
  reportedAt: '2026-01-31T11:05:00.000Z',
}

const meta: Meta<typeof DefectItem> = {
  title: 'Components/DefectItem',
  component: DefectItem,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof DefectItem>

export const SeverityLevels: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--spacing-md)' }}>
      <DefectItem defect={{ ...baseDefect, severity: 'critical' }} />
      <DefectItem defect={{ ...baseDefect, severity: 'major' }} />
      <DefectItem defect={{ ...baseDefect, severity: 'minor' }} />
    </div>
  ),
}

export const WithAndWithoutImage: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--spacing-md)' }}>
      <DefectItem defect={baseDefect} />
      <DefectItem defect={{ ...baseDefect, imageUrl: undefined }} />
    </div>
  ),
}

export const ExpandedAndCollapsed: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 'var(--spacing-md)' }}>
      <DefectItem defect={baseDefect} />
      <DefectItem defect={baseDefect} expandable={false} />
    </div>
  ),
}

export const LongDescription: Story = {
  args: {
    defect: {
      ...baseDefect,
      description:
        'This defect has a long diagnostic note that includes expected torque values, actual measured values across three attempts, and visual evidence from station camera B. Root-cause analysis suggests intermittent misalignment during fixture clamp with thermal expansion effects around the 18-minute mark of each cycle.',
    },
  },
}
