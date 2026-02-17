# CLAUDE.md - Human Developer Guide

## 1. Welcome & Project Context

This is the **Quality Control Dashboard** demo project — built to showcase AI-assisted design-to-code workflows for industrial and automotive clients. It demonstrates how human designers, project managers, and developers can collaborate with AI coding assistants (Claude Code, Cursor, Copilot) to ship production-quality UI consistently.

**Stack:** React 19 + TypeScript + CSS Modules + Storybook + Vite

> For AI agent-specific rules, see [AGENTS.md](./AGENTS.md). This document focuses on **how humans should work with AI tools** on this project.

---

## 2. Working with AI Coding Assistants

This project is designed for AI collaboration. The patterns here help you get consistent, high-quality output.

### Before Starting a Task

1. Read the Linear issue completely (especially acceptance criteria)
2. Check the PRD (`Quality_Control_Dashboard_PRD.pdf`, ask team lead for access) for feature context
3. Review the related design in the Pencil design file (`design.pen`) via the Pencil MCP
4. Understand which components already exist in `src/components/`

### When Prompting Claude Code or Similar Tools

**DO:**

- Reference the Linear issue number (e.g., `"Working on ODE-XXX"`)
- Ask the AI to check Pencil first: `"Check Pencil design tool for [ComponentName] specifications"`
- Specify the styling system: `"Use CSS Modules and CSS variables from design tokens"`
- Request Storybook stories: `"Include a Storybook story with all variants"`
- Remind it of standards: `"Follow AGENTS.md guidelines"`

**DON'T:**

- Ask for Tailwind CSS (we use CSS Modules only)
- Request shadcn/ui, MUI, or other component libraries
- Skip design tokens — never hardcode colors, spacing, or type sizes
- Forget TypeScript types — all props and data must be typed

### Example Prompts

```
"I'm working on ODE-XXX. Please check the Pencil design tool for the
StatusBadge component specifications, then create a React component
using TypeScript and CSS Modules. Follow the design tokens in
src/styles/tokens/ and include a Storybook story."
```

```
"Create the InspectionCard component for ODE-XXX. Reference Pencil
for design specs. Use CSS Modules with our design system variables.
Include all quality states (pass/fail/warning) and make it responsive."
```

---

## 3. Design System Reference

Always direct AI tools to check the design source before writing code.

**Workflow:**

1. Query Pencil MCP for component specs (`design.pen`)
2. Use CSS variables from `src/styles/tokens/`
3. Follow component patterns described in the PRD

**Token Files:**

| File | Variables |
|------|-----------|
| `src/styles/tokens/colors.css` | `--color-*` — quality states, UI, text |
| `src/styles/tokens/spacing.css` | `--spacing-*` — xs, sm, md, lg, xl, 2xl, 3xl, 4xl |
| `src/styles/tokens/typography.css` | `--font-size-*`, `--font-weight-*`, `--line-height-*` |
| `src/styles/tokens/shadows.css` | `--shadow-*` — elevation levels |
| `src/styles/tokens/borders.css` | `--border-radius-*`, `--border-width-*` |
| `src/styles/tokens/motion.css` | `--duration-*`, `--easing-*` — transitions |

**Semantic Quality State Colors:**

- `--color-success-*` — Passed inspections
- `--color-warning-*` — Issues requiring attention
- `--color-error-*` — Failed inspections
- `--color-info-*` — Informational / neutral states

---

## 4. Component Development Workflow

Follow this order every time you build a new component:

### Step 1 — Design Discovery
- Locate the component in Pencil (`design.pen`)
- Note variants, states (default/hover/focus/disabled/loading), and interactions
- Extract spacing, colors, and typography — use the exact token names

### Step 2 — Component Creation
Ask the AI to generate:
- React component (`ComponentName.tsx`) with TypeScript props interface
- CSS Module (`ComponentName.module.css`) using only design tokens
- All component states and variants

### Step 3 — Storybook Story
Ask for `ComponentName.stories.tsx` that:
- Shows every variant and state
- Uses `argTypes` for interactive controls
- Includes a description in the `meta` object

### Step 4 — Verification
```bash
npm run storybook     # view component at http://localhost:6006
npm run lint          # check for ESLint errors
npm run build         # confirm TypeScript compiles
```
- Verify responsive behavior at 320px, 768px, 1024px, 1440px
- Check keyboard navigation and ARIA attributes

---

## 5. Common Patterns & Solutions

### Pattern 1 — Status Indicators
Use semantic color tokens for all quality states:

```css
.badge-success { background: var(--color-success-bg); color: var(--color-success); }
.badge-warning { background: var(--color-warning-bg); color: var(--color-warning); }
.badge-error   { background: var(--color-error-bg);   color: var(--color-error);   }
```

