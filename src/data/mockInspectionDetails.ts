import type { InspectionDetail, InspectionResult } from '../types'

export interface InspectionRow extends InspectionResult {
  defectType: string
  [key: string]: unknown
}

const DAY_IN_MS = 1000 * 60 * 60 * 24
const REFERENCE_DATE = new Date('2026-02-16T12:00:00.000Z')

function inspectionDate(daysAgo: number, hourUtc: number): string {
  return new Date(REFERENCE_DATE.getTime() - daysAgo * DAY_IN_MS + hourUtc * 60 * 60 * 1000).toISOString()
}

export const mockInspectionRows: InspectionRow[] = [
  {
    id: 'INSP-2048',
    productId: 'PRD-8821',
    productName: 'Hydraulic Valve Housing',
    inspectionDate: inspectionDate(16, 10.7),
    inspector: 'INS-17',
    status: 'pass',
    defectCount: 0,
    score: 71,
    station: 'Line A',
    defectType: '-',
  },
  {
    id: 'INSP-2047',
    productId: 'PRD-8802',
    productName: 'Steering Shaft Assembly',
    inspectionDate: inspectionDate(16, 9.97),
    inspector: 'INS-09',
    status: 'fail',
    defectCount: 1,
    score: 64,
    station: 'Line B',
    defectType: 'Surface Defect',
  },
  {
    id: 'INSP-2046',
    productId: 'PRD-8793',
    productName: 'Brake Caliper Mount',
    inspectionDate: inspectionDate(16, 8.5),
    inspector: 'INS-17',
    status: 'pass',
    defectCount: 0,
    score: 96,
    station: 'Line C',
    defectType: '-',
  },
  {
    id: 'INSP-2045',
    productId: 'PRD-8781',
    productName: 'ABS Sensor Bracket',
    inspectionDate: inspectionDate(17, 14.2),
    inspector: 'INS-03',
    status: 'warning',
    defectCount: 1,
    score: 82,
    station: 'Line A',
    defectType: 'Dimensional Issues',
  },
  {
    id: 'INSP-2044',
    productId: 'PRD-8770',
    productName: 'Fuel Injector Rail',
    inspectionDate: inspectionDate(17, 11.5),
    inspector: 'INS-09',
    status: 'fail',
    defectCount: 2,
    score: 58,
    station: 'Line D',
    defectType: 'Functional Defects',
  },
  {
    id: 'INSP-2043',
    productId: 'PRD-8762',
    productName: 'Gearbox Casing',
    inspectionDate: inspectionDate(17, 9.0),
    inspector: 'INS-17',
    status: 'pass',
    defectCount: 0,
    score: 95,
    station: 'Line B',
    defectType: '-',
  },
  {
    id: 'INSP-2042',
    productId: 'PRD-8754',
    productName: 'Transmission Support Arm',
    inspectionDate: inspectionDate(18, 15.3),
    inspector: 'INS-03',
    status: 'pass',
    defectCount: 0,
    score: 97,
    station: 'Line C',
    defectType: '-',
  },
  {
    id: 'INSP-2041',
    productId: 'PRD-8740',
    productName: 'Rotor Hub Plate',
    inspectionDate: inspectionDate(18, 12.1),
    inspector: 'INS-09',
    status: 'fail',
    defectCount: 3,
    score: 52,
    station: 'Line D',
    defectType: 'Contamination',
  },
  {
    id: 'INSP-2040',
    productId: 'PRD-8731',
    productName: 'Cooling Manifold',
    inspectionDate: inspectionDate(19, 10.8),
    inspector: 'INS-17',
    status: 'pass',
    defectCount: 0,
    score: 99,
    station: 'Line A',
    defectType: '-',
  },
  {
    id: 'INSP-2039',
    productId: 'PRD-8722',
    productName: 'Axle Clamp Housing',
    inspectionDate: inspectionDate(19, 8.4),
    inspector: 'INS-03',
    status: 'warning',
    defectCount: 1,
    score: 84,
    station: 'Line B',
    defectType: 'Cosmetic Defects',
  },
]

const detailsMap: Record<string, InspectionDetail> = {
  'INSP-2048': {
    id: 'INSP-2048',
    productId: 'PRD-8821',
    productName: 'Hydraulic Valve Housing',
    batch: 'B-2026-01-31-A',
    inspectionDate: inspectionDate(16, 10.7),
    inspectionTime: '10:42 AM',
    inspector: 'INS-17',
    status: 'pass',
    defectCount: 0,
    score: 71,
    station: 'Line A',
    checklist: [
      { label: 'Dimensional accuracy', passed: true },
      { label: 'Surface finish', passed: false },
      { label: 'Color match', passed: true },
    ],
    defectDetails: [
      {
        severity: 'major',
        category: 'Surface',
        location: 'Outer rim near mounting slot',
        notes: 'Scratch depth exceeds threshold and may affect sealing.',
      },
    ],
    action: {
      resolutionStatus: 'Pending',
      notes: 'Assigned to rework team for polishing and re-inspection.',
      updatedAt: '2026-01-31T11:05:00.000Z',
    },
    quickStats: {
      todayInspections: 48,
      failureRate: 8.3,
      avgTimeSeconds: 222,
    },
  },
  'INSP-2047': {
    id: 'INSP-2047',
    productId: 'PRD-8802',
    productName: 'Steering Shaft Assembly',
    batch: 'B-2026-01-30-C',
    inspectionDate: inspectionDate(16, 9.97),
    inspectionTime: '09:58 AM',
    inspector: 'INS-09',
    status: 'fail',
    defectCount: 1,
    score: 64,
    station: 'Line B',
    checklist: [
      { label: 'Dimensional accuracy', passed: true },
      { label: 'Surface finish', passed: false },
      { label: 'Torque resistance', passed: false },
    ],
    defectDetails: [
      {
        severity: 'critical',
        category: 'Functional',
        location: 'Shaft bore — center section',
        notes: 'Torque test failure at 85Nm (spec: 120Nm min). Shaft slipped during rotation test.',
      },
    ],
    action: {
      resolutionStatus: 'Quarantined',
      notes: 'Batch quarantined. Root cause analysis initiated by engineering team.',
      updatedAt: '2026-01-30T14:20:00.000Z',
    },
    quickStats: {
      todayInspections: 48,
      failureRate: 12.1,
      avgTimeSeconds: 198,
    },
  },
}

export function findDetailById(id: string): InspectionDetail | undefined {
  return detailsMap[id]
}

export const inspectionFilterOptions = {
  results: [
    { label: 'Pass', value: 'pass' },
    { label: 'Fail', value: 'fail' },
    { label: 'Warning', value: 'warning' },
  ],
  defectTypes: [
    { label: 'Surface Defects', value: 'Surface Defects' },
    { label: 'Dimensional Issues', value: 'Dimensional Issues' },
    { label: 'Functional Defects', value: 'Functional Defects' },
    { label: 'Cosmetic Defects', value: 'Cosmetic Defects' },
    { label: 'Contamination', value: 'Contamination' },
  ],
  inspectors: [
    { label: 'INS-03', value: 'INS-03' },
    { label: 'INS-09', value: 'INS-09' },
    { label: 'INS-17', value: 'INS-17' },
  ],
}
