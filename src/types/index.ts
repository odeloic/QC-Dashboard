export type QualityStatus = 'pass' | 'fail' | 'warning' | 'pending'

export interface InspectionResult {
  id: string
  productId: string
  productName: string
  inspectionDate: string
  inspector: string
  status: QualityStatus
  defectCount: number
  score: number
  station: string
}

export type DefectSeverity = 'critical' | 'major' | 'minor'

export interface DefectReport {
  id: string
  inspectionId: string
  defectType: string
  severity: DefectSeverity
  location: string
  description: string
  imageUrl?: string
  reportedBy: string
  reportedAt: string
}

export interface MetricData {
  label: string
  value: string | number
  trend?: number
  status?: QualityStatus
}

export interface ChartDataPoint {
  label: string
  value: number
  category?: string
}
