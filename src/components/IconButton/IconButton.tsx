import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../utils/classNames'
import { Tooltip } from '../Tooltip/Tooltip'
import styles from './IconButton.module.css'

export interface IconButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'onClick' | 'children'
> {
  icon: ReactNode
  size?: 'sm' | 'md' | 'lg'
  tooltip?: string
  active?: boolean
  onClick?: () => void
  ariaLabel: string
  className?: string
}

export const IconButton = ({
  icon,
  size = 'md',
  tooltip,
  active = false,
  onClick,
  ariaLabel,
  className,
  type = 'button',
  ...rest
}: IconButtonProps) => {
  const content = (
    <button
      type={type}
      className={cn(styles.button, styles[size], active && styles.active, className)}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-pressed={active || undefined}
      {...rest}
    >
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
    </button>
  )

  if (!tooltip) {
    return content
  }

  return <Tooltip content={tooltip}>{content}</Tooltip>
}
