import { Check, ChevronDown, Search, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { cn } from '../../utils/classNames'
import styles from './FilterDropdown.module.css'

export interface FilterOption {
  label: string
  value: string
}

export interface FilterDropdownProps {
  label: string
  options: FilterOption[]
  selected: string[]
  onChange: (selected: string[]) => void
  multi?: boolean
  className?: string
}

export const FilterDropdown = ({
  label,
  options,
  selected,
  onChange,
  multi = true,
  className,
}: FilterDropdownProps) => {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const containerRef = useRef<HTMLDivElement | null>(null)

  const selectedSet = useMemo(() => new Set(selected), [selected])

  const filteredOptions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    if (!normalizedQuery) {
      return options
    }

    return options.filter((option) => option.label.toLowerCase().includes(normalizedQuery))
  }, [options, query])

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        event.target instanceof Node &&
        !containerRef.current.contains(event.target)
      ) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
    }
  }, [])

  useEffect(() => {
    if (!open) {
      return
    }

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  const handleSelect = (value: string) => {
    if (multi) {
      const next = selectedSet.has(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value]
      onChange(next)
      return
    }

    onChange([value])
    setOpen(false)
  }

  const selectedLabels = options
    .filter((option) => selectedSet.has(option.value))
    .map((option) => option.label)

  return (
    <div className={cn(styles.container, className)} ref={containerRef}>
      <span className={styles.label}>{label}</span>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <span className={styles.valueText}>
          {selectedLabels.length
            ? multi
              ? `${selectedLabels.length} selected`
              : selectedLabels[0]
            : `Select ${label.toLowerCase()}`}
        </span>
        <span className={styles.triggerMeta}>
          {selectedLabels.length ? (
            <span className={styles.appliedBadge}>{selectedLabels.length}</span>
          ) : null}
          <ChevronDown
            className={cn(styles.chevron, open && styles.chevronOpen)}
            aria-hidden="true"
          />
        </span>
      </button>

      {open ? (
        <div className={styles.panel}>
          <div className={styles.searchRow}>
            <Search size={16} aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className={styles.searchInput}
              placeholder="Search options"
              aria-label="Search options"
            />
          </div>

          <ul className={styles.options} role="listbox" aria-multiselectable={multi}>
            {filteredOptions.length ? (
              filteredOptions.map((option) => {
                const isSelected = selectedSet.has(option.value)

                return (
                  <li key={option.value} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      className={cn(styles.option, isSelected && styles.optionSelected)}
                      onClick={() => handleSelect(option.value)}
                    >
                      <span>{option.label}</span>
                      {isSelected ? <Check size={16} aria-hidden="true" /> : null}
                    </button>
                  </li>
                )
              })
            ) : (
              <li className={styles.emptyState}>No options found.</li>
            )}
          </ul>

          {selected.length ? (
            <button type="button" className={styles.clearButton} onClick={() => onChange([])}>
              <X size={14} aria-hidden="true" />
              Clear all filters
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
