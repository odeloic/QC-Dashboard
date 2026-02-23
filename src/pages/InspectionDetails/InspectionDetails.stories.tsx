import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { InspectionDetails, type InspectionDetailsProps } from './InspectionDetails'

const StoryShell = ({ forceView, initialEntry }: InspectionDetailsProps & { initialEntry?: string }) => {
  return (
    <MemoryRouter initialEntries={[initialEntry ?? '/inspections/insp-2048']}>
      <Routes>
        <Route path="/inspections/:inspectionId" element={<InspectionDetails forceView={forceView} />} />
        <Route path="/inspection/:inspectionId" element={<InspectionDetails forceView={forceView} />} />
      </Routes>
    </MemoryRouter>
  )
}

const meta: Meta<typeof InspectionDetails> = {
  title: 'Pages/InspectionDetails',
  component: InspectionDetails,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
}

export default meta

type Story = StoryObj<typeof InspectionDetails>

export const Default: Story = {
  render: () => <StoryShell forceView="auto" />,
}

export const Loading: Story = {
  render: () => <StoryShell forceView="loading" />,
}

export const Empty: Story = {
  render: () => <StoryShell forceView="empty" />,
}

export const Error: Story = {
  render: () => <StoryShell forceView="error" initialEntry="/inspections/unknown-id" />,
}
