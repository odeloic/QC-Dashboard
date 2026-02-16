import type { QualityStatus } from '../types'

const numberFormatter = new Intl.NumberFormat('en-US')

const percentFormatter = new Intl.NumberFormat('en-US', {
  maximumFractionDigits: 1,
  minimumFractionDigits: 0,
})

export const formatDate = (date: string | Date): string => {
  const parsedDate = typeof date === 'string' ? new Date(date) : date

  if (Number.isNaN(parsedDate.getTime())) {
    return 'Invalid date'
  }

  return parsedDate.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export const formatPercentage = (value: number): string => {
  return `${percentFormatter.format(value)}%`
}

export const formatNumber = (value: number): string => {
  return numberFormatter.format(value)
}

const STATUS_COLOR_MAP: Record<QualityStatus, string> = {
  pass: '--color-success',
  fail: '--color-error',
  warning: '--color-warning',
  pending: '--color-info',
}

export const getStatusColor = (status: QualityStatus): string => {
  return STATUS_COLOR_MAP[status]
}
