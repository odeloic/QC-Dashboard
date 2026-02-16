import { Info, TriangleAlert } from 'lucide-react'
import type { ComponentType } from 'react'
import { cn } from '../../utils/classNames'
import styles from './AlertCard.module.css'

export type AlertTone = 'critical' | 'warning' | 'info'

export interface AlertCardProps {
  tone: AlertTone
  title: string
  message: string
  timeLabel: string
  primaryActionLabel: string
  secondaryActionLabel: string
  onPrimaryAction?: () => void
  onSecondaryAction?: () => void
  className?: string
}

const ICON_BY_TONE: Record<AlertTone, ComponentType<{ className?: string }>> = {
  critical: TriangleAlert,
  warning: TriangleAlert,
  info: Info,
}

export const AlertCard = ({
  tone,
  title,
  message,
  timeLabel,
  primaryActionLabel,
  secondaryActionLabel,
  onPrimaryAction,
  onSecondaryAction,
  className,
}: AlertCardProps) => {
  const Icon = ICON_BY_TONE[tone]

  return (
    <article className={cn(styles.card, styles[tone], className)}>
      <div className={styles.iconWrap}>
        <Icon className={styles.icon} aria-hidden="true" />
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.message}>{message}</p>

        <div className={styles.metaRow}>
          <span className={styles.time}>{timeLabel}</span>
          <div className={styles.actions}>
            <button type="button" className={styles.actionButton} onClick={onPrimaryAction}>
              {primaryActionLabel}
            </button>
            <button type="button" className={styles.actionButton} onClick={onSecondaryAction}>
              {secondaryActionLabel}
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
