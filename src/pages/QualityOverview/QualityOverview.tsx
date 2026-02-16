import { ChevronRight, CircleUserRound, Dot, TriangleAlert } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { AlertCard } from '../../components/AlertCard/AlertCard'
import { Button } from '../../components/Button/Button'
import { CardContainer } from '../../components/CardContainer/CardContainer'
import { DateRangePicker } from '../../components/DateRangePicker/DateRangePicker'
import type { DateRange } from '../../components/DateRangePicker/DateRangePicker'
import { FilterDropdown } from '../../components/FilterDropdown/FilterDropdown'
import { MetricCard } from '../../components/MetricCard/MetricCard'
import {
  buildDefectDistribution,
  buildMetricData,
  buildTrendData,
  dashboardFilterOptions,
  mockCriticalAlerts,
  mockInspections,
  mockMetrics,
  type DefectCategoryPoint,
  type TrendPoint,
} from '../../data/mockDashboardData'
import type { DashboardInspection } from '../../data/mockDashboardData'
import type { QualityStatus } from '../../types'
import { cn } from '../../utils/classNames'
import { formatDate, formatNumber } from '../../utils/formatters'
import styles from './QualityOverview.module.css'

export interface QualityOverviewProps {
  forceView?: 'auto' | 'loading' | 'empty' | 'error'
}

interface LineCardData {
  line: string
  passRate: number
  unitsInspected: number
  status: QualityStatus
  statusLabel: string
}

const DAY_IN_MS = 1000 * 60 * 60 * 24

const TREND_SERIES: Array<{ key: keyof Omit<TrendPoint, 'date'>; label: string; className: string }> = [
  { key: 'pass', label: 'Pass', className: 'passTrendLine' },
  { key: 'warning', label: 'Warning', className: 'warningTrendLine' },
  { key: 'fail', label: 'Fail', className: 'failTrendLine' },
]

const DEFECT_CLASS_BY_LABEL: Record<DefectCategoryPoint['label'], string> = {
  'Surface Defects': 'surfaceDefect',
  'Dimensional Issues': 'dimensionalDefect',
  'Functional Defects': 'functionalDefect',
  'Cosmetic Defects': 'cosmeticDefect',
  Contamination: 'contaminationDefect',
}

const SHIFT_OPTIONS = [
  { label: 'All Shifts', value: 'all-shifts' },
  { label: 'Morning', value: 'morning' },
  { label: 'Evening', value: 'evening' },
]

const getInitialDateRange = (): DateRange => {
  const latestTimestamp = mockInspections.reduce((max, inspection) => {
    return Math.max(max, new Date(inspection.inspectionDate).getTime())
  }, 0)

  const end = new Date(latestTimestamp)
  end.setHours(23, 59, 59, 999)

  const start = new Date(end)
  start.setDate(end.getDate() - 29)
  start.setHours(0, 0, 0, 0)

  return { start, end }
}

const matchesDateRange = (inspection: DashboardInspection, range: DateRange): boolean => {
  const inspectionTimestamp = new Date(inspection.inspectionDate).getTime()

  return inspectionTimestamp >= range.start.getTime() && inspectionTimestamp <= range.end.getTime()
}

const buildPreviousPeriodRange = (range: DateRange): DateRange => {
  const periodLength = range.end.getTime() - range.start.getTime() + DAY_IN_MS

  const end = new Date(range.start.getTime() - 1)
  const start = new Date(end.getTime() - periodLength + 1)

  return { start, end }
}

const buildPath = (points: Array<{ x: number; y: number }>): string => {
  if (!points.length) {
    return ''
  }

  return points.reduce((path, point, index) => {
    return `${path}${index === 0 ? 'M' : ' L'} ${point.x} ${point.y}`
  }, '')
}

