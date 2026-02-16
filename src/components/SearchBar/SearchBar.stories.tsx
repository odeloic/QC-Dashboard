import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { SearchBar } from './SearchBar'

const meta: Meta<typeof SearchBar> = {
  title: 'Components/SearchBar',
  component: SearchBar,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof SearchBar>

const SearchBarStory = ({
  initialValue = '',
  disabled = false,
  placeholder,
}: {
  initialValue?: string
  disabled?: boolean
  placeholder?: string
}) => {
  const [value, setValue] = useState(initialValue)

  return (
    <SearchBar value={value} onChange={setValue} disabled={disabled} placeholder={placeholder} />
  )
}

export const Default: Story = {
  render: () => <SearchBarStory />,
}

export const WithValue: Story = {
  render: () => <SearchBarStory initialValue="PRD-8821" />,
}

export const FocusState: Story = {
  render: () => <SearchBarStory placeholder="Click to focus" />,
}

export const Disabled: Story = {
  render: () => <SearchBarStory disabled />,
}
