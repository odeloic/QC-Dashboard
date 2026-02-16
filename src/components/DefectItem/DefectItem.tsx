import { ChevronDown, ChevronUp, MapPin } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { DefectReport, QualityStatus } from '../../types'
import { cn } from '../../utils/classNames'
import { formatDate } from '../../utils/formatters'
import { StatusBadge } from '../StatusBadge/StatusBadge'
import styles from './DefectItem.module.css'

export interface DefectItemProps {
  defect: DefectReport
  expandable?: boolean
  onExpand?: () => void
  className?: string
}

const SEVERITY_STATUS_MAP: Record<DefectReport['severity'], QualityStatus> = {
  critical: 'fail',
  major: 'warning',
  minor: 'pending',
}

export const DefectItem = ({ defect, expandable = true, onExpand, className }: DefectItemProps) => {
  const [expanded, setExpanded] = useState(false)

  const severityStatus = useMemo(() => SEVERITY_STATUS_MAP[defect.severity], [defect.severity])

  const handleExpand = () => {
    setExpanded((current) => !current)
    onExpand?.()
  }

  return (
    <article className={cn(styles.item, className)}>
      <div className={styles.header}>
        <div>
          <h4 className={styles.title}>{defect.defectType}</h4>
          <p className={styles.meta}>
            <MapPin size={14} aria-hidden="true" />
            {defect.location}
          </p>
        </div>
        <StatusBadge status={severityStatus} label={defect.severity} size="sm" showIcon={false} />
      </div>

      {defect.imageUrl ? (
        <img
          className={styles.thumbnail}
          src={defect.imageUrl}
          alt={`${defect.defectType} defect`}
          loading="lazy"
        />
      ) : null}

      <p className={cn(styles.description, !expanded && expandable && styles.clamped)}>
        {defect.description}
      </p>

      <footer className={styles.footer}>
        <span>Reported by {defect.reportedBy}</span>
        <span>{formatDate(defect.reportedAt)}</span>
      </footer>

      {expandable ? (
        <button
          type="button"
          className={styles.expandButton}
          onClick={handleExpand}
          aria-expanded={expanded}
        >
          {expanded ? (
            <ChevronUp size={16} aria-hidden="true" />
          ) : (
            <ChevronDown size={16} aria-hidden="true" />
          )}
          {expanded ? 'Show less' : 'Show details'}
        </button>
      ) : null}
    </article>
  )
}
