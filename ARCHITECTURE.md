# ZeroHub Architecture Standards

## Overview

ZeroHub is an ecommerce web application for selling bundles, built with Vue 3, TypeScript, Pinia, and Vue Router. This document outlines the architectural standards and conventions for the project.

## Project Structure

```
src/
├── api/              # API client and service abstractions
│   ├── client.ts     # Base API client
│   └── bundles.ts    # Bundle-specific API methods
├── assets/           # Static assets (CSS, images, fonts)
│   ├── base.css      # Base styles and design tokens
│   └── main.css      # Main application styles
├── components/       # Vue components
│   ├── common/       # Reusable common components
│   └── layout/       # Layout components (Header, Footer, etc.)
├── data/             # Static data, mock data, constants
├── router/           # Vue Router configuration
│   └── index.ts      # Route definitions
├── stores/           # Pinia stores
│   ├── index.ts      # Pinia instance
│   └── bundle.ts     # Bundle store
├── types/            # TypeScript type definitions
│   ├── bundle.ts     # Bundle-related types
│   └── index.ts      # Central type exports
├── views/            # Route-level page components
│   ├── HomeView.vue
│   ├── BundlesView.vue
│   └── BundleDetailView.vue
├── App.vue           # Root component
└── main.js           # Application entry point
```

## Design Principles

### 1. Component Organization

- **Views**: Page-level components that represent routes
- **Layout Components**: Reusable layout elements (Header, Footer, Sidebar)
- **Common Components**: Reusable UI components (Button, Card, Modal, etc.)
- **Feature Components**: Components specific to a feature (should be co-located with related code)

### 2. File Naming Conventions

- **Components**: PascalCase (e.g., `AppHeader.vue`, `BundleCard.vue`)
- **Stores**: camelCase (e.g., `bundle.ts`, `cart.ts`)
- **Types**: camelCase (e.g., `bundle.ts`, `user.ts`)
- **API files**: camelCase (e.g., `bundles.ts`, `orders.ts`)
- **Views**: PascalCase with "View" suffix (e.g., `HomeView.vue`)

### 3. TypeScript Usage

- All API-related code should be written in TypeScript
- Use TypeScript for type definitions in the `types/` folder
- Vue components can use `<script setup lang="ts">` for TypeScript support
- Export types from `types/index.ts` for centralized imports

### 4. API Client Architecture

The API client follows a layered architecture:

```
API Client (client.ts)
    ↓
Service Layer (bundles.ts, orders.ts, etc.)
    ↓
Stores (bundle.ts, cart.ts, etc.)
    ↓
Components/Views
```

**Base Client** (`api/client.ts`):
- Handles HTTP requests
- Manages authentication tokens
- Provides error handling
- Returns typed responses

**Service Layer** (`api/bundles.ts`, etc.):
- Domain-specific API methods
- Uses the base client
- Provides clean, typed interfaces

**Usage Example**:
```typescript
// In a store
import { bundlesApi } from '@/api/bundles'

const bundles = await bundlesApi.getAll()
```

### 5. State Management (Pinia)

- Use Pinia stores for global state
- Follow Composition API style with `defineStore`
- Store structure:
  ```typescript
  export const useStoreName = defineStore('storeName', () => {
    // State
    const state = ref<T>()
    
    // Getters
    const computed = computed(() => ...)
    
    // Actions
    async function action() { ... }
    
    return { state, computed, action }
  })
  ```

### 6. Routing (Vue Router)

- Define routes in `router/index.ts`
- Use lazy loading for route components
- Follow RESTful naming conventions where applicable
- Use route names for navigation

**Route Structure**:
```typescript
{
  path: '/bundles',
  name: 'bundles',
  component: () => import('@/views/BundlesView.vue')
}
```

### 7. Styling Standards

- **Theme**: Minimal white design inspired by Apple.com
- **Colors**: Use CSS variables defined in `base.css`
- **Spacing**: Use consistent spacing scale
- **Typography**: Use system fonts (-apple-system, SF Pro, etc.)
- **Component Styles**: Scoped styles in components
- **Global Styles**: Defined in `assets/` folder

**Color Palette**:
- Primary: `#0071e3` (Apple Blue)
- Text: `#1d1d1f` (Dark Gray)
- Secondary Text: `#86868b` (Medium Gray)
- Background: `#ffffff` (White)
- Light Background: `#f5f5f7` (Light Gray)

### 8. Data Folder

The `data/` folder is for:
- Static data files
- Mock data for development
- Constants and configuration
- Seed data

### 9. Import Aliases

Use the `@/` alias for imports:
```typescript
import { useBundleStore } from '@/stores/bundle'
import type { Bundle } from '@/types/bundle'
import { bundlesApi } from '@/api/bundles'
```

## Development Guidelines

### 1. Component Development

- Use Composition API with `<script setup>`
- Keep components focused and single-purpose
- Extract reusable logic into composables
- Use TypeScript for type safety

### 2. Error Handling

- Handle errors in API calls
- Display user-friendly error messages
- Log errors for debugging
- Use try-catch blocks in async operations

### 3. Performance

- Lazy load route components
- Use computed properties for derived state
- Optimize images and assets
- Minimize bundle size

### 4. Accessibility

- Use semantic HTML
- Provide ARIA labels where needed
- Ensure keyboard navigation
- Maintain proper focus management

### 5. Testing (Future)

- Unit tests for stores and utilities
- Component tests for UI components
- Integration tests for API interactions
- E2E tests for critical user flows

## Code Style

- Use 2 spaces for indentation
- Use single quotes for strings
- Use semicolons
- Use trailing commas in multi-line objects/arrays
- Maximum line length: 100 characters

## Environment Variables

Create a `.env` file for environment-specific configuration:

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

## Git Workflow

- Branch naming: `feature/`, `fix/`, `refactor/`
- Commit messages: Use conventional commits
- Main branch: `main` or `zerohub`

## Future Considerations

- Authentication and user management
- Shopping cart functionality
- Payment integration
- Admin dashboard
- Search and filtering
- Product reviews and ratings
- Order management

## Resources

- [Vue 3 Documentation](https://vuejs.org/)
- [Pinia Documentation](https://pinia.vuejs.org/)
- [Vue Router Documentation](https://router.vuejs.org/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Vite Documentation](https://vitejs.dev/)


