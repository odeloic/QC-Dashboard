import { Minus, TrendingDown, TrendingUp } from 'lucide-react'
import type { MetricData } from '../../types'
import { formatNumber, formatPercentage } from '../../utils/formatters'
import { cn } from '../../utils/classNames'
import { StatusBadge } from '../StatusBadge/StatusBadge'
import styles from './MetricCard.module.css'

export interface MetricCardProps {
  data: MetricData
  loading?: boolean
  className?: string
}

const formatValue = (value: MetricData['value']): string => {
  if (typeof value === 'number') {
    return formatNumber(value)
  }

  return value
}

export const MetricCard = ({ data, loading = false, className }: MetricCardProps) => {
  if (loading) {
    return (
      <article className={cn(styles.card, className)} aria-busy="true">
        <div className={cn(styles.skeleton, styles.titleSkeleton)} />
        <div className={cn(styles.skeleton, styles.valueSkeleton)} />
        <div className={cn(styles.skeleton, styles.trendSkeleton)} />
      </article>
    )
  }

  const hasTrend = typeof data.trend === 'number'
  const trendDirection = hasTrend
    ? data.trend > 0
      ? 'positive'
      : data.trend < 0
        ? 'negative'
        : 'neutral'
    : null

  return (
    <article className={cn(styles.card, className)}>
      <header className={styles.header}>
        <h3 className={styles.label}>{data.label}</h3>
        {data.status ? <StatusBadge status={data.status} size="sm" /> : null}
      </header>

      <p className={styles.value}>{formatValue(data.value)}</p>

      {hasTrend ? (
        <p
          className={cn(
            styles.trend,
            trendDirection === 'positive' && styles.positive,
            trendDirection === 'negative' && styles.negative
          )}
        >
          {trendDirection === 'positive' ? <TrendingUp size={16} aria-hidden="true" /> : null}
          {trendDirection === 'negative' ? <TrendingDown size={16} aria-hidden="true" /> : null}
          {trendDirection === 'neutral' ? <Minus size={16} aria-hidden="true" /> : null}
          {formatPercentage(Math.abs(data.trend))} vs previous period
        </p>
      ) : null}
    </article>
  )
}
