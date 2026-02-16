# Component Library

This folder contains reusable UI components for the Quality Control Dashboard.

## Structure

- One folder per component: `src/components/ComponentName/`
- Each component folder contains:
- `ComponentName.tsx`
- `ComponentName.module.css`
- `ComponentName.stories.tsx`

## Standards

- Use TypeScript with strict props typing
- Use named exports
- Style with CSS Modules and existing design tokens
- Keep component logic focused and reusable
- Add Storybook stories for variants and states
- Support keyboard accessibility and semantic markup

## Shared Infrastructure

- Shared types: `src/types/index.ts`
- Shared utilities:
- `src/utils/formatters.ts`
- `src/utils/classNames.ts`
- Global design tokens: `src/styles/tokens/`

## Generate A Component

Run:

```bash
./scripts/create-component.sh ComponentName
```

The script scaffolds a TypeScript component, CSS module, and Storybook story.
