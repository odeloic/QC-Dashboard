import type { Meta, StoryObj } from '@storybook/react-vite'
import { AlertCard } from './AlertCard'

const meta: Meta<typeof AlertCard> = {
  title: 'Components/AlertCard',
  component: AlertCard,
  tags: ['autodocs'],
}

export default meta

type Story = StoryObj<typeof AlertCard>

const baseArgs = {
  message: 'Line A exceeded 5% defect rate in the last 30 minutes.',
  primaryActionLabel: 'Acknowledge',
  secondaryActionLabel: 'Open Details',
  timeLabel: '2 min ago',
}

export const Critical: Story = {
  args: {
    ...baseArgs,
    tone: 'critical',
    title: 'Critical Alert',
  },
}

export const Warning: Story = {
  args: {
    ...baseArgs,
    tone: 'warning',
    title: 'Warning Alert',
  },
}

export const Info: Story = {
  args: {
    ...baseArgs,
    tone: 'info',
    title: 'Info Alert',
  },
}