### Pattern 2 — Data Display Components
Every component that fetches or displays data needs:
- **Loading state** — use skeleton loaders, not spinners
- **Empty state** — helpful message + optional CTA
- **Error state** — clear message, no raw error objects exposed

### Pattern 3 — Responsive Design
- Mobile-first CSS (base styles → `min-width` overrides)
- Use spacing tokens for gaps and padding, not hardcoded `px`
- Test breakpoints: 320px (mobile), 768px (tablet), 1024px (desktop), 1440px (wide)

---

## 6. Testing & Quality Checks

Before marking a Linear issue as complete, verify:

- [ ] Component renders in Storybook without errors
- [ ] All variants and states are visible in Storybook
- [ ] TypeScript compiles with no errors (`npm run build`)
- [ ] CSS uses only design token variables — no hardcoded values
- [ ] Component is responsive across breakpoints
- [ ] Keyboard navigation works (Tab, Enter, Escape)
- [ ] Matches Pencil design specifications
- [ ] All acceptance criteria from the Linear issue are met

---

## 7. Pencil Design Tool Integration

The Pencil MCP server connects AI tools directly to `design.pen`. Useful prompts:

- `"Check Pencil for [ComponentName] specifications"`
- `"What are the color tokens defined in the Pencil design system?"`
- `"Extract spacing values from the Pencil InspectionCard frame"`
- `"Show me all variants of the StatusBadge in Pencil"`

AI coding assistants with MCP access can query Pencil to retrieve exact sizes, colors, and component structure — no guessing needed.

---

## 8. Troubleshooting

**CSS variables not applying**
- Verify `src/styles/tokens/index.css` is imported in `src/styles/global.css`
- Check that `global.css` is imported in the app entry (`src/main.tsx`)
- Confirm the variable name matches exactly (case-sensitive)

**TypeScript errors with CSS Modules**
- Ensure `typescript-plugin-css-modules` is in `devDependencies` (it is)
- Check `tsconfig.app.json` has the plugin under `compilerOptions.plugins`
- Restart the TypeScript server in your editor

**Storybook not showing a component**
- Verify the story file is named `ComponentName.stories.tsx`
- Check the `meta.component` points to the correct import
- Restart Storybook: `npm run storybook`

**Linter errors after AI generation**
- Run `npm run lint` to surface issues
- Common fixes: remove unused imports, add missing return types, fix `any` usage
- Run `npm run format` to apply Prettier formatting

---

## 9. File Organization

```
src/
├── components/
│   └── StatusBadge/
│       ├── StatusBadge.tsx           # Component + TypeScript interface
│       ├── StatusBadge.module.css    # CSS Module using design tokens
│       └── StatusBadge.stories.tsx  # Storybook story with all variants
├── pages/
│   └── QualityOverview/
│       ├── QualityOverview.tsx
│       ├── QualityOverview.module.css
│       ├── QualityOverview.stories.tsx
│       └── index.ts
├── styles/
│   ├── tokens/
│   │   ├── colors.css
│   │   ├── spacing.css
│   │   ├── typography.css
│   │   ├── shadows.css
│   │   ├── borders.css
│   │   ├── motion.css
│   │   └── index.css               # Imports all token files
│   └── global.css                  # Base styles, resets, token import
└── types/                          # Shared TypeScript interfaces
```

**Naming conventions:**
- Components: `PascalCase` (`InspectionTable.tsx`)
- CSS Modules: match component (`InspectionTable.module.css`)
- Stories: match component (`InspectionTable.stories.tsx`)
- Types: `PascalCase` (`InspectionResult.ts`) or colocated in component
- Utilities: `camelCase` (`formatInspectionDate.ts`)

---

## 10. Getting Help

**Resources:**

| Resource | Location |
|----------|----------|
| Product requirements | `Quality_Control_Dashboard_PRD.pdf` *(ask team lead for access)* |
| Design file | `design.pen` (query via Pencil MCP) |
| AI agent rules | `AGENTS.md` |
| Task tracking | Linear — `ODE-XXX` issues |

**When stuck:**

1. Re-read the Linear issue acceptance criteria
2. Open Pencil and check the design for the specific component or state
3. Search `src/components/` for a similar component to reference
4. Ask the AI to explain its approach before it writes any code
5. Run `npm run storybook` to visually verify component output

**Available scripts:**

```bash
npm run dev            # Start dev server (http://localhost:5173)
npm run storybook      # Start Storybook (http://localhost:6006)
npm run build          # Type-check + production build
npm run lint           # ESLint check
npm run format         # Prettier format
```
