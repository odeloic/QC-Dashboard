import { LoaderCircle } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../utils/classNames'
import styles from './Button.module.css'

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  disabled?: boolean
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
  onClick?: () => void
  children: ReactNode
  className?: string
}

export const Button = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon,
  iconPosition = 'left',
  onClick,
  children,
  className,
  type = 'button',
  ...rest
}: ButtonProps) => {
  const isDisabled = disabled || loading

  return (
    <button
      type={type}
      className={cn(styles.button, styles[variant], styles[size], className)}
      disabled={isDisabled}
      onClick={onClick}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <LoaderCircle className={cn(styles.icon, styles.spinner)} aria-hidden="true" />
      ) : null}
      {!loading && icon && iconPosition === 'left' ? (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
      {!loading && icon && iconPosition === 'right' ? (
        <span className={styles.icon} aria-hidden="true">
          {icon}
        </span>
      ) : null}
    </button>
  )
}