const getLineStatus = (passRate: number, hasData: boolean): Pick<LineCardData, 'status' | 'statusLabel'> => {
  if (!hasData) {
    return { status: 'pending', statusLabel: 'No Data' }
  }

  if (passRate >= 97) {
    return { status: 'pass', statusLabel: 'Operational' }
  }

  if (passRate >= 93) {
    return { status: 'warning', statusLabel: 'Maintenance' }
  }

  return { status: 'fail', statusLabel: 'Down' }
}

const getShiftForStation = (station: string): 'morning' | 'evening' => {
  if (station === 'Line A' || station === 'Line B') {
    return 'morning'
  }

  return 'evening'
}

const DashboardSkeleton = () => {
  return (
    <main className={styles.page} aria-busy="true">
      <header className={styles.appHeader}>
        <div className={styles.brandRow}>
          <span className={styles.brandMark} aria-hidden="true" />
          <span>QC Dashboard</span>
        </div>
      </header>

      <div className={styles.mainContent}>
        <section className={styles.pageHeaderCard}>
          <div className={cn(styles.skeletonBlock, styles.pageTitleSkeleton)} />
          <div className={cn(styles.skeletonBlock, styles.pageSubSkeleton)} />
        </section>

        <div className={styles.filtersRow}>
          <div className={cn(styles.skeletonBlock, styles.dateControlSkeleton)} />
          <div className={cn(styles.skeletonBlock, styles.filterControlSkeleton)} />
          <div className={cn(styles.skeletonBlock, styles.filterControlSkeleton)} />
        </div>

        <section className={styles.metricsGrid} aria-label="Quality metrics loading">
          {mockMetrics.map((metric) => (
            <MetricCard key={metric.label} data={metric} loading />
          ))}
        </section>

        <section className={styles.panel}>
          <div className={cn(styles.skeletonBlock, styles.panelTitleSkeleton)} />
          <div className={cn(styles.skeletonBlock, styles.chartSkeleton)} />
        </section>

        <section className={styles.statusAndDistribution}>
          <article className={styles.statusPanel}>
            <div className={cn(styles.skeletonBlock, styles.panelTitleSkeleton)} />
            <div className={styles.lineCardsGrid}>
              {[0, 1, 2, 3].map((item) => (
                <div key={item} className={cn(styles.skeletonBlock, styles.lineCardSkeleton)} />
              ))}
            </div>
          </article>

          <article className={styles.panel}>
            <div className={cn(styles.skeletonBlock, styles.panelTitleSkeleton)} />
            <div className={cn(styles.skeletonBlock, styles.chartSkeleton)} />
          </article>
        </section>

        <section className={styles.alertsSection}>
          <div className={cn(styles.skeletonBlock, styles.panelTitleSkeleton)} />
          {[0, 1, 2].map((item) => (
            <div key={item} className={cn(styles.skeletonBlock, styles.alertSkeleton)} />
          ))}
        </section>
      </div>
    </main>
  )
}

