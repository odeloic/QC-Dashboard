import { Search, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cn } from '../../utils/classNames'
import styles from './SearchBar.module.css'

export interface SearchBarProps {
  placeholder?: string
  value: string
  onChange: (value: string) => void
  debounceMs?: number
  disabled?: boolean
  className?: string
}

export const SearchBar = ({
  placeholder = 'Search inspections, lines, operators...',
  value,
  onChange,
  debounceMs = 300,
  disabled = false,
  className,
}: SearchBarProps) => {
  const [draftValue, setDraftValue] = useState(value)

  useEffect(() => {
    setDraftValue(value)
  }, [value])

  useEffect(() => {
    if (draftValue === value) {
      return
    }

    const timer = window.setTimeout(() => {
      onChange(draftValue)
    }, debounceMs)

    return () => {
      window.clearTimeout(timer)
    }
  }, [debounceMs, draftValue, onChange, value])

  const handleClear = () => {
    setDraftValue('')
    onChange('')
  }

  return (
    <div className={cn(styles.wrapper, disabled && styles.disabled, className)}>
      <Search className={styles.leadingIcon} aria-hidden="true" />
      <input
        type="search"
        value={draftValue}
        onChange={(event) => setDraftValue(event.target.value)}
        placeholder={placeholder}
        className={styles.input}
        disabled={disabled}
        aria-label={placeholder}
      />
      {draftValue ? (
        <button
          type="button"
          className={styles.clearButton}
          onClick={handleClear}
          disabled={disabled}
          aria-label="Clear search input"
        >
          <X size={16} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  )
}
