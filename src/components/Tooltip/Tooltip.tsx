import {
  type FocusEventHandler,
  type MouseEventHandler,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react'
import { cn } from '../../utils/classNames'
import styles from './Tooltip.module.css'

export interface TooltipProps {
  content: string
  position?: 'top' | 'right' | 'bottom' | 'left'
  children: ReactNode
  delay?: number
  className?: string
}

export const Tooltip = ({
  content,
  position = 'top',
  children,
  delay = 200,
  className,
}: TooltipProps) => {
  const [visible, setVisible] = useState(false)
  const timeoutRef = useRef<number | null>(null)
  const tooltipId = useId()

  const clearTimer = () => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }

  const show = () => {
    clearTimer()
    timeoutRef.current = window.setTimeout(() => {
      setVisible(true)
    }, delay)
  }

  const hide = () => {
    clearTimer()
    setVisible(false)
  }

  const handleMouseEnter: MouseEventHandler<HTMLSpanElement> = () => {
    show()
  }

  const handleMouseLeave: MouseEventHandler<HTMLSpanElement> = () => {
    hide()
  }

  const handleFocus: FocusEventHandler<HTMLSpanElement> = () => {
    show()
  }

  const handleBlur: FocusEventHandler<HTMLSpanElement> = () => {
    hide()
  }

  useEffect(() => {
    return () => {
      clearTimer()
    }
  }, [])

  return (
    <span
      className={cn(styles.wrapper, className)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      aria-describedby={visible ? tooltipId : undefined}
    >
      <span className={styles.trigger}>{children}</span>
      <span
        id={tooltipId}
        role="tooltip"
        className={cn(styles.tooltip, styles[position], visible && styles.visible)}
      >
        {content}
        <span className={styles.arrow} aria-hidden="true" />
      </span>
    </span>
  )
}
