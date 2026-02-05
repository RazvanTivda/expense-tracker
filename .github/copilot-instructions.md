# AI Coding Agent Instructions for cvProject

## Project Overview
This is a **React + Vite CV project** - a minimal React application template using Vite as the build tool with SWC for Fast Refresh. The project structure follows Vite conventions with component-based architecture in React 19.

**Key Technologies:**
- React 19.2.0 with React DOM
- Vite 7.2.4 (build tool with HMR)
- SWC transpiler (`@vitejs/plugin-react-swc`) for fast builds
- ESLint 9 with React-specific rules

## Architecture & File Structure

### Entry Point
- [index.html](index.html) - Root HTML with single `<div id="root">` mounting point
- [src/main.jsx](src/main.jsx) - React app initialization using `createRoot()` with StrictMode
- [src/App.jsx](src/App.jsx) - Main application component (currently a demo counter)

### Styling
- [src/index.css](src/index.css) - Global styles (CSS variables, typography, button base styles)
- [src/App.css](src/App.css) - Component-specific styles
- **Pattern:** CSS modules not used; standard CSS with class-based styling

### Build Configuration
- [vite.config.js](vite.config.js) - Minimal Vite config with React SWC plugin (no custom aliases or server config needed)
- [eslint.config.js](eslint.config.js) - Flat ESLint config with React hooks + refresh rules

## Development Workflows

### Local Development
```bash
npm run dev      # Start Vite dev server with HMR on localhost:5173
npm run build    # Optimize production build to /dist
npm run preview  # Preview production build locally
npm run lint     # Check ESLint violations
```

### Code Quality Standards
- **ESLint Rules:** 
  - `no-unused-vars` configured to ignore PascalCase variables (component names)
  - Enforces React Hooks rules (`react-hooks/exhaustive-deps`)
  - React Refresh warnings for invalid component patterns
- **No TypeScript** - JavaScript project; type checking optional via JSDoc if needed

## Component Patterns

### React Component Structure
- Functional components with hooks (useState, useEffect, etc.)
- Default exports for page/route components
- Components imported as `import ComponentName from './ComponentName.jsx'`

### State Management
- **Current:** Local component state only (useState)
- **Pattern:** Props for data passing between components
- No external state library (Redux, Zustand, etc.)

### Assets
- Static assets in [src/assets/](src/assets/) (imported via relative paths)
- Public assets in [public/](public/) (referenced as `/filename` in HTML/JSX)

## Integration Points & External Dependencies
- **React DOM:** Uses `createRoot()` for mounting (React 18+)
- **No Backend Integration:** Currently a pure frontend template
- **No API Client:** Add fetch/axios calls directly in components or custom hooks when needed
- **HMR:** Automatic with Vite - edits to `.jsx` and `.css` reflect instantly without full page reload

## Key Constraints & Patterns
1. **SWC Transpiler:** React Compiler not compatible; stick with SWC setup
2. **No Build Aliases:** Import paths are relative (e.g., `./components/Header.jsx`)
3. **CSS Scoping:** No CSS-in-JS or modules; use class names and nest them in App.css/index.css carefully
4. **Entry Point Immutable:** main.jsx and index.html are fixed; add features to App.jsx
5. **ESLint Override:** Override rules in eslint.config.js within the rules object only

## Common Tasks & Guidance
- **Adding a new page:** Create `.jsx` file in src/, add state/JSX, import in App.jsx
- **Styling:** Add classes to HTML, define in corresponding `.css` file
- **Debugging HMR issues:** Clear browser cache; restart `npm run dev` if component errors prevent reload
- **Linting errors:** Run `npm run lint` and check eslint.config.js for rule configuration
