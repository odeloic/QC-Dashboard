import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { InspectionDetails } from './pages/InspectionDetails'
import { QualityOverview } from './pages/QualityOverview'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<QualityOverview />} />
        <Route path="/inspections/:inspectionId" element={<InspectionDetails />} />
        <Route path="/inspection/:inspectionId" element={<InspectionDetails />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
