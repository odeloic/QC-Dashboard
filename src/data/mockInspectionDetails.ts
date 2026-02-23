import type { FilterOption } from '../components/FilterDropdown/FilterDropdown'
import type { DefectSeverity, InspectionResult, QualityStatus } from '../types'

export interface InspectionChecklistItem {
  id: string
  label: string
  status: 'pass' | 'fail'
}

export interface InspectionDefectDetail {
  severity: DefectSeverity
  category: string
  locationSummary: string
}

export interface InspectionActionTaken {
  status: QualityStatus
  label: string
  notes: string
  updatedAt: string
  imageUrl: string
}

export interface InspectionQuickStats {
  inspectionsToday: number
  failureRate: number
  averageDuration: string
}

export interface InspectionDetailRecord extends InspectionResult {
  inspectionCode: string
  inspectorCode: string
  batchId: string
  defectTypeLabel: string
  defectTypes: string[]
  checklist: InspectionChecklistItem[]
  defectDetail: InspectionDefectDetail
  actionTaken: InspectionActionTaken
  quickStats: InspectionQuickStats
}

export interface InspectionDetailsDataset {
  records: InspectionDetailRecord[]
  resultOptions: FilterOption[]
  defectTypeOptions: FilterOption[]
  inspectorOptions: FilterOption[]
}

const BASE_IMAGE_URL =
  'https://images.unsplash.com/photo-1581093804475-577d72e59d6f?auto=format&fit=crop&w=1280&q=80'

const sharedQuickStats: InspectionQuickStats = {
  inspectionsToday: 48,
  failureRate: 8.3,
  averageDuration: '3m 42s',
}

export const mockInspectionDetails: InspectionDetailsDataset = {
  records: [
    {
      id: 'insp-2048',
      inspectionCode: 'INSP-2048',
      productId: 'PRD-8821',
      productName: 'Hydraulic Valve Housing',
      inspectionDate: '2026-01-31T10:42:00.000Z',
      inspector: 'INS-17',
      inspectorCode: 'INS-17',
      status: 'fail',
      defectCount: 1,
      score: 71,
      station: 'Line C',
      batchId: 'B-2026-01-31-A',
      defectTypeLabel: '-',
      defectTypes: ['Surface Defects'],
      checklist: [
        { id: 'chk-1', label: 'Dimensional accuracy', status: 'pass' },
        { id: 'chk-2', label: 'Surface finish', status: 'fail' },
        { id: 'chk-3', label: 'Color match', status: 'pass' },
      ],
      defectDetail: {
        severity: 'major',
        category: 'Surface',
        locationSummary:
          'Location: Outer rim near mounting slot. Inspector notes: Scratch depth exceeds threshold and may affect sealing.',
      },
      actionTaken: {
        status: 'warning',
        label: 'Resolution status',
        notes: 'Action notes: Assigned to rework team for polishing and re-inspection.',
        updatedAt: '2026-01-31T11:05:00.000Z',
        imageUrl: BASE_IMAGE_URL,
      },
      quickStats: sharedQuickStats,
    },
    {
      id: 'insp-2047',
      inspectionCode: 'INSP-2047',
      productId: 'PRD-8802',
      productName: 'Rotor Bracket Core',
      inspectionDate: '2026-01-31T09:58:00.000Z',
      inspector: 'INS-09',
      inspectorCode: 'INS-09',
      status: 'fail',
      defectCount: 1,
      score: 69,
      station: 'Line D',
      batchId: 'B-2026-01-31-A',
      defectTypeLabel: 'Surface Defect',
      defectTypes: ['Surface Defects', 'Cosmetic Defects'],
      checklist: [
        { id: 'chk-1', label: 'Dimensional accuracy', status: 'pass' },
        { id: 'chk-2', label: 'Surface finish', status: 'fail' },
        { id: 'chk-3', label: 'Color match', status: 'pass' },
      ],
      defectDetail: {
        severity: 'major',
        category: 'Surface',
        locationSummary:
          'Location: Outer rim near mounting slot. Inspector notes: Surface abrasion extends across 12mm segment.',
      },
      actionTaken: {
        status: 'warning',
        label: 'Resolution status',
        notes: 'Action notes: Rework queue created and station supervisor notified.',
        updatedAt: '2026-01-31T10:31:00.000Z',
        imageUrl: BASE_IMAGE_URL,
      },
      quickStats: sharedQuickStats,
    },
    {
      id: 'insp-2046',
      inspectionCode: 'INSP-2046',
      productId: 'PRD-8764',
      productName: 'Actuator Pin Housing',
      inspectionDate: '2026-01-31T09:14:00.000Z',
      inspector: 'INS-12',
      inspectorCode: 'INS-12',
      status: 'warning',
      defectCount: 2,
      score: 78,
      station: 'Line A',
      batchId: 'B-2026-01-31-A',
      defectTypeLabel: 'Functional Defect',
      defectTypes: ['Functional Defects', 'Dimensional Issues'],
      checklist: [
        { id: 'chk-1', label: 'Dimensional accuracy', status: 'pass' },
        { id: 'chk-2', label: 'Surface finish', status: 'pass' },
        { id: 'chk-3', label: 'Color match', status: 'pass' },
      ],
      defectDetail: {
        severity: 'minor',
        category: 'Functional',
        locationSummary:
          'Location: Valve inlet. Inspector notes: intermittent vibration under pressure test, pending validation.',
      },
      actionTaken: {
        status: 'pending',
        label: 'Resolution status',
        notes: 'Action notes: Monitoring in progress with additional vibration sampling.',
        updatedAt: '2026-01-31T09:43:00.000Z',
        imageUrl: BASE_IMAGE_URL,
      },
      quickStats: sharedQuickStats,
    },
  ],
  resultOptions: [
    { label: 'Pass', value: 'pass' },
    { label: 'Warning', value: 'warning' },
    { label: 'Fail', value: 'fail' },
    { label: 'Pending', value: 'pending' },
  ],
  defectTypeOptions: [
    { label: 'Surface Defects', value: 'Surface Defects' },
    { label: 'Dimensional Issues', value: 'Dimensional Issues' },
    { label: 'Functional Defects', value: 'Functional Defects' },
    { label: 'Cosmetic Defects', value: 'Cosmetic Defects' },
  ],
  inspectorOptions: [
    { label: 'INS-17', value: 'INS-17' },
    { label: 'INS-09', value: 'INS-09' },
    { label: 'INS-12', value: 'INS-12' },
  ],
}

export const findInspectionByIdentifier = (
  records: InspectionDetailRecord[],
  identifier: string
): InspectionDetailRecord | null => {
  const normalized = identifier.trim().toLowerCase()

  if (!normalized) {
    return null
  }

  return (
    records.find((record) => {
      return (
        record.id.toLowerCase() === normalized ||
        record.inspectionCode.toLowerCase() === normalized ||
        record.productId.toLowerCase() === normalized
      )
    }) ?? null
  )
}
