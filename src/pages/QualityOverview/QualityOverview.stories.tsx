import type { Meta, StoryObj } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router-dom'
import { QualityOverview } from './QualityOverview'

const meta: Meta<typeof QualityOverview> = {
  title: 'Pages/QualityOverview',
  component: QualityOverview,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
}

export default meta

type Story = StoryObj<typeof QualityOverview>

export const Default: Story = {
  args: {
    forceView: 'auto',
  },
}

export const Loading: Story = {
  args: {
    forceView: 'loading',
  },
}

export const Empty: Story = {
  args: {
    forceView: 'empty',
  },
}

export const Error: Story = {
  args: {
    forceView: 'error',
  },
}