const TrendChart = ({ data }: { data: TrendPoint[] }) => {
  const chartWidth = 1040
  const chartHeight = 300
  const padding = { top: 16, right: 16, bottom: 28, left: 34 }
  const drawableWidth = chartWidth - padding.left - padding.right
  const drawableHeight = chartHeight - padding.top - padding.bottom

  const maxValue = Math.max(
    1,
    ...data.flatMap((point) => [point.pass, point.warning, point.fail])
  )

  const hasChartValues = data.some((point) => point.pass > 0 || point.warning > 0 || point.fail > 0)

  const toPoint = (point: TrendPoint, index: number, key: keyof Omit<TrendPoint, 'date'>) => {
    const x = data.length > 1 ? padding.left + (index / (data.length - 1)) * drawableWidth : chartWidth / 2
    const y = padding.top + drawableHeight - (point[key] / maxValue) * drawableHeight

    return { x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) }
  }

  const startLabel = data[0] ? formatDate(`${data[0].date}T00:00:00.000Z`) : 'N/A'
  const endLabel = data[data.length - 1] ? formatDate(`${data[data.length - 1].date}T00:00:00.000Z`) : 'N/A'

  if (!hasChartValues) {
    return (
      <div className={styles.chartEmptyState}>
        <p>No trend data for this date range.</p>
      </div>
    )
  }

  return (
    <>
      <div className={styles.trendLegend} aria-label="Trend legend">
        {TREND_SERIES.map((series) => (
          <span key={series.key} className={styles.legendItem}>
            <span className={cn(styles.legendDot, styles[series.className])} aria-hidden="true" />
            {series.label}
          </span>
        ))}
      </div>

      <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} role="img" aria-label="Defect trend chart">
        {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
          const y = padding.top + drawableHeight * ratio
          return (
            <line
              key={ratio}
              x1={padding.left}
              x2={chartWidth - padding.right}
              y1={y}
              y2={y}
              className={styles.chartGridLine}
            />
          )
        })}

        {TREND_SERIES.map((series) => {
          const seriesPath = buildPath(data.map((point, index) => toPoint(point, index, series.key)))

          return <path key={series.key} d={seriesPath} className={cn(styles.trendLine, styles[series.className])} />
        })}
      </svg>

      <div className={styles.chartAxisRow}>
        <span>{startLabel}</span>
        <span>Max {maxValue}</span>
        <span>{endLabel}</span>
      </div>
    </>
  )
}

