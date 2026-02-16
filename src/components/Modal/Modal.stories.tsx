import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../Button/Button'
import { Modal } from './Modal'

const lorem =
  'This action will lock the current batch and notify QA reviewers. Please review all measurements before continuing.'

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Modal>

const ModalStory = ({
  size,
  withFooter = true,
  content = lorem,
}: {
  size: 'sm' | 'md' | 'lg'
  withFooter?: boolean
  content?: string
}) => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Confirm Inspection Submission"
        size={size}
        footer={
          withFooter ? (
            <>
              <Button variant="secondary" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setOpen(false)}>Confirm</Button>
            </>
          ) : undefined
        }
      >
        <p>{content}</p>
      </Modal>
    </>
  )
}

export const Small: Story = {
  render: () => <ModalStory size="sm" />,
}

export const Medium: Story = {
  render: () => <ModalStory size="md" />,
}

export const Large: Story = {
  render: () => <ModalStory size="lg" />,
}

export const WithoutFooter: Story = {
  render: () => <ModalStory size="md" withFooter={false} />,
}

export const LongContent: Story = {
  render: () => (
    <ModalStory
      size="md"
      content={Array.from({ length: 20 })
        .map(() => lorem)
        .join(' ')}
    />
  ),
}
