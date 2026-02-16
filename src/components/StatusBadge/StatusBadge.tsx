import { AlertTriangle, CheckCircle2, Clock3, XCircle } from 'lucide-react'
import type { ComponentType } from 'react'
import type { QualityStatus } from '../../types'
import { cn } from '../../utils/classNames'
import styles from './StatusBadge.module.css'

export interface StatusBadgeProps {
  status: QualityStatus
  size?: 'sm' | 'md' | 'lg'
  showIcon?: boolean
  label?: string
  className?: string
}

const STATUS_LABELS: Record<QualityStatus, string> = {
  pass: 'Pass',
  fail: 'Fail',
  warning: 'Warning',
  pending: 'Pending',
}

const STATUS_ICONS = {
  pass: CheckCircle2,
  fail: XCircle,
  warning: AlertTriangle,
  pending: Clock3,
} satisfies Record<QualityStatus, ComponentType<{ className?: string }>>

export const StatusBadge = ({
  status,
  size = 'md',
  showIcon = true,
  label,
  className,
}: StatusBadgeProps) => {
  const Icon = STATUS_ICONS[status]

  return (
    <span
      className={cn(styles.badge, styles[status], styles[`size-${size}`], className)}
      aria-label={`Status ${label ?? STATUS_LABELS[status]}`}
    >
      {showIcon ? <Icon className={styles.icon} aria-hidden="true" /> : null}
      <span className={styles.label}>{label ?? STATUS_LABELS[status]}</span>
    </span>
  )
}
