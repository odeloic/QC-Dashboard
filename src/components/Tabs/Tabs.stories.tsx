import { AlertTriangle, LayoutGrid, ListChecks } from 'lucide-react'
import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tabs, type Tab } from './Tabs'

const meta: Meta<typeof Tabs> = {
  title: 'Components/Tabs',
  component: Tabs,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Tabs>

const basicTabs: Tab[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'alerts', label: 'Alerts' },
  { id: 'history', label: 'History' },
]

const TabsStory = ({ storyTabs }: { storyTabs: Tab[] }) => {
  const [activeTab, setActiveTab] = useState(storyTabs[0]?.id ?? '')

  return <Tabs tabs={storyTabs} activeTab={activeTab} onChange={setActiveTab} />
}

export const BasicTabs: Story = {
  render: () => <TabsStory storyTabs={basicTabs} />,
}

export const WithIcons: Story = {
  render: () => (
    <TabsStory
      storyTabs={[
        { id: 'overview', label: 'Overview', icon: <LayoutGrid size={16} /> },
        { id: 'alerts', label: 'Alerts', icon: <AlertTriangle size={16} /> },
        { id: 'checks', label: 'Checks', icon: <ListChecks size={16} /> },
      ]}
    />
  ),
}

export const WithBadges: Story = {
  render: () => (
    <TabsStory
      storyTabs={[
        { id: 'defects', label: 'Defects', badge: 4 },
        { id: 'images', label: 'Images', badge: 12 },
        { id: 'history', label: 'History', badge: 2 },
      ]}
    />
  ),
}

export const DifferentTabCounts: Story = {
  render: () => (
    <TabsStory
      storyTabs={[
        { id: 'one', label: 'Single' },
        { id: 'two', label: 'Second' },
        { id: 'three', label: 'Third' },
        { id: 'four', label: 'Fourth' },
        { id: 'five', label: 'Fifth' },
      ]}
    />
  ),
}
