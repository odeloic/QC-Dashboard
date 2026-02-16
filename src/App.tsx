import { BrowserRouter, Link, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { QualityOverview } from './pages/QualityOverview'
import styles from './App.module.css'

const InspectionDetailsPlaceholder = () => {
  const { inspectionId } = useParams()

  return (
    <main className={styles.placeholderPage}>
      <h1>Inspection Details</h1>
      <p>
        Details page for <strong>{inspectionId}</strong> will be implemented in a follow-up issue.
      </p>
      <Link to="/" className={styles.backLink}>
        Back to Quality Overview
      </Link>
    </main>
  )
}

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<QualityOverview />} />
        <Route path="/inspections/:inspectionId" element={<InspectionDetailsPlaceholder />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
