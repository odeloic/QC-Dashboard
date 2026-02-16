import { useState } from 'react'
import type { ComponentType } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { StatusBadge } from '../StatusBadge/StatusBadge'
import { DataTable, type Column, type DataTableProps } from './DataTable'

interface InspectionRow {
  id: string
  inspectionId: string
  line: string
  status: 'pass' | 'fail' | 'warning' | 'pending'
  updated: string
}

interface DefectRow {
  id: string
  defect: string
  severity: 'critical' | 'major' | 'minor'
  location: string
  reportedAt: string
}

const inspectionColumns: Column<InspectionRow>[] = [
  { key: 'inspectionId', header: 'Inspection ID', sortable: true },
  { key: 'line', header: 'Line', sortable: true },
  {
    key: 'status',
    header: 'Result',
    sortable: true,
    render: (row) => <StatusBadge status={row.status} size="sm" />,
  },
  { key: 'updated', header: 'Updated', sortable: true },
]

const inspectionData: InspectionRow[] = [
  {
    id: '1',
    inspectionId: 'INSP-1042',
    line: 'Line A',
    status: 'pass',
    updated: '2m ago',
  },
  {
    id: '2',
    inspectionId: 'INSP-1041',
    line: 'Line C',
    status: 'warning',
    updated: '6m ago',
  },
  {
    id: '3',
    inspectionId: 'INSP-1040',
    line: 'Line B',
    status: 'fail',
    updated: '12m ago',
  },
]

const defectColumns: Column<DefectRow>[] = [
  { key: 'id', header: 'ID', sortable: true },
  { key: 'defect', header: 'Defect Type', sortable: true },
  {
    key: 'severity',
    header: 'Severity',
    sortable: true,
    sortValue: (row) => row.severity,
    render: (row) => {
      const statusMap = {
        critical: 'fail',
        major: 'warning',
        minor: 'pending',
      } as const

      return (
        <StatusBadge
          status={statusMap[row.severity]}
          label={row.severity}
          size="sm"
          showIcon={false}
        />
      )
    },
  },
  { key: 'location', header: 'Location' },
  { key: 'reportedAt', header: 'Reported' },
]

const defectData: DefectRow[] = [
  {
    id: 'DEF-1001',
    defect: 'Surface scratch',
    severity: 'major',
    location: 'Outer rim',
    reportedAt: 'Jan 31, 10:42',
  },
  {
    id: 'DEF-1002',
    defect: 'Dimensional drift',
    severity: 'critical',
    location: 'Bore #2',
    reportedAt: 'Jan 31, 10:17',
  },
  {
    id: 'DEF-1003',
    defect: 'Paint blemish',
    severity: 'minor',
    location: 'Top cover',
    reportedAt: 'Jan 31, 09:54',
  },
]

const meta: Meta<typeof DataTable<InspectionRow>> = {
  title: 'Components/DataTable',
  component: DataTable as unknown as ComponentType<DataTableProps<InspectionRow>>,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

const ClickableRowsStory = () => {
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <div style={{ display: 'grid', gap: 'var(--spacing-sm)' }}>
      <DataTable
        columns={inspectionColumns}
        data={inspectionData}
        onRowClick={(row) => setSelected(row.inspectionId)}
      />
      <span style={{ color: 'var(--color-text-secondary)' }}>
        Selected row: {selected ?? 'none'}
      </span>
    </div>
  )
}

export const WithInspectionData: Story = {
  render: () => <DataTable columns={inspectionColumns} data={inspectionData} />,
}

export const WithDefectData: Story = {
  render: () => <DataTable columns={defectColumns} data={defectData} />,
}

export const LoadingState: Story = {
  render: () => <DataTable columns={inspectionColumns} data={inspectionData} loading />,
}

export const EmptyState: Story = {
  render: () => (
    <DataTable
      columns={inspectionColumns}
      data={[]}
      emptyMessage="No inspections match the selected filters."
    />
  ),
}

export const SortableColumns: Story = {
  render: () => <DataTable columns={inspectionColumns} data={inspectionData} />,
}

export const ClickableRows: Story = {
  render: () => <ClickableRowsStory />,
}
