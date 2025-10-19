# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

This is a pnpm-based Turborepo monorepo using shadcn/ui components. The project follows a workspace architecture with shared packages for UI components, hooks, API clients, modals, and configuration.


## IMPORTANT 
 - ALWAYS use Shadcn MCP to create UI 
 - ALWAYS ask user for permission when implementing a plan 
 - NEVER use emoji for design. 
 - ALWAYS prioritize server component over client component.


## Essential Commands

### Development
```bash
# Install dependencies
pnpm install

# Run all apps in dev mode
pnpm dev

# Run dev mode for specific app
pnpm --filter web dev

# Build all packages and apps
pnpm build

# Lint all packages
pnpm lint

# Format code
pnpm format

# Type checking for web app
pnpm --filter web typecheck
```

### Testing
```bash
# Run tests for api-client package
pnpm --filter @repo/api-client test

# Watch mode for tests
pnpm --filter @repo/api-client test:watch
```

### Adding shadcn/ui Components
```bash
# Add components to the ui package (from repo root)
pnpm dlx shadcn@latest add button -c apps/web

# This places components in packages/ui/src/components/
```

## Architecture

### Workspace Structure

**apps/**
- `web/`: Next.js 15 application (uses Turbopack, React 19, RSC enabled)
  - `src/app/`: Next.js App Router pages
  - `src/components/`: App-specific components
  - `src/hooks/`: App-specific hooks
  - `src/lib/`: App-specific utilities
  - `src/api/`: API layer (if using React Query patterns)

**packages/**
- `@repo/ui`: Shared shadcn/ui components library with Radix UI primitives
- `@repo/hooks`: Reusable React hooks (debounce, throttle, media query, funnel, scroll, etc.)
- `@repo/modal`: Global modal management system using Zustand
- `@repo/api-client`: Axios-based API client with Vitest tests
- `@repo/eslint-config`: Shared ESLint configurations
- `@repo/typescript-config`: Shared TypeScript configurations
- `@repo/tailwind-config`: Shared Tailwind CSS configurations
- `@repo/prettier-config`: Shared Prettier configurations

### Component System

The monorepo uses shadcn/ui in a unique way:
- Components are stored in `packages/ui/src/components/`
- The `web` app imports them via workspace protocol: `@repo/ui/components/button`
- shadcn components.json is configured in `apps/web/components.json` to output to the ui package
- Use style: "new-york", with Tailwind CSS variables and Lucide icons
- Import shadcn primitives from `@repo/ui/components`
- Keep app-specific components in `apps/web/src/components`
- Use `<Link>` with `cn()` and `buttonVariants` for button-like links; `<Button>` only for functions

### Component Organization Principles

When organizing components in the web app (`apps/web/src/components`):

**shared/ui/** - Pure UI components without business logic, reusable anywhere
**shared/layout/** - Layout components (Header, Sidebar) used across pages
**shared/common/** - Common functionality components not tied to specific domains
**features/[domain]/** - Domain-specific shared components with business logic
**app/[page]/components/** - Page-specific components not intended for reuse

Move components based on:
1. **Usage frequency**: 2+ places → `shared/` or `features/`
2. **Business logic**: Domain knowledge → `features/[domain]/`
3. **Pure UI**: No business logic → `shared/ui/`
4. **Page-specific**: Single page only → `app/[page]/components/`

### Modal Management Pattern

The `@repo/modal` package provides a global modal system:
- Uses Zustand for state management
- Promise-based API for imperative modal control
- Components: `OpendModals` (container), `AlertModal`, `useModal` hook
- Function: `showGlobalModal(Component, props, cannotEscape)` for programmatic modals
- Modals can be non-dismissible via `cannotEscape` flag

### Hooks Package

Key hooks available in `@repo/hooks`:
- `useDebounce`: Delay value updates (e.g., for search inputs)
- `useThrottle`: Limit function call frequency
- `useMediaQuery`: Responsive breakpoint detection
- `useLoading`: Loading state management
- `useInterval`: Managed intervals with cleanup
- `useFunnel`: Multi-step form/wizard flows
- `useScroll`: Scroll position and direction tracking
- `useInView`: Viewport intersection detection

### Build System

- **Turborepo**: Orchestrates builds with task dependency graph
- **pnpm workspaces**: Package management with workspace protocol (`workspace:*`)
- **Build tasks**: Define dependencies in `turbo.json` (build, lint, check-types, dev)
- **Incremental builds**: Turbo caches based on inputs/outputs

## Path Aliases

In the web app:
- `@/components` → app-specific components
- `@/hooks` → app-specific hooks
- `@/lib` → app-specific utilities
- `@repo/ui/lib/utils` → shared utils from ui package
- `@repo/ui/components` → shared ui components

## Package Exports

Packages use explicit exports in package.json:
- `@repo/ui`: Exports components, hooks, lib utilities, and globals.css
- `@repo/modal`: Exports via index.ts (OpendModals, AlertModal, useModal, showGlobalModal)
- `@repo/hooks`: Exports via built dist/index.js
- Internal packages are marked `private: true`

## TypeScript Configuration

- Root extends `@repo/typescript-config/base.json`
- Each package has its own tsconfig.json
- Strict mode enabled across the monorepo
- **Zero TypeScript errors policy**: Resolve all TS errors before proceeding
- Avoid `any` type; use strict typing

## Styling

- Tailwind CSS v4+ with PostCSS
- CSS variables for theming (baseColor: neutral)
- Global styles in `packages/ui/src/styles/globals.css`
- Utility functions: `cn()` from `tailwind-merge` and `clsx`

## Code Quality Standards

### Readability
- **Self-documenting code**: Use clear function/variable names that express intent
- **Minimal comments**: Only for complex algorithms, external API constraints, or performance reasons
- **No section comments**: Never use `// === Section ===` or `// TODO:` comments
- **Named constants**: Replace magic numbers with descriptive constant names
- **Extract complex logic**: 20+ line logic → separate utilities/hooks

### Predictability
- **Consistent return types**: Use same return structure for similar functions (e.g., all React Query hooks return Query object)
- **Single Responsibility**: Functions should only do what their name/signature implies
- **Descriptive names**: Avoid ambiguous names; be explicit (e.g., `httpService.getWithAuth()` vs `http.get()`)

### Separation of Concerns
- **Components**: UI rendering only
- **Hooks**: Business logic and side effects
- **Utils**: Pure functions for data transformation
- **No hidden side effects**: Explicit is better than implicit

## Dependencies

- React 19 with React DOM 19
- Next.js 15 with Turbopack
- Node.js >= 20 required
- pnpm 10.4.1 package manager
