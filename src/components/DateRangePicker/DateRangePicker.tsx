import { CalendarDays, ChevronDown } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { cn } from '../../utils/classNames'
import { Button } from '../Button/Button'
import styles from './DateRangePicker.module.css'

export interface DateRange {
  start: Date
  end: Date
}

export interface DateRangePickerProps {
  value: DateRange
  onChange: (range: DateRange) => void
  presets?: boolean
  className?: string
}

const toDateInput = (value: Date): string => {
  const year = value.getFullYear()
  const month = `${value.getMonth() + 1}`.padStart(2, '0')
  const day = `${value.getDate()}`.padStart(2, '0')

  return `${year}-${month}-${day}`
}

const fromDateInput = (value: string): Date => {
  const parsed = new Date(`${value}T00:00:00`)

  if (Number.isNaN(parsed.getTime())) {
    return new Date()
  }

  return parsed
}

const startOfDay = (date: Date): Date => {
  const next = new Date(date)
  next.setHours(0, 0, 0, 0)
  return next
}

const endOfDay = (date: Date): Date => {
  const next = new Date(date)
  next.setHours(23, 59, 59, 999)
  return next
}

const formatRange = (range: DateRange): string => {
  const formatter = new Intl.DateTimeFormat('en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })

  return `${formatter.format(range.start)} - ${formatter.format(range.end)}`
}

const PRESET_OPTIONS = [
  {
    id: 'today',
    label: 'Today',
    getValue: () => {
      const today = new Date()
      return { start: startOfDay(today), end: endOfDay(today) }
    },
  },
  {
    id: 'last-7-days',
    label: 'Last 7 days',
    getValue: () => {
      const end = endOfDay(new Date())
      const start = new Date(end)
      start.setDate(end.getDate() - 6)
      return { start: startOfDay(start), end }
    },
  },
  {
    id: 'last-30-days',
    label: 'Last 30 days',
    getValue: () => {
      const end = endOfDay(new Date())
      const start = new Date(end)
      start.setDate(end.getDate() - 29)
      return { start: startOfDay(start), end }
    },
  },
  {
    id: 'custom',
    label: 'Custom',
    getValue: null,
  },
] as const

export const DateRangePicker = ({
  value,
  onChange,
  presets = true,
  className,
}: DateRangePickerProps) => {
  const [open, setOpen] = useState(false)
  const [draftStart, setDraftStart] = useState(toDateInput(value.start))
  const [draftEnd, setDraftEnd] = useState(toDateInput(value.end))
  const [activePreset, setActivePreset] = useState<string>('custom')
  const rootRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (
        rootRef.current &&
        event.target instanceof Node &&
        !rootRef.current.contains(event.target)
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

  const isDraftValid = useMemo(() => {
    const draftStartDate = fromDateInput(draftStart)
    const draftEndDate = fromDateInput(draftEnd)
    return draftStartDate.getTime() <= draftEndDate.getTime()
  }, [draftEnd, draftStart])

  const applyDraft = () => {
    const nextStart = startOfDay(fromDateInput(draftStart))
    const nextEnd = endOfDay(fromDateInput(draftEnd))

    if (nextStart.getTime() > nextEnd.getTime()) {
      return
    }

    onChange({
      start: nextStart,
      end: nextEnd,
    })
    setOpen(false)
  }

  return (
    <div className={cn(styles.container, className)} ref={rootRef}>
      <button
        type="button"
        className={styles.trigger}
        onClick={() => {
          setOpen((current) => {
            const next = !current

            if (next) {
              setDraftStart(toDateInput(value.start))
              setDraftEnd(toDateInput(value.end))
              setActivePreset('custom')
            }

            return next
          })
        }}
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <span className={styles.triggerText}>{formatRange(value)}</span>
        <span className={styles.triggerMeta}>
          <CalendarDays size={18} aria-hidden="true" />
          <ChevronDown
            className={cn(styles.chevron, open && styles.chevronOpen)}
            aria-hidden="true"
          />
        </span>
      </button>

      {open ? (
        <div className={styles.panel} role="dialog" aria-label="Choose date range">
          {presets ? (
            <div className={styles.presetColumn}>
              {PRESET_OPTIONS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className={cn(
                    styles.presetButton,
                    activePreset === preset.id && styles.presetActive
                  )}
                  onClick={() => {
                    setActivePreset(preset.id)

                    if (!preset.getValue) {
                      return
                    }

                    onChange(preset.getValue())
                    setOpen(false)
                  }}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          ) : null}

          <div className={styles.customColumn}>
            <label className={styles.fieldLabel}>
              Start date
              <input
                type="date"
                className={styles.dateInput}
                value={draftStart}
                onChange={(event) => {
                  setActivePreset('custom')
                  setDraftStart(event.target.value)
                }}
              />
            </label>
            <label className={styles.fieldLabel}>
              End date
              <input
                type="date"
                className={styles.dateInput}
                value={draftEnd}
                onChange={(event) => {
                  setActivePreset('custom')
                  setDraftEnd(event.target.value)
                }}
              />
            </label>
            <div className={styles.actions}>
              <Button variant="secondary" onClick={() => setOpen(false)} size="sm">
                Cancel
              </Button>
              <Button size="sm" onClick={applyDraft} disabled={!isDraftValid}>
                Apply
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
