import { Check, ChevronRight, Eye, TriangleAlert, UserCircle2, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Button } from '../../components/Button/Button'
import { CardContainer } from '../../components/CardContainer/CardContainer'
import { DataTable, type Column } from '../../components/DataTable/DataTable'
import { DateRangePicker, type DateRange } from '../../components/DateRangePicker/DateRangePicker'
import { FilterDropdown } from '../../components/FilterDropdown/FilterDropdown'
import { Modal } from '../../components/Modal/Modal'
import { SearchBar } from '../../components/SearchBar/SearchBar'
import { StatusBadge } from '../../components/StatusBadge/StatusBadge'
import {
  findInspectionByIdentifier,
  mockInspectionDetails,
  type InspectionDetailRecord,
} from '../../data/mockInspectionDetails'
import type { DefectSeverity, QualityStatus } from '../../types'
import { cn } from '../../utils/classNames'
import { formatNumber, formatPercentage } from '../../utils/formatters'
import styles from './InspectionDetails.module.css'

const LOADING_DELAY_MS = 650
const PAGE_SIZE = 20

const STATUS_LABELS: Record<QualityStatus, string> = {
  pass: 'Pass',
  fail: 'Fail',
  warning: 'Warning',
  pending: 'Pending',
}

const STATUS_SORT_ORDER: Record<QualityStatus, number> = {
  fail: 0,
  warning: 1,
  pending: 2,
  pass: 3,
}

const SEVERITY_STATUS_MAP: Record<DefectSeverity, QualityStatus> = {
  critical: 'fail',
  major: 'warning',
  minor: 'pending',
}

const getInitialDateRange = (records: InspectionDetailRecord[]): DateRange => {
  const latestTimestamp = records.reduce((max, record) => {
    return Math.max(max, new Date(record.inspectionDate).getTime())
  }, 0)

  const end = new Date(latestTimestamp)
  end.setHours(23, 59, 59, 999)

  const start = new Date(end)
  start.setDate(end.getDate() - 29)
  start.setHours(0, 0, 0, 0)

  return { start, end }
}

const formatTableTimestamp = (value: string): string => {
  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return 'Invalid date'
  }

  const datePart = date.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
  })
  const timePart = date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    hour12: false,
    minute: '2-digit',
  })

  return `${datePart}, ${timePart}`
}

const formatInspectionMoment = (value: string): string => {
  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return 'Invalid date'
  }

  const datePart = date.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
  const timePart = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    hour12: true,
    minute: '2-digit',
  })

  return `${datePart} • ${timePart}`
}

const toSearchString = (record: InspectionDetailRecord): string => {
  return [
    record.inspectionCode,
    record.productId,
    record.productName,
    record.inspectorCode,
    record.defectTypeLabel,
  ]
    .join(' ')
    .toLowerCase()
}

const capitalize = (value: string): string => {
  if (!value.length) {
    return value
  }

  return value[0].toUpperCase() + value.slice(1)
}

const InspectionDetailsSkeleton = () => {
  return (
    <main className={styles.page} aria-busy="true">
      <header className={styles.appHeader}>
        <div className={styles.brandRow}>
          <span className={styles.brandMark} aria-hidden="true" />
          <span>QC Dashboard</span>
        </div>
      </header>

      <div className={styles.mainContent}>
        <div className={cn(styles.skeletonBlock, styles.pageHeaderSkeleton)} />
        <div className={styles.filtersSkeletonRow}>
          <div className={cn(styles.skeletonBlock, styles.searchSkeleton)} />
          <div className={cn(styles.skeletonBlock, styles.filterSkeleton)} />
          <div className={cn(styles.skeletonBlock, styles.filterSkeleton)} />
          <div className={cn(styles.skeletonBlock, styles.filterSkeleton)} />
        </div>
        <div className={styles.splitSkeleton}>
          <div className={cn(styles.skeletonBlock, styles.tableSkeleton)} />
          <div className={styles.rightSkeletonColumn}>
            <div className={cn(styles.skeletonBlock, styles.cardSkeleton)} />
            <div className={cn(styles.skeletonBlock, styles.cardSkeleton)} />
            <div className={cn(styles.skeletonBlock, styles.cardSkeletonLarge)} />
          </div>
        </div>
      </div>
    </main>
  )
}