const DefectDistributionChart = ({ data }: { data: DefectCategoryPoint[] }) => {
  const size = 220
  const center = size / 2
  const radius = 72
  const circumference = 2 * Math.PI * radius

  const total = data.reduce((sum, item) => sum + item.value, 0)

  if (!total) {
    return (
      <div className={styles.chartEmptyState}>
        <p>No defect categories for this range.</p>
      </div>
    )
  }

  const segmentLengths = data.map((item) => {
    return circumference * (item.value / total)
  })

  const segments = data.map((item, index) => {
    const segmentLength = segmentLengths[index]
    const offset = segmentLengths.slice(0, index).reduce((sum, length) => sum + length, 0)

    return {
      ...item,
      segmentLength,
      offset,
      className: DEFECT_CLASS_BY_LABEL[item.label],
    }
  })

  return (
    <div className={styles.defectChartLayout}>
      <div className={styles.donutWrapper}>
        <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label="Defect distribution donut chart">
          <circle cx={center} cy={center} r={radius} className={styles.donutTrack} />
          {segments.map((segment) => (
            <circle
              key={segment.label}
              cx={center}
              cy={center}
              r={radius}
              className={cn(styles.donutSegment, styles[segment.className])}
              strokeDasharray={`${segment.segmentLength} ${circumference}`}
              strokeDashoffset={-segment.offset}
              transform={`rotate(-90 ${center} ${center})`}
            />
          ))}
        </svg>

        <div className={styles.donutCenterLabel}>
          <strong>{formatNumber(total)}</strong>
          <span>defects</span>
        </div>
      </div>

      <ul className={styles.defectLegend}>
        {segments.map((segment) => (
          <li key={segment.label} className={styles.defectLegendItem}>
            <span className={styles.defectLabelRow}>
              <span className={cn(styles.defectSwatch, styles[segment.className])} aria-hidden="true" />
              <span>{segment.label}</span>
            </span>
            <span>{Math.round((segment.value / total) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export const QualityOverview = ({ forceView = 'auto' }: QualityOverviewProps) => {
  const [dateRange, setDateRange] = useState<DateRange>(getInitialDateRange)
  const [selectedShift, setSelectedShift] = useState<string[]>([])
  const [selectedStations, setSelectedStations] = useState<string[]>([])
  const [hasAutoLoaded, setHasAutoLoaded] = useState(forceView !== 'auto')

  useEffect(() => {
    if (forceView !== 'auto') {
      return
    }

    const timer = window.setTimeout(() => {
      setHasAutoLoaded(true)
    }, 700)

    return () => {
      window.clearTimeout(timer)
    }
  }, [forceView])

  const previousPeriodRange = useMemo(() => buildPreviousPeriodRange(dateRange), [dateRange])

  const dashboardInspections = useMemo(() => {
    if (forceView === 'empty') {
      return []
    }

    return mockInspections.filter((inspection) => {
      const stationMatches = !selectedStations.length || selectedStations.includes(inspection.station)
      const shiftMatches =
        !selectedShift.length ||
        selectedShift[0] === 'all-shifts' ||
        selectedShift[0] === getShiftForStation(inspection.station)

      return stationMatches && shiftMatches && matchesDateRange(inspection, dateRange)
    })
  }, [dateRange, forceView, selectedShift, selectedStations])

  const comparisonInspections = useMemo(() => {
    if (forceView === 'empty') {
      return []
    }

    return mockInspections.filter((inspection) => {
      const stationMatches = !selectedStations.length || selectedStations.includes(inspection.station)
      const shiftMatches =
        !selectedShift.length ||
        selectedShift[0] === 'all-shifts' ||
        selectedShift[0] === getShiftForStation(inspection.station)

      return stationMatches && shiftMatches && matchesDateRange(inspection, previousPeriodRange)
    })
  }, [forceView, previousPeriodRange, selectedShift, selectedStations])

  const lineCards = useMemo(() => {
    const visibleLines = selectedStations.length
      ? selectedStations
      : dashboardFilterOptions.stations.map((option) => option.value)

    return visibleLines.map<LineCardData>((line) => {
      const lineInspections = dashboardInspections.filter((inspection) => inspection.station === line)
      const passCount = lineInspections.filter((inspection) => inspection.status === 'pass').length
      const unitsInspected = lineInspections.length * 535
      const passRate = lineInspections.length ? (passCount / lineInspections.length) * 100 : 0
      const status = getLineStatus(passRate, lineInspections.length > 0)

      return {
        line,
        passRate,
        unitsInspected,
        status: status.status,
        statusLabel: status.statusLabel,
      }
    })
  }, [dashboardInspections, selectedStations])

  const criticalAlerts = useMemo(() => {
    if (forceView === 'empty') {
      return []
    }

    return mockCriticalAlerts.filter((alert) => {
      const stationMatches = !selectedStations.length || selectedStations.includes(alert.station)
      const shiftMatches =
        !selectedShift.length ||
        selectedShift[0] === 'all-shifts' ||
        selectedShift[0] === getShiftForStation(alert.station)

      return (
        stationMatches &&
        shiftMatches &&
        new Date(alert.occurredAt).getTime() >= dateRange.start.getTime() &&
        new Date(alert.occurredAt).getTime() <= dateRange.end.getTime()
      )
    })
  }, [dateRange.end, dateRange.start, forceView, selectedShift, selectedStations])

  const metrics = useMemo(() => {
    return buildMetricData(dashboardInspections, comparisonInspections)
  }, [comparisonInspections, dashboardInspections])

  const chartDays = useMemo(() => {
    const days = Math.ceil((dateRange.end.getTime() - dateRange.start.getTime() + DAY_IN_MS) / DAY_IN_MS)
    return Math.max(1, days)
  }, [dateRange.end, dateRange.start])

  const trendData = useMemo(() => {
    return buildTrendData(dashboardInspections, chartDays, dateRange.end)
  }, [chartDays, dashboardInspections, dateRange.end])

  const defectData = useMemo(() => {
    return buildDefectDistribution(dashboardInspections)
  }, [dashboardInspections])

  if (forceView === 'error') {
    return (
      <main className={styles.page}>
        <section className={styles.errorState} role="alert">
          <TriangleAlert aria-hidden="true" />
          <h2>Dashboard data could not be loaded.</h2>
          <p>Try refreshing the page or adjusting the selected filters.</p>
        </section>
      </main>
    )
  }

  if (forceView === 'loading' || (forceView === 'auto' && !hasAutoLoaded)) {
    return <DashboardSkeleton />
  }

  return (
    <main className={styles.page}>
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
        <section className={styles.pageHeaderCard}>
          <div className={styles.breadcrumbRow}>
            <span>Quality Control</span>
            <ChevronRight size={12} aria-hidden="true" />
            <span className={styles.breadcrumbCurrent}>Dashboard</span>
          </div>

          <div className={styles.titleRow}>
            <div className={styles.headerText}>
              <h1>Quality Overview Dashboard</h1>
              <p>Real-time quality performance and alerts across all production lines</p>
            </div>

            <div className={styles.headerActions}>
              <Button variant="secondary">Export</Button>
              <Button>New Inspection</Button>
            </div>
          </div>
        </section>

        <div className={styles.filtersRow}>
          <DateRangePicker value={dateRange} onChange={setDateRange} className={styles.dateRangeControl} />
          <FilterDropdown
            label="Shift"
            options={SHIFT_OPTIONS}
            selected={selectedShift}
            onChange={setSelectedShift}
            multi={false}
            className={styles.filterControl}
          />
          <FilterDropdown
            label="Production Line"
            options={dashboardFilterOptions.stations}
            selected={selectedStations}
            onChange={setSelectedStations}
            multi
            className={styles.filterControl}
          />
        </div>

        <section className={styles.metricsGrid} aria-label="Key quality metrics">
          {metrics.map((metric) => (
            <MetricCard key={metric.label} data={metric} />
          ))}
        </section>

        <section className={styles.panel} aria-label="Defect trend">
          <header className={styles.panelHeader}>
            <h2>Defect Trend</h2>
            <p>Daily defect rate (%)</p>
          </header>
          <TrendChart data={trendData} />
        </section>

        <section className={styles.statusAndDistribution}>
          <article className={styles.statusPanel}>
            <h2>Production Line Status</h2>
            <div className={styles.lineCardsGrid}>
              {lineCards.map((lineCard) => (
                <CardContainer
                  key={lineCard.line}
                  className={styles.lineCard}
                  title={lineCard.line}
                  headerRight={
                    <span className={cn(styles.lineStatusPill, styles[`lineStatus-${lineCard.status}`])}>
                      <Dot size={14} aria-hidden="true" />
                      {lineCard.statusLabel}
                    </span>
                  }
                >
                  <p>Pass Rate: {lineCard.passRate.toFixed(1)}%</p>
                  <p>Units Inspected: {formatNumber(lineCard.unitsInspected)}</p>
                </CardContainer>
              ))}
            </div>
          </article>

          <article className={styles.distributionPanel}>
            <header className={styles.panelHeader}>
              <h2>Defect Distribution</h2>
              <p>Surface, Dimensional, Functional, Cosmetic, Other</p>
            </header>
            <DefectDistributionChart data={defectData} />
          </article>
        </section>

        <section className={styles.alertsSection}>
          <header className={styles.alertsHeader}>
            <h2>Recent Critical Alerts</h2>
            <Button variant="ghost" size="sm">
              View All Alerts
            </Button>
          </header>

          {criticalAlerts.length ? (
            <div className={styles.alertsList}>
              {criticalAlerts.map((alert) => (
                <AlertCard
                  key={alert.id}
                  tone={alert.severity}
                  title={alert.title}
                  message={alert.message}
                  timeLabel={alert.timeAgo}
                  primaryActionLabel="View details"
                  secondaryActionLabel={alert.actionLabel}
                />
              ))}
            </div>
          ) : (
            <div className={styles.emptyState} role="status">
              <h3>No critical alerts for the current filter set.</h3>
              <p>Try widening the date range or selecting different production lines.</p>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
