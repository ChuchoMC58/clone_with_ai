# Development Instructions for GitHub Copilot

## Project Overview
This is a **Next.js 15** project using **shadcn/ui** for components and **Tailwind CSS** for styling.

## Tech Stack
- **Framework**: Next.js 15 (App Router)
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS

## Code Style & Preferences

### Next.js Conventions
- Use **App Router** (app directory structure)
- Follow Next.js 15 patterns for file-based routing

### Component Architecture
- Use shadcn/ui components when available
- Import shadcn components from `@/components/ui/[component-name]`

### shadcn/ui Guidelines
- **Prefer shadcn/ui components** for all UI elements
- **Extend shadcn components** rather than creating from scratch

### Styling Conventions
- **Use Tailwind CSS** for all styling
- Prefer Tailwind utilities over custom CSS

### File Structure
```
/app
  /layout.tsx
  /page.tsx
/components
  /ui (shadcn components)
```

## Code Generation Rules

1. **Use Tailwind CSS** for all styling
2. **Include imports** for all shadcn components used
3. **Use Next.js 15 App Router patterns**

Remember: **Use shadcn/ui components when available!**