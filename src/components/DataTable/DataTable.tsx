import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react'
import type { ReactNode } from 'react'
import { useMemo, useState } from 'react'
import { cn } from '../../utils/classNames'
import styles from './DataTable.module.css'

export interface Column<T> {
  key: string
  header: string
  render?: (row: T) => ReactNode
  sortable?: boolean
  sortValue?: (row: T) => string | number
}

export interface DataTableProps<T extends Record<string, unknown>> {
  columns: Column<T>[]
  data: T[]
  loading?: boolean
  onRowClick?: (row: T) => void
  selectedRowKey?: string | null
  defaultSelectedRowKey?: string | null
  onSelectedRowChange?: (rowKey: string, row: T) => void
  emptyMessage?: string
  rowKey?: (row: T, index: number) => string
  className?: string
}

type SortDirection = 'asc' | 'desc'

interface SortConfig {
  key: string
  direction: SortDirection
}

const compareValues = (
  left: string | number | null | undefined,
  right: string | number | null | undefined
): number => {
  if (left == null && right == null) {
    return 0
  }

  if (left == null) {
    return -1
  }

  if (right == null) {
    return 1
  }

  if (typeof left === 'number' && typeof right === 'number') {
    return left - right
  }

  return String(left).localeCompare(String(right), undefined, {
    numeric: true,
    sensitivity: 'base',
  })
}

export const DataTable = <T extends Record<string, unknown>>({
  columns,
  data,
  loading = false,
  onRowClick,
  selectedRowKey,
  defaultSelectedRowKey = null,
  onSelectedRowChange,
  emptyMessage = 'No records found.',
  rowKey,
  className,
}: DataTableProps<T>) => {
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null)
  const [uncontrolledSelectedRowKey, setUncontrolledSelectedRowKey] = useState<string | null>(
    defaultSelectedRowKey
  )

  const sortedData = useMemo(() => {
    if (!sortConfig) {
      return data
    }

    const column = columns.find((item) => item.key === sortConfig.key)
    if (!column) {
      return data
    }

    const cloned = [...data]
    cloned.sort((left, right) => {
      const leftValue = column.sortValue
        ? column.sortValue(left)
        : (left[column.key as keyof T] as string | number | null | undefined)
      const rightValue = column.sortValue
        ? column.sortValue(right)
        : (right[column.key as keyof T] as string | number | null | undefined)

      const result = compareValues(leftValue, rightValue)
      return sortConfig.direction === 'asc' ? result : -result
    })

    return cloned
  }, [columns, data, sortConfig])

  const resolvedSelectedRowKey = selectedRowKey ?? uncontrolledSelectedRowKey

  const getKey = (row: T, index: number): string => {
    if (rowKey) {
      return rowKey(row, index)
    }

    const fallback = row.id
    if (typeof fallback === 'string' || typeof fallback === 'number') {
      return String(fallback)
    }

    return String(index)
  }

  const rowCount = loading ? 5 : sortedData.length

  return (
    <div className={cn(styles.container, className)}>
      <div className={styles.scrollWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              {columns.map((column) => {
                const isActiveSort = sortConfig?.key === column.key
                const ariaSort = isActiveSort
                  ? sortConfig.direction === 'asc'
                    ? 'ascending'
                    : 'descending'
                  : 'none'

                return (
                  <th key={column.key} scope="col" aria-sort={ariaSort}>
                    {column.sortable ? (
                      <button
                        type="button"
                        className={styles.sortButton}
                        onClick={() => {
                          setSortConfig((current) => {
                            if (!current || current.key !== column.key) {
                              return { key: column.key, direction: 'asc' }
                            }

                            return {
                              key: column.key,
                              direction: current.direction === 'asc' ? 'desc' : 'asc',
                            }
                          })
                        }}
                      >
                        <span>{column.header}</span>
                        {isActiveSort ? (
                          sortConfig.direction === 'asc' ? (
                            <ArrowUp size={14} aria-hidden="true" />
                          ) : (
                            <ArrowDown size={14} aria-hidden="true" />
                          )
                        ) : (
                          <ArrowUpDown size={14} aria-hidden="true" />
                        )}
                      </button>
                    ) : (
                      <span>{column.header}</span>
                    )}
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {rowCount === 0 ? (
              <tr>
                <td className={styles.emptyCell} colSpan={columns.length}>
                  {emptyMessage}
                </td>
              </tr>
            ) : null}

            {Array.from({ length: rowCount }).map((_, index) => {
              if (loading) {
                return (
                  <tr key={`skeleton-${index}`}>
                    {columns.map((column) => (
                      <td key={`${column.key}-${index}`}>
                        <span className={styles.skeleton} />
                      </td>
                    ))}
                  </tr>
                )
              }

              const row = sortedData[index]
              const key = getKey(row, index)
              const isSelected = resolvedSelectedRowKey === key

              return (
                <tr
                  key={key}
                  className={cn(
                    onRowClick && styles.clickableRow,
                    isSelected && styles.selectedRow
                  )}
                  onClick={() => {
                    if (selectedRowKey === undefined) {
                      setUncontrolledSelectedRowKey(key)
                    }
                    onSelectedRowChange?.(key, row)
                    onRowClick?.(row)
                  }}
                >
                  {columns.map((column) => (
                    <td key={column.key}>
                      {column.render
                        ? column.render(row)
                        : String(row[column.key as keyof T] ?? '-')}
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
