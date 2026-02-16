# AGENTS.md - AI Agent Guidelines

## 1. Project Overview

- Project: Quality Control Dashboard demo
- Purpose: Demonstrate modern design-to-code workflows for a UX agency
- Audience: Industrial and automotive clients
- Goal: Ship production-quality UI and code generated with consistent standards

## 2. Design System Integration

Critical requirement: Always treat the Pencil design file and MCP tooling as the source of truth.

- Design file: `design.pen`
- Use Pencil MCP to inspect components, layouts, variables, and states before implementing UI
- Never invent spacing, colors, typography, or component behavior if it exists in Pencil
- If design and code differ, update code to match Pencil unless explicitly told otherwise

## 3. Technology Stack Constraints

- Framework: React 18+ with TypeScript (current repo uses React 19 + TypeScript)
- Build tool: Vite
- Styling: CSS Modules + CSS Variables only
- Do not use: Tailwind, inline style objects for app UI, external component UI libraries
- Icons: `lucide-react`
- Fonts: Inter (via `--font-family-base`)
- State: React hooks for local state, TanStack Query for server/data fetching

## 4. Code Style and Patterns

Use strict typing and keep components small, reusable, and testable.

```tsx
// StatusBadge.tsx
import styles from './StatusBadge.module.css';

interface StatusBadgeProps {
  label: string;
  tone: 'default' | 'success' | 'warning' | 'danger';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ label, tone }) => {
  return <span className={styles[tone]}>{label}</span>;
};
```

```css
/* StatusBadge.module.css */
.default {
  color: var(--color-text-primary);
  background: var(--color-surface-default);
  padding: var(--spacing-xs) var(--spacing-sm);
  font-family: var(--font-family-base);
}
```

Implementation rules:

- No `any` unless a narrow, documented exception is unavoidable
- Prefer named exports for components and utilities
- Keep business logic out of presentational components
- Use semantic HTML and accessibility attributes where needed
- No `console.log` in production code

## 5. Design Token Usage

Token files are in `src/styles/tokens/`:

- Colors: `src/styles/tokens/colors.css` (for example `--color-background-app`, `--color-text-primary`)
- Spacing: `src/styles/tokens/spacing.css` (for example `--spacing-xs` through `--spacing-xl`)
- Typography: `src/styles/tokens/typography.css` (for example `--font-family-base`, `--font-size-md`)
- Global imports and base styles: `src/styles/global.css`

Rules:

- Never hardcode design values if a token exists
- Extend token files first when a new shared value is needed
- Keep naming aligned with existing token prefixes (`--color-*`, `--spacing-*`, `--font-*`)

## 6. Component Requirements

For every new component:

- Add a Storybook story (`*.stories.tsx`)
- Ensure responsive behavior (mobile-first)
- Use semantic markup and keyboard-accessible interactions
- Define loading, empty, and error states for data-driven UI
- Keep file pairing consistent: component + CSS module + story

## 7. File Naming Conventions

- Components: PascalCase (`InspectionTable.tsx`)
- CSS Modules: match component (`InspectionTable.module.css`)
- Stories: match component (`InspectionTable.stories.tsx`)
- Type files: PascalCase (`InspectionResult.ts`) or colocated typed interfaces
- Utility files: camelCase (`formatInspectionDate.ts`)

## 8. Pencil MCP Integration Workflow

Before generating or editing any component:

1. Query Pencil MCP for component/layout details in `design.pen`
2. Capture tokens, variants, and state differences from design data
3. Verify responsive behavior and spacing at relevant breakpoints
4. Implement with CSS variables and CSS Modules
5. Re-check against Pencil screenshots/specs before finalizing

Minimum checks for each UI task:

- Component structure and hierarchy
- Typography scale and spacing
- Color and surface usage
- Interaction states (default/hover/focus/disabled/loading)

Component parity rule:

- If the referenced Pencil frame uses a reusable component variant and no equivalent React component exists yet, create that reusable component first (component + CSS module + story) before composing the page/screen.
- Do not replace missing design-system components with one-off page markup unless explicitly instructed.
- New components created from Pencil references must use existing design tokens and CSS variables from `src/styles/tokens/`.

## 9. Quality Standards

- TypeScript strictness: avoid untyped props and data
- Accessibility: labels, roles, focus visibility, semantic elements
- Data components: always include loading/error/empty states
- Keep commits focused and tied to a single issue
- Validate changes with lint/build/storybook checks when relevant

## 10. Git Workflow

- Branch per Linear issue (`ode-xxx-short-description`)
- Commit message format: `[ODE-XXX] Short description`
- Keep commits atomic (one concern per commit)
- Open PR with a clear summary, testing notes, and design references
