import { Check, ChevronLeft, ChevronRight, CircleUserRound, Eye, X } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../../components/Button/Button'
import { CardContainer } from '../../components/CardContainer/CardContainer'
import type { Column } from '../../components/DataTable/DataTable'
import { DataTable } from '../../components/DataTable/DataTable'
import { FilterDropdown } from '../../components/FilterDropdown/FilterDropdown'
import { IconButton } from '../../components/IconButton/IconButton'
import { SearchBar } from '../../components/SearchBar/SearchBar'
import { StatusBadge } from '../../components/StatusBadge/StatusBadge'
import {
  findDetailById,
  inspectionFilterOptions,
  mockInspectionRows,
  type InspectionRow,
} from '../../data/mockInspectionDetails'
import type { DefectSeverity, InspectionDetail, QualityStatus } from '../../types'
import { cn } from '../../utils/classNames'
import styles from './InspectionDetails.module.css'

export interface InspectionDetailsProps {
  forceView?: 'auto' | 'loading' | 'empty'
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatTimestamp(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) +
    ', ' +
    d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })
}

function formatAvgTime(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}m ${String(s).padStart(2, '0')}s`
}

const SEVERITY_STYLES: Record<DefectSeverity, QualityStatus> = {
  critical: 'fail',
  major: 'warning',
  minor: 'pending',
}

const ROWS_PER_PAGE = 20

// ─── Detail Panel ─────────────────────────────────────────────────────────────

function DetailPanel({ detail }: { detail: InspectionDetail }) {
  return (
    <aside className={styles.detailPanel} aria-label="Inspection detail">
      {/* Product Information */}
      <CardContainer title="Product Information">
        <div className={styles.productInfo}>
          <span className={styles.productId}>{detail.productId}</span>
          <span className={styles.productName}>{detail.productName}</span>
          <span className={styles.productMeta}>Batch: {detail.batch}</span>
          <span className={styles.productMeta}>
            Inspected: {new Date(detail.inspectionDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} &bull; {detail.inspectionTime}
          </span>
          <div className={styles.statusRow}>
            <StatusBadge status={detail.status} size="sm" showIcon={false} />
            <span className={styles.qualityScore}>Quality Score: {detail.score} / 100</span>
          </div>
          <div className={styles.inspectorRow}>
            <span className={styles.inspectorAvatar}>
              {detail.inspector.charAt(detail.inspector.length - 2)}
            </span>
            <span className={styles.inspectorLabel}>Inspector {detail.inspector}</span>
          </div>
        </div>
      </CardContainer>

      {/* Checklist & Defect Details */}
      <CardContainer title="Checklist & Defect Details">
        <div className={styles.checklistContent}>
          {detail.checklist.map((item) => (
            <div key={item.label} className={styles.checklistRow}>
              <span className={styles.checklistItem}>
                {item.passed ? (
                  <Check size={16} className={styles.checkPass} aria-hidden="true" />
                ) : (
                  <X size={16} className={styles.checkFail} aria-hidden="true" />
                )}
                <span>{item.label}</span>
              </span>
              <StatusBadge
                status={item.passed ? 'pass' : 'fail'}
                label={item.passed ? 'Pass' : 'Fail'}
                size="sm"
                showIcon={false}
              />
            </div>
          ))}

          {detail.defectDetails.length > 0 ? (
            <>
              <span className={styles.defectHeading}>Defect Details</span>
              <div className={styles.defectTags}>
                {detail.defectDetails.map((d, i) => (
                  <StatusBadge
                    key={i}
                    status={SEVERITY_STYLES[d.severity]}
                    label={d.severity.charAt(0).toUpperCase() + d.severity.slice(1)}
                    size="sm"
                    showIcon={false}
                  />
                ))}
                {detail.defectDetails.map((d, i) => (
                  <StatusBadge key={`cat-${i}`} status="pending" label={d.category} size="sm" showIcon={false} />
                ))}
              </div>
              {detail.defectDetails.map((d, i) => (
                <p key={i} className={styles.defectNotes}>
                  Location: {d.location}. Inspector notes: {d.notes}
                </p>
              ))}
            </>
          ) : null}
        </div>
      </CardContainer>

      {/* Action Taken */}
      <CardContainer title="Action Taken">
        <div className={styles.actionContent}>
          <div className={styles.actionStatusRow}>
            <StatusBadge status="warning" label={detail.action.resolutionStatus} size="sm" showIcon={false} />
            <span className={styles.actionStatusLabel}>Resolution status</span>
          </div>
          <p className={styles.actionNotes}>Action notes: {detail.action.notes}</p>
          <span className={styles.actionTimestamp}>
            Updated: {new Date(detail.action.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} &bull;{' '}
            {new Date(detail.action.updatedAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true })}
          </span>
          <div className={styles.imagePlaceholder}>
            <span>Product Image Placeholder</span>
          </div>
        </div>
      </CardContainer>

      {/* Quick Stats */}
      <CardContainer title="Quick Stats">
        <div className={styles.quickStats}>
          <span>Today&apos;s inspections: {detail.quickStats.todayInspections}</span>
          <span>Failure rate (product): {detail.quickStats.failureRate}%</span>
          <span>Avg time per inspection: {formatAvgTime(detail.quickStats.avgTimeSeconds)}</span>
        </div>
      </CardContainer>
    </aside>
  )
}

// ─── Skeleton ─────────────────────────────────────────────────────────────────

function InspectionDetailsSkeleton() {
  return (
    <main className={styles.page} aria-busy="true">
      <header className={styles.appHeader}>
        <div className={styles.brandRow}>
          <span className={styles.brandMark} aria-hidden="true" />
          <span>QC Dashboard</span>
        </div>
      </header>
      <div className={styles.mainContent}>
        <div className={cn(styles.skeletonBlock, styles.skeletonPageHeader)} />
        <div className={cn(styles.skeletonBlock, styles.skeletonFilters)} />
        <div className={styles.tableDetailLayout}>
          <div className={cn(styles.skeletonBlock, styles.skeletonTable)} />
          <div className={cn(styles.skeletonBlock, styles.skeletonDetail)} />
        </div>
      </div>
    </main>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────

export const InspectionDetails = ({ forceView = 'auto' }: InspectionDetailsProps) => {
  const navigate = useNavigate()

  // ── Filters ──
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedResults, setSelectedResults] = useState<string[]>([])
  const [selectedDefectTypes, setSelectedDefectTypes] = useState<string[]>([])
  const [selectedInspectors, setSelectedInspectors] = useState<string[]>([])

  // ── Table state ──
  const [selectedRowId, setSelectedRowId] = useState<string | null>(mockInspectionRows[0]?.id ?? null)
  const [currentPage, setCurrentPage] = useState(1)
  const [isLoading, setIsLoading] = useState(forceView === 'auto')

  useEffect(() => {
    if (forceView !== 'auto') return
    const timer = window.setTimeout(() => setIsLoading(false), 600)
    return () => window.clearTimeout(timer)
  }, [forceView])

  // ── Filtered data ──
  const filteredRows = useMemo(() => {
    if (forceView === 'empty') return []

    return mockInspectionRows.filter((row) => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase()
        const matches =
          row.id.toLowerCase().includes(q) ||
          row.productId.toLowerCase().includes(q) ||
          row.productName.toLowerCase().includes(q)
        if (!matches) return false
      }
      if (selectedResults.length && !selectedResults.includes(row.status)) return false
      if (selectedDefectTypes.length && !selectedDefectTypes.some((dt) => row.defectType.includes(dt))) return false
      if (selectedInspectors.length && !selectedInspectors.includes(row.inspector)) return false
      return true
    })
  }, [forceView, searchQuery, selectedResults, selectedDefectTypes, selectedInspectors])

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / ROWS_PER_PAGE))
  const pagedRows = filteredRows.slice((currentPage - 1) * ROWS_PER_PAGE, currentPage * ROWS_PER_PAGE)

  // ── Selected detail ──
  const selectedDetail: InspectionDetail | null = useMemo(() => {
    if (!selectedRowId) return null
    return findDetailById(selectedRowId) ?? null
  }, [selectedRowId])

  const handleRowClick = useCallback((row: InspectionRow) => {
    setSelectedRowId(row.id)
  }, [])

  const handleClearFilters = useCallback(() => {
    setSearchQuery('')
    setSelectedResults([])
    setSelectedDefectTypes([])
    setSelectedInspectors([])
    setCurrentPage(1)
  }, [])

  const hasFilters =
    searchQuery.length > 0 || selectedResults.length > 0 || selectedDefectTypes.length > 0 || selectedInspectors.length > 0

  // ── Table columns (match Pencil exactly) ──
  const columns: Column<InspectionRow>[] = useMemo(
    () => [
      {
        key: 'id',
        header: 'INSPECTION ID',
        sortable: true,
        render: (row) => (
          <span className={cn(styles.monoText, selectedRowId === row.id && styles.activeLink)}>
            {row.id}
          </span>
        ),
      },
      {
        key: 'productId',
        header: 'PRODUCT ID',
        render: (row) => <span className={styles.monoText}>{row.productId}</span>,
      },
      {
        key: 'inspectionDate',
        header: 'TIMESTAMP',
        sortable: true,
        sortValue: (row) => new Date(row.inspectionDate).getTime(),
        render: (row) => formatTimestamp(row.inspectionDate),
      },
      {
        key: 'inspector',
        header: 'INSPECTOR',
      },
      {
        key: 'status',
        header: 'RESULT',
        render: (row) => <StatusBadge status={row.status} size="sm" showIcon={false} />,
      },
      {
        key: 'defectType',
        header: 'DEFECT TYPE',
        render: (row) =>
          row.defectType === '-' ? (
            <span className={styles.dimText}>-</span>
          ) : (
            <span className={styles.defectTypeText}>{row.defectType}</span>
          ),
      },
      {
        key: 'action',
        header: 'ACTION',
        render: (row) => (
          <IconButton
            icon={<Eye size={16} />}
            ariaLabel={`View ${row.id}`}
            size="sm"
            onClick={() => navigate(`/inspections/${row.id}`)}
          />
        ),
      },
    ],
    [navigate, selectedRowId]
  )

  // ── Loading state ──
  if (forceView === 'loading' || isLoading) {
    return <InspectionDetailsSkeleton />
  }

  return (
    <main className={styles.page}>
      {/* App Header */}
      <header className={styles.appHeader}>
        <div className={styles.brandRow}>
          <span className={styles.brandMark} aria-hidden="true" />
          <span>QC Dashboard</span>
        </div>
        <Button variant="secondary" size="sm" icon={<CircleUserRound />}>
          QA Manager
        </Button>
      </header>

      <div className={styles.mainContent}>
        {/* Page Header */}
        <section className={styles.pageHeader}>
          <div className={styles.breadcrumbRow}>
            <Link to="/" className={styles.breadcrumbLink}>Dashboard</Link>
            <ChevronRight size={12} className={styles.breadcrumbSep} aria-hidden="true" />
            <span className={styles.breadcrumbCurrent}>Inspections</span>
          </div>
          <div className={styles.titleRow}>
            <div className={styles.headerText}>
              <h1>Inspection Details</h1>
              <p>Search, sort, and review inspection outcomes</p>
            </div>
            <div className={styles.headerActions}>
              <Button variant="secondary">Export CSV</Button>
              <Button>New Inspection</Button>
            </div>
          </div>
        </section>

        {/* Search & Filters */}
        <div className={styles.filtersRow}>
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by ID or product..."
            className={styles.searchControl}
          />
          <FilterDropdown
            label="Result"
            options={inspectionFilterOptions.results}
            selected={selectedResults}
            onChange={setSelectedResults}
            multi={false}
          />
          <FilterDropdown
            label="Defect Type"
            options={inspectionFilterOptions.defectTypes}
            selected={selectedDefectTypes}
            onChange={setSelectedDefectTypes}
            multi
          />
          <FilterDropdown
            label="Inspector"
            options={inspectionFilterOptions.inspectors}
            selected={selectedInspectors}
            onChange={setSelectedInspectors}
            multi={false}
          />
          {hasFilters ? (
            <Button variant="ghost" size="sm" onClick={handleClearFilters}>
              Clear Filters
            </Button>
          ) : null}
        </div>

        {/* Table + Detail */}
        <div className={styles.tableDetailLayout}>
          {/* Left — Table */}
          <div className={styles.tableSection}>
            {/* Bulk actions placeholder */}
            <div className={styles.bulkBar}>
              <span className={styles.bulkText}>
                {filteredRows.length} {filteredRows.length === 1 ? 'result' : 'results'}
              </span>
              <div className={styles.bulkActions}>
                <Button variant="secondary" size="sm">Export CSV</Button>
                <Button variant="secondary" size="sm">Update Status</Button>
              </div>
            </div>

            <DataTable<InspectionRow>
              columns={columns}
              data={pagedRows}
              onRowClick={handleRowClick}
              emptyMessage="No inspections match the current filters."
              rowKey={(row) => row.id}
            />

            {/* Pagination */}
            <div className={styles.pagination}>
              <span className={styles.paginationText}>
                Rows per page: {ROWS_PER_PAGE} &bull; {(currentPage - 1) * ROWS_PER_PAGE + 1}-
                {Math.min(currentPage * ROWS_PER_PAGE, filteredRows.length)} of {filteredRows.length}
              </span>
              <div className={styles.paginationControls}>
                <IconButton
                  icon={<ChevronLeft size={16} />}
                  ariaLabel="Previous page"
                  size="sm"
                  disabled={currentPage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                />
                <IconButton
                  icon={<ChevronRight size={16} />}
                  ariaLabel="Next page"
                  size="sm"
                  disabled={currentPage >= totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                />
              </div>
            </div>
          </div>

          {/* Right — Detail Panel */}
          {selectedDetail ? (
            <DetailPanel detail={selectedDetail} />
          ) : (
            <aside className={styles.detailPanel} aria-label="Inspection detail">
              <div className={styles.detailEmpty}>
                <p>Select an inspection from the table to view details.</p>
              </div>
            </aside>
          )}
        </div>
      </div>
    </main>
  )
}
