import type { ReactNode } from 'react'
import { cn } from '../../utils/classNames'
import styles from './CardContainer.module.css'

export interface CardContainerProps {
  title?: ReactNode
  headerRight?: ReactNode
  children: ReactNode
  footer?: ReactNode
  className?: string
}

export const CardContainer = ({
  title,
  headerRight,
  children,
  footer,
  className,
}: CardContainerProps) => {
  return (
    <article className={cn(styles.card, className)}>
      {title || headerRight ? (
        <header className={styles.header}>
          {title ? <h3 className={styles.title}>{title}</h3> : <span />}
          {headerRight ? <div className={styles.headerRight}>{headerRight}</div> : null}
        </header>
      ) : null}

      <div className={styles.body}>{children}</div>

      {footer ? <footer className={styles.footer}>{footer}</footer> : null}
    </article>
  )
}
