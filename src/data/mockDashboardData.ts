import type { MetricData } from '../types'
import type { InspectionResult } from '../types'

export type DefectType =
  | 'Surface Defects'
  | 'Dimensional Issues'
  | 'Functional Defects'
  | 'Cosmetic Defects'
  | 'Contamination'

export interface DashboardInspection extends InspectionResult {
  defectTypes: DefectType[]
}

export interface TrendPoint {
  date: string
  pass: number
  warning: number
  fail: number
}

export interface DefectCategoryPoint {
  label: DefectType
  value: number
  colorToken: string
}

export interface CriticalAlert {
  id: string
  severity: 'critical' | 'warning'
  title: string
  message: string
  actionLabel: string
  timeAgo: string
  occurredAt: string
  station: string
  inspector: string
}

const DAY_IN_MS = 1000 * 60 * 60 * 24
const REFERENCE_DATE = new Date('2026-02-16T12:00:00.000Z')

const inspectionDate = (daysAgo: number, hourUtc: number) => {
  return new Date(REFERENCE_DATE.getTime() - daysAgo * DAY_IN_MS + hourUtc * 60 * 60 * 1000).toISOString()
}

export const mockInspections: DashboardInspection[] = [
  {
    id: 'insp-1001',
    productId: 'PRD-9142',
    productName: 'Hydraulic Valve Body',
    inspectionDate: inspectionDate(0, -2),
    inspector: 'A. Johnson',
    status: 'pass',
    defectCount: 0,
    score: 98,
    station: 'Line A',
    defectTypes: [],
  },
  {
    id: 'insp-1002',
    productId: 'PRD-9138',
    productName: 'Steering Shaft Assembly',
    inspectionDate: inspectionDate(1, -1),
    inspector: 'M. Garcia',
    status: 'warning',
    defectCount: 1,
    score: 82,
    station: 'Line B',
    defectTypes: ['Surface Defects'],
  },
  {
    id: 'insp-1003',
    productId: 'PRD-9112',
    productName: 'Brake Caliper Mount',
    inspectionDate: inspectionDate(2, -3),
    inspector: 'R. Singh',
    status: 'fail',
    defectCount: 3,
    score: 61,
    station: 'Line C',
    defectTypes: ['Dimensional Issues', 'Functional Defects'],
  },
  {
    id: 'insp-1004',
    productId: 'PRD-9107',
    productName: 'ABS Sensor Bracket',
    inspectionDate: inspectionDate(3, -2),
    inspector: 'E. Brown',
    status: 'pass',
    defectCount: 0,
    score: 95,
    station: 'Line D',
    defectTypes: [],
  },
  {
    id: 'insp-1005',
    productId: 'PRD-9085',
    productName: 'Fuel Injector Rail',
    inspectionDate: inspectionDate(4, -1),
    inspector: 'A. Johnson',
    status: 'pass',
    defectCount: 0,
    score: 97,
    station: 'Line A',
    defectTypes: [],
  },
  {
    id: 'insp-1006',
    productId: 'PRD-9064',
    productName: 'Gearbox Casing',
    inspectionDate: inspectionDate(5, -3),
    inspector: 'M. Garcia',
    status: 'warning',
    defectCount: 2,
    score: 79,
    station: 'Line B',
    defectTypes: ['Surface Defects', 'Cosmetic Defects'],
  },
  {
    id: 'insp-1007',
    productId: 'PRD-9059',
    productName: 'Transmission Support Arm',
    inspectionDate: inspectionDate(6, -1),
    inspector: 'R. Singh',
    status: 'pass',
    defectCount: 0,
    score: 96,
    station: 'Line C',
    defectTypes: [],
  },
  {
    id: 'insp-1008',
    productId: 'PRD-9024',
    productName: 'Rotor Hub Plate',
    inspectionDate: inspectionDate(7, -2),
    inspector: 'E. Brown',
    status: 'fail',
    defectCount: 4,
    score: 58,
    station: 'Line D',
    defectTypes: ['Functional Defects', 'Dimensional Issues', 'Contamination'],
  },
  {
    id: 'insp-1009',
    productId: 'PRD-9018',
    productName: 'Cooling Manifold',
    inspectionDate: inspectionDate(8, -1),
    inspector: 'A. Johnson',
    status: 'pass',
    defectCount: 0,
    score: 99,
    station: 'Line A',
    defectTypes: [],
  },
  {
    id: 'insp-1010',
    productId: 'PRD-8997',
    productName: 'Axle Clamp Housing',
    inspectionDate: inspectionDate(9, -4),
    inspector: 'M. Garcia',
    status: 'warning',
    defectCount: 1,
    score: 84,
    station: 'Line B',
    defectTypes: ['Dimensional Issues'],
  },
  {
    id: 'insp-1011',
    productId: 'PRD-8984',
    productName: 'Power Steering Collar',
    inspectionDate: inspectionDate(10, -2),
    inspector: 'R. Singh',
    status: 'pass',
    defectCount: 0,
    score: 94,
    station: 'Line C',
    defectTypes: [],
  },
  {
    id: 'insp-1012',
    productId: 'PRD-8941',
    productName: 'Torque Link Connector',
    inspectionDate: inspectionDate(11, -3),
    inspector: 'E. Brown',
    status: 'fail',
    defectCount: 2,
    score: 65,
    station: 'Line D',
    defectTypes: ['Functional Defects', 'Surface Defects'],
  },
  {
    id: 'insp-1013',
    productId: 'PRD-8926',
    productName: 'Valve Spring Retainer',
    inspectionDate: inspectionDate(12, -1),
    inspector: 'A. Johnson',
    status: 'pass',
    defectCount: 0,
    score: 97,
    station: 'Line A',
    defectTypes: [],
  },
  {
    id: 'insp-1014',
    productId: 'PRD-8888',
    productName: 'Suspension Arm Core',
    inspectionDate: inspectionDate(14, -2),
    inspector: 'M. Garcia',
    status: 'warning',
    defectCount: 1,
    score: 81,
    station: 'Line B',
    defectTypes: ['Cosmetic Defects'],
  },
  {
    id: 'insp-1015',
    productId: 'PRD-8861',
    productName: 'Bearing Channel Plate',
    inspectionDate: inspectionDate(16, -4),
    inspector: 'R. Singh',
    status: 'pass',
    defectCount: 0,
    score: 96,
    station: 'Line C',
    defectTypes: [],
  },
  {
    id: 'insp-1016',
    productId: 'PRD-8829',
    productName: 'Control Arm Bracket',
    inspectionDate: inspectionDate(18, -3),
    inspector: 'E. Brown',
    status: 'fail',
    defectCount: 3,
    score: 63,
    station: 'Line D',
    defectTypes: ['Dimensional Issues', 'Contamination'],
  },
  {
    id: 'insp-1017',
    productId: 'PRD-8792',
    productName: 'Brake Actuator Joint',
    inspectionDate: inspectionDate(20, -2),
    inspector: 'A. Johnson',
    status: 'pass',
    defectCount: 0,
    score: 95,
    station: 'Line A',
    defectTypes: [],
  },
  {
    id: 'insp-1018',
    productId: 'PRD-8744',
    productName: 'Frame Crossmember',
    inspectionDate: inspectionDate(22, -1),
    inspector: 'M. Garcia',
    status: 'warning',
    defectCount: 2,
    score: 77,
    station: 'Line B',
    defectTypes: ['Surface Defects', 'Dimensional Issues'],
  },
  {
    id: 'insp-1019',
    productId: 'PRD-8701',
    productName: 'Drive Shaft Collar',
    inspectionDate: inspectionDate(25, -4),
    inspector: 'R. Singh',
    status: 'pass',
    defectCount: 0,
    score: 93,
    station: 'Line C',
    defectTypes: [],
  },
  {
    id: 'insp-1020',
    productId: 'PRD-8662',
    productName: 'Engine Mount Plate',
    inspectionDate: inspectionDate(28, -2),
    inspector: 'E. Brown',
    status: 'fail',
    defectCount: 4,
    score: 55,
    station: 'Line D',
    defectTypes: ['Functional Defects', 'Surface Defects', 'Contamination'],
  },
  {
    id: 'insp-1021',
    productId: 'PRD-8614',
    productName: 'Injector Nozzle Ring',
    inspectionDate: inspectionDate(30, -3),
    inspector: 'A. Johnson',
    status: 'pass',
    defectCount: 0,
    score: 98,
    station: 'Line A',
    defectTypes: [],
  },
  {
    id: 'insp-1022',
    productId: 'PRD-8580',
    productName: 'Wheel Hub Spacer',
    inspectionDate: inspectionDate(33, -1),
    inspector: 'M. Garcia',
    status: 'warning',
    defectCount: 1,
    score: 80,
    station: 'Line B',
    defectTypes: ['Cosmetic Defects'],
  },
  {
    id: 'insp-1023',
    productId: 'PRD-8527',
    productName: 'Vibration Damping Pad',
    inspectionDate: inspectionDate(36, -2),
    inspector: 'R. Singh',
    status: 'pass',
    defectCount: 0,
    score: 94,
    station: 'Line C',
    defectTypes: [],
  },
  {
    id: 'insp-1024',
    productId: 'PRD-8493',
    productName: 'Camshaft Support Frame',
    inspectionDate: inspectionDate(40, -3),
    inspector: 'E. Brown',
    status: 'fail',
    defectCount: 3,
    score: 60,
    station: 'Line D',
    defectTypes: ['Dimensional Issues', 'Functional Defects'],
  },
]