export interface InspectionDetailsProps {
  forceView?: 'auto' | 'loading' | 'empty' | 'error'
}

export const InspectionDetails = ({ forceView = 'auto' }: InspectionDetailsProps) => {
  const navigate = useNavigate()
  const { inspectionId } = useParams<{ inspectionId: string }>()

  const initialInspection = useMemo(() => {
    if (!inspectionId) {
      return null
    }

    return findInspectionByIdentifier(mockInspectionDetails.records, inspectionId)
  }, [inspectionId])

  const [hasAutoLoaded, setHasAutoLoaded] = useState(forceView !== 'auto')
  const [searchQuery, setSearchQuery] = useState('')
  const [dateRange, setDateRange] = useState<DateRange>(() => getInitialDateRange(mockInspectionDetails.records))
  const [selectedResults, setSelectedResults] = useState<string[]>(
    initialInspection ? [initialInspection.status] : ['fail']
  )
  const [selectedDefectTypes, setSelectedDefectTypes] = useState<string[]>([
    'Surface Defects',
    'Functional Defects',
  ])
  const [selectedInspectors, setSelectedInspectors] = useState<string[]>([])
  const [selectedInspectionId, setSelectedInspectionId] = useState<string | null>(
    initialInspection?.id ?? mockInspectionDetails.records[0]?.id ?? null
  )
  const [currentPage, setCurrentPage] = useState(1)
  const [isImageModalOpen, setIsImageModalOpen] = useState(false)

  useEffect(() => {
    if (forceView !== 'auto') {
      return
    }

    const timer = window.setTimeout(() => {
      setHasAutoLoaded(true)
    }, LOADING_DELAY_MS)

    return () => {
      window.clearTimeout(timer)
    }
  }, [forceView])

  const filteredRecords = useMemo(() => {
    if (forceView === 'empty') {
      return []
    }

    const normalizedSearch = searchQuery.trim().toLowerCase()

    return mockInspectionDetails.records
      .filter((record) => {
        const inspectionTime = new Date(record.inspectionDate).getTime()

        const matchesSearch = !normalizedSearch || toSearchString(record).includes(normalizedSearch)
        const matchesDateRange =
          inspectionTime >= dateRange.start.getTime() && inspectionTime <= dateRange.end.getTime()
        const matchesResult = !selectedResults.length || selectedResults.includes(record.status)
        const matchesDefectType =
          !selectedDefectTypes.length ||
          record.defectTypes.some((defectType) => selectedDefectTypes.includes(defectType))
        const matchesInspector =
          !selectedInspectors.length || selectedInspectors.includes(record.inspectorCode)

        return (
          matchesSearch &&
          matchesDateRange &&
          matchesResult &&
          matchesDefectType &&
          matchesInspector
        )
      })
      .toSorted((left, right) => {
        return new Date(right.inspectionDate).getTime() - new Date(left.inspectionDate).getTime()
      })
  }, [dateRange.end, dateRange.start, forceView, searchQuery, selectedDefectTypes, selectedInspectors, selectedResults])

  const pageCount = Math.max(1, Math.ceil(filteredRecords.length / PAGE_SIZE))
  const activePage = Math.min(currentPage, pageCount)

  const pagedRecords = useMemo(() => {
    const start = (activePage - 1) * PAGE_SIZE
    return filteredRecords.slice(start, start + PAGE_SIZE)
  }, [activePage, filteredRecords])

  const selectedInspection = useMemo(() => {
    if (!filteredRecords.length) {
      return null
    }

    return (
      filteredRecords.find((record) => record.id === selectedInspectionId) ??
      filteredRecords[0] ??
      null
    )
  }, [filteredRecords, selectedInspectionId])

  const isErrorView = forceView === 'error' || (Boolean(inspectionId) && !initialInspection)

  const tableColumns = useMemo<Column<InspectionDetailRecord>[]>(() => {
    return [
      {
        key: 'inspectionCode',
        header: 'Inspection ID',
        sortable: true,
        sortValue: (row) => row.inspectionCode,
        render: (row) => (
          <button
            type="button"
            className={cn(
              styles.inspectionCodeButton,
              row.id === selectedInspection?.id && styles.inspectionCodeActive
            )}
            onClick={(event) => {
              event.stopPropagation()
              setSelectedInspectionId(row.id)
            }}
          >
            {row.inspectionCode}
          </button>
        ),
      },
      {
        key: 'productId',
        header: 'Product ID',
        sortable: true,
        sortValue: (row) => row.productId,
        render: (row) => <span className={styles.productIdCell}>{row.productId}</span>,
      },
      {
        key: 'inspectionDate',
        header: 'Timestamp',
        sortable: true,
        sortValue: (row) => new Date(row.inspectionDate).getTime(),
        render: (row) => formatTableTimestamp(row.inspectionDate),
      },
      {
        key: 'inspectorCode',
        header: 'Inspector',
        sortable: true,
        sortValue: (row) => row.inspectorCode,
      },
      {
        key: 'status',
        header: 'Result',
        sortable: true,
        sortValue: (row) => STATUS_SORT_ORDER[row.status],
        render: (row) => <StatusBadge status={row.status} size="sm" showIcon={false} />,
      },
      {
        key: 'defectTypeLabel',
        header: 'Defect Type',
        sortable: true,
        sortValue: (row) => row.defectTypeLabel,
        render: (row) => (
          <span
            className={cn(
              styles.defectTypeCell,
              row.defectTypeLabel === '-' ? styles.defectTypeEmpty : styles.defectTypePresent
            )}
          >
            {row.defectTypeLabel}
          </span>
        ),
      },
      {
        key: 'action',
        header: 'Action',
        render: (row) => (
          <button
            type="button"
            className={styles.eyeButton}
            onClick={(event) => {
              event.stopPropagation()
              setSelectedInspectionId(row.id)
            }}
            aria-label={`View details for ${row.inspectionCode}`}
          >
            <Eye size={16} aria-hidden="true" />
          </button>
        ),
      },
    ]
  }, [selectedInspection?.id])

  const showLoadingView = forceView === 'loading' || (forceView === 'auto' && !hasAutoLoaded)

  if (showLoadingView) {
    return <InspectionDetailsSkeleton />
  }

  if (isErrorView) {
    return (
      <main className={styles.page}>
        <section className={styles.errorState} role="alert">
          <TriangleAlert aria-hidden="true" />
          <h2>Inspection details could not be loaded.</h2>
          <p>Try opening this inspection from the dashboard list or return to the overview page.</p>
          <Button onClick={() => navigate('/')}>Back to Dashboard</Button>
        </section>
      </main>
    )
  }

  const selectedCount = selectedInspection ? 1 : 0
  const pageStart = filteredRecords.length ? (activePage - 1) * PAGE_SIZE + 1 : 0
  const pageEnd = filteredRecords.length ? Math.min(activePage * PAGE_SIZE, filteredRecords.length) : 0

  const resetFilters = () => {
    setSearchQuery('')
    setDateRange(getInitialDateRange(mockInspectionDetails.records))
    setSelectedResults([])
    setSelectedDefectTypes([])
    setSelectedInspectors([])
    setCurrentPage(1)
  }

  const currentImageUrl = selectedInspection?.actionTaken.imageUrl

  return (
    <main className={styles.page}>
      <header className={styles.appHeader}>
        <div className={styles.brandRow}>
          <span className={styles.brandMark} aria-hidden="true" />
          <span>QC Dashboard</span>
        </div>

        <Button variant="secondary" size="sm" icon={<UserCircle2 size={16} />}>
          QA Manager
        </Button>
      </header>

      <div className={styles.mainContent}>
        <section className={styles.pageHeaderCard}>
          <div className={styles.breadcrumbRow}>
            <button type="button" className={styles.breadcrumbAction} onClick={() => navigate('/')}>
              Inspections
            </button>
            <ChevronRight size={12} aria-hidden="true" />
            <span className={styles.breadcrumbCurrent}>Inspection Details</span>
          </div>

          <div className={styles.titleRow}>
            <div className={styles.headerText}>
              <h1>Inspection Details</h1>
              <p>Select, sort, and review inspection outcomes</p>
            </div>

            <div className={styles.headerActions}>
              <Button variant="outline">Export CSV</Button>
              <Button>New Inspection</Button>
            </div>
          </div>
        </section>

        <section className={styles.filtersRow} aria-label="Inspection filters">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            className={styles.searchControl}
            placeholder="Search inspections, lines, operators..."
          />
          <DateRangePicker value={dateRange} onChange={setDateRange} className={styles.dateControl} presets={false} />
          <FilterDropdown
            label="Result"
            options={mockInspectionDetails.resultOptions}
            selected={selectedResults}
            onChange={setSelectedResults}
            multi={false}
            className={styles.resultControl}
          />
          <FilterDropdown
            label="Defect Type"
            options={mockInspectionDetails.defectTypeOptions}
            selected={selectedDefectTypes}
            onChange={setSelectedDefectTypes}
            multi
            className={styles.defectControl}
          />
          <FilterDropdown
            label="Inspector"
            options={mockInspectionDetails.inspectorOptions}
            selected={selectedInspectors}
            onChange={setSelectedInspectors}
            multi={false}
            className={styles.inspectorControl}
          />
          <Button variant="outline" onClick={resetFilters} className={styles.clearFiltersButton}>
            Clear Filters
          </Button>
        </section>

        <section className={styles.contentSplit} aria-label="Inspection records and details">
          <div className={styles.leftColumn}>
            <div className={styles.bulkActionsRow}>
              <p>{selectedCount} selected</p>
              <div className={styles.bulkButtons}>
                <Button variant="outline">Export CSV</Button>
                <Button variant="secondary">Update Status</Button>
              </div>
            </div>

            <DataTable
              className={styles.inspectionTable}
              columns={tableColumns}
              data={pagedRecords}
              selectedRowKey={selectedInspection?.id ?? null}
              onRowClick={(row) => setSelectedInspectionId(row.id)}
              emptyMessage={
                forceView === 'empty'
                  ? 'No inspections are available for this view.'
                  : 'No inspections match the selected filters.'
              }
              rowKey={(row) => row.id}
            />

            <div className={styles.paginationRow}>
              <span>
                Rows per page: {PAGE_SIZE} • {pageStart}-{pageEnd} of {filteredRecords.length}
              </span>
              <div className={styles.paginationButtons}>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                  disabled={activePage <= 1}
                >
                  Prev
                </Button>
                <span>
                  {activePage} / {pageCount}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((page) => Math.min(pageCount, page + 1))}
                  disabled={activePage >= pageCount}
                >
                  Next
                </Button>
              </div>
            </div>
          </div>

          <aside className={styles.rightColumn}>
            {selectedInspection ? (
              <>
                <CardContainer className={styles.detailCard} title="Product Information">
                  <div className={styles.productInfoBlock}>
                    <h2 className={styles.productCode}>{selectedInspection.productId}</h2>
                    <p className={styles.productName}>{selectedInspection.productName}</p>
                    <p className={styles.metaText}>Batch: {selectedInspection.batchId}</p>
                    <p className={styles.metaText}>
                      Inspected: {formatInspectionMoment(selectedInspection.inspectionDate)}
                    </p>
                    <div className={styles.scoreRow}>
                      <StatusBadge status={selectedInspection.status} size="sm" showIcon={false} />
                      <span>Quality Score: {selectedInspection.score} / 100</span>
                    </div>
                    <div className={styles.inspectorRow}>
                      <span className={styles.inspectorInitial} aria-hidden="true">
                        I
                      </span>
                      <span>Inspector {selectedInspection.inspectorCode}</span>
                    </div>
                  </div>
                </CardContainer>

                <CardContainer className={styles.detailCard} title="Checklist & Defect Details">
                  <div className={styles.checklistBlock}>
                    {selectedInspection.checklist.map((checkItem) => (
                      <div key={checkItem.id} className={styles.checklistItemRow}>
                        <span className={styles.checklistLabel}>
                          {checkItem.status === 'pass' ? (
                            <Check size={16} aria-hidden="true" className={styles.checkIcon} />
                          ) : (
                            <X size={16} aria-hidden="true" className={styles.failIcon} />
                          )}
                          {checkItem.label}
                        </span>
                        <StatusBadge
                          status={checkItem.status}
                          label={capitalize(checkItem.status)}
                          size="sm"
                          showIcon={false}
                        />
                      </div>
                    ))}

                    <h3 className={styles.defectTitle}>Defect Details</h3>

                    <div className={styles.defectBadgesRow}>
                      <StatusBadge
                        status={SEVERITY_STATUS_MAP[selectedInspection.defectDetail.severity]}
                        label={capitalize(selectedInspection.defectDetail.severity)}
                        size="sm"
                        showIcon={false}
                      />
                      <StatusBadge
                        status="pending"
                        label={selectedInspection.defectDetail.category}
                        size="sm"
                        showIcon={false}
                      />
                    </div>

                    <p className={styles.detailDescription}>{selectedInspection.defectDetail.locationSummary}</p>
                  </div>
                </CardContainer>

                <CardContainer className={styles.detailCard} title="Action Taken">
                  <div className={styles.actionBlock}>
                    <div className={styles.actionStatusRow}>
                      <StatusBadge
                        status={selectedInspection.actionTaken.status}
                        label={STATUS_LABELS[selectedInspection.actionTaken.status]}
                        size="sm"
                        showIcon={false}
                      />
                      <span>{selectedInspection.actionTaken.label}</span>
                    </div>
                    <p className={styles.detailDescription}>{selectedInspection.actionTaken.notes}</p>
                    <p className={styles.metaText}>Updated: {formatInspectionMoment(selectedInspection.actionTaken.updatedAt)}</p>

                    <button
                      type="button"
                      className={styles.imagePreview}
                      onClick={() => setIsImageModalOpen(true)}
                      aria-label={`Open product image for ${selectedInspection.inspectionCode}`}
                    >
                      <img src={selectedInspection.actionTaken.imageUrl} alt={selectedInspection.productName} />
                    </button>
                  </div>
                </CardContainer>

                <CardContainer className={styles.detailCard} title="Quick Stats">
                  <ul className={styles.statsList}>
                    <li>Today's inspections: {formatNumber(selectedInspection.quickStats.inspectionsToday)}</li>
                    <li>
                      Failure rate (product): {formatPercentage(selectedInspection.quickStats.failureRate)}
                    </li>
                    <li>Avg time per inspection: {selectedInspection.quickStats.averageDuration}</li>
                  </ul>
                </CardContainer>
              </>
            ) : (
              <CardContainer className={styles.detailCard} title="Inspection Details">
                <p className={styles.noSelection}>Select an inspection row to view detail cards.</p>
              </CardContainer>
            )}
          </aside>
        </section>
      </div>

      {selectedInspection && currentImageUrl ? (
        <Modal
          isOpen={isImageModalOpen}
          onClose={() => setIsImageModalOpen(false)}
          title={`${selectedInspection.inspectionCode} Image`}
          size="lg"
        >
          <figure className={styles.modalImageFigure}>
            <img src={currentImageUrl} alt={`${selectedInspection.productName} inspection reference`} />
            <figcaption>
              {selectedInspection.productName} • {selectedInspection.productId} •{' '}
              {formatInspectionMoment(selectedInspection.inspectionDate)}
            </figcaption>
          </figure>
        </Modal>
      ) : null}
    </main>
  )
}
