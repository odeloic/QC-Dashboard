import { Info } from 'lucide-react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Tooltip } from './Tooltip'

const meta: Meta<typeof Tooltip> = {
  title: 'Components/Tooltip',
  component: Tooltip,
  tags: ['autodocs'],
  args: {
    content: 'Inspection score includes dimensional and visual checks.',
    children: <Info size={16} aria-label="info" />,
  },
}

export default meta
type Story = StoryObj<typeof Tooltip>

export const Top: Story = {
  args: {
    position: 'top',
  },
}

export const Right: Story = {
  args: {
    position: 'right',
  },
}

export const Bottom: Story = {
  args: {
    position: 'bottom',
  },
}

export const Left: Story = {
  args: {
    position: 'left',
  },
}

export const WithDelay: Story = {
  args: {
    delay: 500,
    content: 'This tooltip appears after a longer delay.',
  },
}

export const LongContent: Story = {
  args: {
    content:
      'Line A exceeded warning threshold; click to open defect breakdown and recommended action.',
  },
}
