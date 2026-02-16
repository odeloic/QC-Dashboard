import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { DateRangePicker, type DateRange } from './DateRangePicker'

const buildRange = (): DateRange => {
  const end = new Date()
  const start = new Date()
  start.setDate(end.getDate() - 30)

  return {
    start,
    end,
  }
}

const meta: Meta<typeof DateRangePicker> = {
  title: 'Components/DateRangePicker',
  component: DateRangePicker,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof DateRangePicker>

const DateRangePickerStory = ({
  initialRange,
  presets,
}: {
  initialRange?: DateRange
  presets: boolean
}) => {
  const [range, setRange] = useState(initialRange ?? buildRange())

  return <DateRangePicker value={range} onChange={setRange} presets={presets} />
}

export const WithPresets: Story = {
  render: () => <DateRangePickerStory presets />,
}

export const CustomRangeSelection: Story = {
  render: () => <DateRangePickerStory presets={false} />,
}

export const DifferentDateFormats: Story = {
  render: () => (
    <DateRangePickerStory
      presets
      initialRange={{
        start: new Date('2026-01-01T00:00:00'),
        end: new Date('2026-01-31T23:59:59'),
      }}
    />
  ),
}
