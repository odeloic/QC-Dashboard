import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { FilterDropdown } from './FilterDropdown'

const options = [
  { label: 'Line A', value: 'line-a' },
  { label: 'Line B', value: 'line-b' },
  { label: 'Line C', value: 'line-c' },
  { label: 'Line D', value: 'line-d' },
  { label: 'Line E', value: 'line-e' },
  { label: 'Line F', value: 'line-f' },
  { label: 'Line G', value: 'line-g' },
]

const meta: Meta<typeof FilterDropdown> = {
  title: 'Components/FilterDropdown',
  component: FilterDropdown,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof FilterDropdown>

const FilterDropdownStory = ({
  label,
  initialSelected,
  multi,
  storyOptions,
}: {
  label: string
  initialSelected?: string[]
  multi?: boolean
  storyOptions?: Array<{ label: string; value: string }>
}) => {
  const [selected, setSelected] = useState<string[]>(initialSelected ?? [])

  return (
    <FilterDropdown
      label={label}
      options={storyOptions ?? options}
      selected={selected}
      onChange={setSelected}
      multi={multi}
    />
  )
}

export const SingleSelect: Story = {
  render: () => <FilterDropdownStory label="Production Line" multi={false} />,
}

export const MultiSelect: Story = {
  render: () => (
    <FilterDropdownStory label="Defect Type" initialSelected={['line-a', 'line-c']} multi />
  ),
}

export const LongOptionList: Story = {
  render: () => (
    <FilterDropdownStory
      label="Inspector"
      multi
      storyOptions={options.map((option) => ({
        ...option,
        label: `${option.label} Inspector`,
        value: `${option.value}-inspector`,
      }))}
    />
  ),
}

export const WithSearch: Story = {
  render: () => <FilterDropdownStory label="Station" multi />,
}
