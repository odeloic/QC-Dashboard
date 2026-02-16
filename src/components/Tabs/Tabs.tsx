import type { KeyboardEvent, ReactNode } from 'react'
import { useId, useRef } from 'react'
import { cn } from '../../utils/classNames'
import styles from './Tabs.module.css'

export interface Tab {
  id: string
  label: string
  icon?: ReactNode
  badge?: number
}

export interface TabsProps {
  tabs: Tab[]
  activeTab: string
  onChange: (tabId: string) => void
  className?: string
}

export const Tabs = ({ tabs, activeTab, onChange, className }: TabsProps) => {
  const idBase = useId()
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLButtonElement>) => {
    let targetIndex = index

    if (event.key === 'ArrowRight') {
      targetIndex = (index + 1) % tabs.length
    } else if (event.key === 'ArrowLeft') {
      targetIndex = (index - 1 + tabs.length) % tabs.length
    } else if (event.key === 'Home') {
      targetIndex = 0
    } else if (event.key === 'End') {
      targetIndex = tabs.length - 1
    } else {
      return
    }

    event.preventDefault()
    const next = tabs[targetIndex]
    onChange(next.id)
    tabRefs.current[targetIndex]?.focus()
  }

  return (
    <div className={cn(styles.tabs, className)} role="tablist" aria-label="Tabs">
      {tabs.map((tab, index) => {
        const isActive = tab.id === activeTab

        return (
          <button
            key={tab.id}
            ref={(element) => {
              tabRefs.current[index] = element
            }}
            id={`${idBase}-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={`${idBase}-panel-${tab.id}`}
            tabIndex={isActive ? 0 : -1}
            className={cn(styles.tab, isActive && styles.active)}
            onClick={() => onChange(tab.id)}
            onKeyDown={(event) => handleKeyDown(index, event)}
          >
            {tab.icon ? (
              <span className={styles.icon} aria-hidden="true">
                {tab.icon}
              </span>
            ) : null}
            <span>{tab.label}</span>
            {typeof tab.badge === 'number' ? (
              <span className={styles.badge}>{tab.badge}</span>
            ) : null}
          </button>
        )
      })}
    </div>
  )
}
