#!/bin/bash
set -euo pipefail

if [[ $# -lt 1 ]]; then
  echo "Usage: ./scripts/create-component.sh ComponentName"
  exit 1
fi

COMPONENT_NAME="$1"
COMPONENT_DIR="src/components/$COMPONENT_NAME"

if [[ -d "$COMPONENT_DIR" ]]; then
  echo "Component directory already exists: $COMPONENT_DIR"
  exit 1
fi

mkdir -p "$COMPONENT_DIR"

cat >"$COMPONENT_DIR/$COMPONENT_NAME.tsx" <<EOF
import styles from './$COMPONENT_NAME.module.css'

export interface ${COMPONENT_NAME}Props {
  className?: string
}

export const $COMPONENT_NAME = ({ className }: ${COMPONENT_NAME}Props) => {
  return <div className={className ?? styles.container}>$COMPONENT_NAME</div>
}
EOF

cat >"$COMPONENT_DIR/$COMPONENT_NAME.module.css" <<EOF
.container {
  display: block;
}
EOF

cat >"$COMPONENT_DIR/$COMPONENT_NAME.stories.tsx" <<EOF
import type { Meta, StoryObj } from '@storybook/react-vite'
import { $COMPONENT_NAME } from './$COMPONENT_NAME'

const meta: Meta<typeof $COMPONENT_NAME> = {
  title: 'Components/$COMPONENT_NAME',
  component: $COMPONENT_NAME,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof $COMPONENT_NAME>

export const Default: Story = {
  args: {},
}
EOF

echo "Component $COMPONENT_NAME created successfully."