export const mockCriticalAlerts: CriticalAlert[] = [
  {
    id: 'alert-1001',
    severity: 'critical',
    title: 'Critical • Functional Defect',
    message: 'Product ID: PRD-1042 • Torque failure detected on final test',
    actionLabel: 'Acknowledge',
    timeAgo: '2 hours ago',
    occurredAt: inspectionDate(0, -2),
    station: 'Line C',
    inspector: 'R. Singh',
  },
  {
    id: 'alert-1002',
    severity: 'warning',
    title: 'Warning • Surface Defect',
    message: 'Product ID: PRD-1021 • Scratch depth exceeded threshold',
    actionLabel: 'Assign',
    timeAgo: '4 hours ago',
    occurredAt: inspectionDate(0, -4),
    station: 'Line B',
    inspector: 'M. Garcia',
  },
  {
    id: 'alert-1003',
    severity: 'critical',
    title: 'Critical • Dimensional Issue',
    message: 'Product ID: PRD-1098 • Bore diameter out of tolerance',
    actionLabel: 'Escalate',
    timeAgo: '6 hours ago',
    occurredAt: inspectionDate(0, -6),
    station: 'Line D',
    inspector: 'E. Brown',
  },
]

const DEFECT_COLOR_BY_CATEGORY: Record<DefectType, string> = {
  'Surface Defects': '--color-primary',
  'Dimensional Issues': '--color-warning',
  'Functional Defects': '--color-success',
  'Cosmetic Defects': '--color-text-tertiary',
  Contamination: '--color-error',
}

