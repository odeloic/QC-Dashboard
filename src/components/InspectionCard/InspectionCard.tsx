import { CalendarDays, Hash, ShieldCheck, User2 } from 'lucide-react'
import type { InspectionResult } from '../../types'
import { cn } from '../../utils/classNames'
import { formatDate } from '../../utils/formatters'
import { StatusBadge } from '../StatusBadge/StatusBadge'
import styles from './InspectionCard.module.css'

export interface InspectionCardProps {
  inspection: InspectionResult
  variant?: 'compact' | 'expanded'
  onClick?: () => void
  className?: string
}

const InspectionCardContent = ({
  inspection,
  variant,
}: {
  inspection: InspectionResult
  variant: 'compact' | 'expanded'
}) => {
  return (
    <>
      <header className={styles.header}>
        <div>
          <p className={styles.productId}>{inspection.productId}</p>
          <h3 className={styles.productName}>{inspection.productName}</h3>
        </div>
        <StatusBadge status={inspection.status} size="sm" />
      </header>

      <div className={styles.metaGrid}>
        <p className={styles.metaItem}>
          <CalendarDays size={14} aria-hidden="true" />
          {formatDate(inspection.inspectionDate)}
        </p>
        <p className={styles.metaItem}>
          <User2 size={14} aria-hidden="true" />
          {inspection.inspector}
        </p>
        <p className={styles.metaItem}>
          <ShieldCheck size={14} aria-hidden="true" />
          Score: {inspection.score}
        </p>
        <p className={styles.metaItem}>
          <Hash size={14} aria-hidden="true" />
          Defects: {inspection.defectCount}
        </p>
      </div>

      {variant === 'expanded' ? (
        <footer className={styles.footer}>
          <span>Station: {inspection.station}</span>
          <span>ID: {inspection.id}</span>
        </footer>
      ) : null}
    </>
  )
}

export const InspectionCard = ({
  inspection,
  variant = 'compact',
  onClick,
  className,
}: InspectionCardProps) => {
  if (onClick) {
    return (
      <button
        type="button"
        className={cn(styles.card, styles[variant], styles.clickable, className)}
        onClick={onClick}
      >
        <InspectionCardContent inspection={inspection} variant={variant} />
      </button>
    )
  }

  return (
    <article className={cn(styles.card, styles[variant], className)}>
      <InspectionCardContent inspection={inspection} variant={variant} />
    </article>
  )
}
