import type { Meta, StoryObj } from '@storybook/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { InspectionDetails } from './InspectionDetails'

const meta: Meta<typeof InspectionDetails> = {
  title: 'Pages/InspectionDetails',
  component: InspectionDetails,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Inspection Details page with master-detail layout. Filterable inspection table on the left with a detail panel on the right showing product information, checklist, defect details, action taken, and quick stats for the selected inspection.',
      },
    },
  },
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={['/inspections']}>
        <Routes>
          <Route path="/inspections/*" element={<Story />} />
        </Routes>
      </MemoryRouter>
    ),
  ],
  argTypes: {
    forceView: {
      control: { type: 'select' },
      options: ['auto', 'loading', 'empty'],
      description: 'Force a specific view state for preview',
    },
  },
}

export default meta
type Story = StoryObj<typeof InspectionDetails>

export const Default: Story = {
  name: 'Default',
  args: { forceView: 'auto' },
}

export const Loading: Story = {
  name: 'Loading State',
  args: { forceView: 'loading' },
}

export const Empty: Story = {
  name: 'Empty State',
  args: { forceView: 'empty' },
}
