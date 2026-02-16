import { cn } from '../../utils/classNames'
import styles from './QualityScoreGauge.module.css'

export interface QualityScoreGaugeProps {
  score: number
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
  className?: string
}

const clampScore = (score: number): number => {
  if (score < 0) {
    return 0
  }

  if (score > 100) {
    return 100
  }

  return Math.round(score)
}

const getTone = (score: number): 'good' | 'warning' | 'critical' => {
  if (score >= 80) {
    return 'good'
  }

  if (score >= 60) {
    return 'warning'
  }

  return 'critical'
}

const getStatusLabel = (score: number): string => {
  if (score >= 80) {
    return 'Excellent'
  }

  if (score >= 60) {
    return 'Needs Review'
  }

  return 'Critical'
}

const SIZE_MAP = {
  sm: { diameter: 72, stroke: 6, textClass: styles.scoreSm },
  md: { diameter: 96, stroke: 6, textClass: styles.scoreMd },
  lg: { diameter: 128, stroke: 8, textClass: styles.scoreLg },
} as const

export const QualityScoreGauge = ({
  score,
  size = 'md',
  showLabel = true,
  className,
}: QualityScoreGaugeProps) => {
  const clamped = clampScore(score)
  const tone = getTone(clamped)
  const config = SIZE_MAP[size]
  const radius = (config.diameter - config.stroke) / 2
  const circumference = 2 * Math.PI * radius
  const progress = (clamped / 100) * circumference

  return (
    <div className={cn(styles.wrapper, className)}>
      <div className={cn(styles.gauge, styles[size])}>
        <svg
          width={config.diameter}
          height={config.diameter}
          viewBox={`0 0 ${config.diameter} ${config.diameter}`}
          aria-label={`Quality score ${clamped}%`}
          role="img"
        >
          <circle
            className={styles.track}
            cx={config.diameter / 2}
            cy={config.diameter / 2}
            r={radius}
            strokeWidth={config.stroke}
          />
          <circle
            className={cn(styles.progress, styles[`tone-${tone}`])}
            cx={config.diameter / 2}
            cy={config.diameter / 2}
            r={radius}
            strokeWidth={config.stroke}
            strokeDasharray={`${progress} ${circumference}`}
            strokeDashoffset="0"
          />
        </svg>
        <span className={cn(styles.score, config.textClass)}>{clamped}%</span>
      </div>
      {showLabel ? <span className={styles.label}>{getStatusLabel(clamped)}</span> : null}
    </div>
  )
}