const clamp = (value: number): number => {
  return Number.isFinite(value) ? value : 0
}

const calculatePassRate = (inspections: DashboardInspection[]): number => {
  if (!inspections.length) {
    return 0
  }

  const passCount = inspections.filter((inspection) => inspection.status === 'pass').length
  return (passCount / inspections.length) * 100
}

const calculateTotalDefects = (inspections: DashboardInspection[]): number => {
  return inspections.reduce((sum, inspection) => sum + inspection.defectCount, 0)
}

const calculateTrendDelta = (currentValue: number, previousValue: number): number => {
  if (previousValue === 0) {
    return currentValue > 0 ? 100 : 0
  }

  return ((currentValue - previousValue) / previousValue) * 100
}

export const buildMetricData = (
  currentInspections: DashboardInspection[],
  previousInspections: DashboardInspection[]
): MetricData[] => {
  const currentPassRate = calculatePassRate(currentInspections)
  const previousPassRate = calculatePassRate(previousInspections)
  const currentInspectionCount = currentInspections.length
  const previousInspectionCount = previousInspections.length
  const currentDefectCount = calculateTotalDefects(currentInspections)
  const previousDefectCount = calculateTotalDefects(previousInspections)
  const currentDefectRate =
    currentInspectionCount > 0 ? (currentDefectCount / (currentInspectionCount * 40)) * 100 : 0
  const previousDefectRate =
    previousInspectionCount > 0 ? (previousDefectCount / (previousInspectionCount * 40)) * 100 : 0
  const currentUnitsInspected = currentInspectionCount * 520
  const previousUnitsInspected = previousInspectionCount * 520
  const currentCriticalIssues = currentInspections.filter((inspection) => inspection.status === 'fail').length
  const previousCriticalIssues = previousInspections.filter((inspection) => inspection.status === 'fail').length

  return [
    {
      label: 'Defect Rate',
      value: `${currentDefectRate.toFixed(1)}%`,
      trend: clamp(calculateTrendDelta(currentDefectRate, previousDefectRate)),
      status: currentDefectRate <= previousDefectRate ? 'pass' : 'fail',
    },
    {
      label: 'Pass Rate',
      value: `${currentPassRate.toFixed(1)}%`,
      trend: clamp(calculateTrendDelta(currentPassRate, previousPassRate)),
      status: currentPassRate >= 90 ? 'pass' : currentPassRate >= 75 ? 'warning' : 'fail',
    },
    {
      label: 'Inspections Completed',
      value: currentUnitsInspected,
      trend: clamp(calculateTrendDelta(currentUnitsInspected, previousUnitsInspected)),
      status: 'pending',
    },
    {
      label: 'Critical Issues',
      value: currentCriticalIssues,
      trend: clamp(calculateTrendDelta(currentCriticalIssues, previousCriticalIssues)),
      status: currentCriticalIssues > previousCriticalIssues ? 'fail' : 'warning',
    },
  ]
}

