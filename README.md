# ZeroHub

An ecommerce web application for selling bundles, built with Vue 3, TypeScript, Pinia, and Vue Router.

## Features

- 🛍️ Bundle browsing and detail pages
- 🎨 Minimal white theme inspired by Apple.com
- 📦 TypeScript API client for clean abstraction
- 🗂️ Pinia store for state management
- 🧭 Vue Router for navigation
- ⚡ Vite for fast development

## Tech Stack

- **Vue 3** - Progressive JavaScript framework
- **TypeScript** - Type-safe JavaScript
- **Pinia** - State management
- **Vue Router** - Client-side routing
- **Vite** - Build tool and dev server

## Project Structure

```
src/
├── api/              # API client and service abstractions
├── assets/           # Static assets (CSS, images, fonts)
├── components/       # Vue components
│   ├── common/       # Reusable common components
│   └── layout/       # Layout components
├── data/             # Static data, mock data, constants
├── router/           # Vue Router configuration
├── stores/           # Pinia stores
├── types/            # TypeScript type definitions
└── views/            # Route-level page components
```

For detailed architecture standards, see [ARCHITECTURE.md](./ARCHITECTURE.md).

## Getting Started

### Prerequisites

- Node.js ^20.19.0 or >=22.12.0
- npm

### Installation

```sh
npm install
```

### Development

Start the development server:

```sh
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

Build for production:

```sh
npm run build
```

### Preview

Preview the production build:

```sh
npm run preview
```

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:3000/api
```

## Architecture

This project follows a clean architecture pattern:

- **API Layer**: TypeScript-based API client with service abstractions
- **State Management**: Pinia stores for global state
- **Routing**: Vue Router with lazy-loaded components
- **Styling**: Minimal white theme with CSS variables

See [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed standards and conventions.

## Development Guidelines

- Use TypeScript for API-related code
- Follow the component organization structure
- Use Pinia stores for global state
- Keep components focused and reusable
- Follow the naming conventions outlined in ARCHITECTURE.md

## License

Private project - All rights reserved
