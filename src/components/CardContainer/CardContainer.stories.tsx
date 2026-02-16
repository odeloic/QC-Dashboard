import type { Meta, StoryObj } from '@storybook/react-vite'
import { CardContainer } from './CardContainer'

const meta: Meta<typeof CardContainer> = {
  title: 'Components/CardContainer',
  component: CardContainer,
  tags: ['autodocs'],
}

export default meta

type Story = StoryObj<typeof CardContainer>

export const Default: Story = {
  args: {
    title: 'Card Header',
    children: <p>Body content area for grouped information and data modules.</p>,
    footer: <span>View details</span>,
  },
}

export const WithHeaderBadge: Story = {
  args: {
    title: 'Line 1',
    headerRight: <span>Operational</span>,
    children: (
      <>
        <p>Pass Rate: 98.6%</p>
        <p>Units Inspected: 2,140</p>
      </>
    ),
  },
}

export const WithoutFooter: Story = {
  args: {
    title: 'Card Header',
    children: <p>Content-only card variant without footer action.</p>,
  },
}
