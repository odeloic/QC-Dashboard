import type { QualityStatus } from '../../types'
import { cn } from '../../utils/classNames'
import styles from './ProgressBar.module.css'

export interface ProgressBarProps {
  value: number
  status?: QualityStatus
  showLabel?: boolean
  indeterminate?: boolean
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const clampValue = (value: number): number => {
  if (value < 0) {
    return 0
  }

  if (value > 100) {
    return 100
  }

  return Math.round(value)
}

export const ProgressBar = ({
  value,
  status = 'pass',
  showLabel = true,
  indeterminate = false,
  size = 'md',
  className,
}: ProgressBarProps) => {
  const clamped = clampValue(value)

  return (
    <div className={cn(styles.wrapper, className)}>
      {showLabel ? (
        <div className={styles.meta}>
          <span className={styles.metaLabel}>Progress</span>
          <span className={styles.metaValue}>{indeterminate ? 'In progress' : `${clamped}%`}</span>
        </div>
      ) : null}

      {indeterminate ? (
        <div
          className={cn(styles.track, styles[size])}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuetext="Loading"
        >
          <span className={cn(styles.indeterminate, styles[`status-${status}`])} />
        </div>
      ) : (
        <progress
          className={cn(styles.progress, styles[size], styles[`status-${status}`])}
          value={clamped}
          max={100}
          aria-label="Progress"
        />
      )}
    </div>
  )
}
