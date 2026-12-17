# Web GUI Template

A web interface template for controlling a device or a cloud service.

Use this template as a starting point for your own apps, rather than building from scratch.

Built with React, TypeScript and Vite. The pages are dummies, so you can replace them with your own.
</br></br>

## Features

- Responsive design (the sidebar collapses on small screens)
- Collapsible sidebar for navigation
- Light and dark mode (defaults to the system setting, and remembers your choice)
- Toast notifications (`success`, `error`, `info`)
- Confirmation modals (`await`-able, with a danger style)
- Data-driven page templates, so a new page is mostly configuration
- Dummy pages:
  - Home page
  - About page
  - Settings page
  - Login screen
    </br></br>

## Requirements

Requires Node.js.

```bash
npm install
npm run dev
```

This starts the dev server on port 3000 and opens your browser.

For the full walkthrough (rename the app, add a page, use toasts and modals), see the [Quick Start guide](docs/quick-start.md).
</br></br>

## Scripts

| Command           | Purpose                                        |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Dev server on port 3000, with hot reload       |
| `npm run build`   | Type-checks (`tsc -b`), then builds to `dist/` |
| `npm run preview` | Serves the production build locally            |
| `npm run lint`    | Runs ESLint                                    |
| </br></br>        |

## Project layout

```
src/
  components/   atoms, molecules, organisms, templates, pages
  config/       app name, navigation, breakpoints, toast settings
  context/      theme, toast and modal providers
  hooks/        useTheme, useToast, useModal, useIsMobile
  styles/       global CSS (themes, buttons, shared classes)
public/         favicons, web manifest, theme-init.js
docs/           documentation
```

Components follow the atom, molecule, organism, template, page style. Component CSS sits alongside its `tsx` file. Global CSS is in `src/styles`.
</br></br>

## Documentation

| Document                                  | Contents                                                                      |
| ----------------------------------------- | ----------------------------------------------------------------------------- |
| [Quick Start](docs/quick-start.md)        | Get running, rename the app, add a page, use toasts and modals                |
| [Architecture](docs/architecture.md)      | How the app works, folder structure, and why things are done the way they are |
| [Components and API](docs/components.md)  | Reference for each component, context, hook and config file                   |
| [React Notes](docs/react_notes.md)        | Short notes on the React features used                                        |
| [TSX Comment Style](docs/tsx_comments.md) | Comment conventions for `ts` and `tsx` files                                  |