export const buildTrendData = (
  inspections: DashboardInspection[],
  days = 30,
  endDate = REFERENCE_DATE
): TrendPoint[] => {
  const byDate = new Map<string, TrendPoint>()

  for (let day = days - 1; day >= 0; day -= 1) {
    const date = new Date(endDate.getTime() - day * DAY_IN_MS).toISOString().slice(0, 10)
    byDate.set(date, { date, pass: 0, warning: 0, fail: 0 })
  }

  inspections.forEach((inspection) => {
    const bucket = byDate.get(inspection.inspectionDate.slice(0, 10))
    if (!bucket) {
      return
    }

    if (inspection.status === 'pass') {
      bucket.pass += 1
      return
    }

    if (inspection.status === 'warning') {
      bucket.warning += 1
      return
    }

    if (inspection.status === 'fail') {
      bucket.fail += 1
    }
  })

  return Array.from(byDate.values())
}

export const buildDefectDistribution = (
  inspections: DashboardInspection[],
  maxItems = 5
): DefectCategoryPoint[] => {
  const counts = new Map<DefectType, number>()

  inspections.forEach((inspection) => {
    inspection.defectTypes.forEach((defectType) => {
      counts.set(defectType, (counts.get(defectType) ?? 0) + 1)
    })
  })

  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, maxItems)
    .map(([label, value]) => ({
      label,
      value,
      colorToken: DEFECT_COLOR_BY_CATEGORY[label],
    }))
}

const sortedByDateDesc = [...mockInspections].sort((a, b) => {
  return new Date(b.inspectionDate).getTime() - new Date(a.inspectionDate).getTime()
})

const midpoint = Math.floor(sortedByDateDesc.length / 2)
const baselineCurrent = sortedByDateDesc.slice(0, midpoint)
const baselinePrevious = sortedByDateDesc.slice(midpoint)

export const mockMetrics = buildMetricData(baselineCurrent, baselinePrevious)

export const mockChartData = {
  trends: buildTrendData(mockInspections),
  defectsByType: buildDefectDistribution(mockInspections),
}

export const dashboardFilterOptions = {
  stations: ['Line A', 'Line B', 'Line C', 'Line D'].map((station) => ({
    label: station,
    value: station,
  })),
  inspectors: ['A. Johnson', 'M. Garcia', 'R. Singh', 'E. Brown'].map((inspector) => ({
    label: inspector,
    value: inspector,
  })),
}
