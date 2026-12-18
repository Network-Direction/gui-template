# Architecture

How the app is put together, and why.

The template is meant as a base for interfaces to a device or cloud service. The aim is that adding a page means writing data, not layout code.
</br></br>

## Technology

| Tool                         | Role                                                                                                                  |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| React 19                     | UI                                                                                                                    |
| TypeScript                   | Type checking, and documentation through types                                                                        |
| Vite                         | Dev server and build                                                                                                  |
| React Router                 | Client-side routing (`BrowserRouter`)                                                                                 |
| react-icons (Font Awesome 6) | Icons                                                                                                                 |
| React Compiler               | Set up in `vite.config.ts` via Babel. It memoises automatically, so components rarely need `useMemo` or `useCallback` |

There is no state library and no CSS framework. Shared state uses React context, and styling is plain CSS with variables.
</br></br>

## Folder structure

```
gui-template/
├─ index.html              Entry HTML. Meta tags, icons, theme-init script
├─ public/                 Served as-is: favicons, site.webmanifest, theme-init.js
├─ docs/                   Documentation
└─ src/
   ├─ main.tsx             Entry point. Imports global CSS, wraps App in providers
   ├─ App.tsx              Route table
   ├─ components/
   │  ├─ atoms/            Smallest pieces: Badge, CancelButton, PageHeader
   │  ├─ molecules/        Small groups: TextField, DropDown, ToggleRow, StatusCard,
   │  │                    ActivityRow, FormButtons, ThemeToggle, Toast, Modal
   │  ├─ organisms/        Larger sections: Sidebar, StatusGrid, StatusTable, InfoCard,
   │  │                    ToastContainer
   │  ├─ templates/        Page layouts: MainLayout, InfoTemplate, FormTemplate, SubmitTemplate
   │  └─ pages/            Home, About, Settings, Login, ComponentTest,
   │                       NotFound (404), Forbidden (403)
   ├─ config/              Constants and data (no components)
   ├─ context/             Providers and context objects
   ├─ hooks/               Hooks: the context readers, and useIsMobile
   └─ styles/              Global CSS
```

</br></br>

## Atomic design

Components are grouped by how much they contain, not by what they do.

| Level    | Rule of thumb                             | Example                           |
| -------- | ----------------------------------------- | --------------------------------- |
| Atom     | One element, no children components       | `Badge`                           |
| Molecule | A few atoms working together              | `StatusCard` (text and a `Badge`) |
| Organism | A section of a page, may hold state       | `Sidebar`                         |
| Template | A page layout with slots, no real content | `FormTemplate`                    |
| Page     | A template filled with real content       | `Settings`                        |

</br></br>

**Why:** it gives a clear answer to "where does this file go?", and it stops pages becoming large files of markup. Imports only go downwards (a page uses templates, a template uses organisms, and so on).

**Component CSS** lives next to its `tsx` file and is imported by that file. **Global CSS** (`src/styles`) holds the theme variables and shared classes (`.card`, `.btn`, `.field`, `.stack`).
</br></br>

## Pages are data

A page does not contain layout. It passes data to a template:

```tsx
<FormTemplate title="Settings" description="..." cards={[ { fields: [ { kind: "text", ... } ] } ]} />
```

Templates accept a list of items, each tagged with a `kind`. In TypeScript this is a _discriminated union_, for example:

```ts
type FieldConfig =
  (TextFieldProps & { kind: "text" }) | (DropDownProps & { kind: "dropdown" });
```

The template uses a `switch` on `kind` to choose the component, and TypeScript narrows the props for each case.

**Why:**

- A new page is about 20 lines.
- Layout and style stay consistent, because they only exist once.
- The data could later come from a device or an API, with the template unchanged.
- Adding a new kind of field is one change in the template. Inside each `case`, TypeScript checks that the props match that component.
  Note: TypeScript does not currently flag a `switch` that misses a `kind`. A missed one renders nothing. Enabling `noImplicitReturns` in `tsconfig.app.json` would make it an error.
  </br></br>

## Routing and layout

`App.tsx` defines two groups of routes:

```tsx
<Route element={<MainLayout />}>      {/* has the sidebar */}
  <Route path="/" element={<Home />} />
  ...
</Route>
<Route path="/login" element={<Login />} />   {/* full screen, no sidebar */}
```

`MainLayout` renders the `Sidebar` and an `<Outlet />`. React Router puts the matching child route in the outlet. Pages that need to be full screen, like login, sit outside the layout.

The last route inside the layout is `path="*"`, which matches anything not already matched, and shows the `NotFound` (404) page.

The sidebar items come from `config/navigation.ts`, so adding a nav entry doesn't touch the `Sidebar` component.
</br></br>

## Providers and state

`main.tsx` nests three providers around `<App />`:

```
ThemeProvider
  └─ ToastProvider
       └─ ModalProvider
            └─ App
```

Each provides a small API through context, and a hook for reading it:

| Feature | Provider           | Hook         | State                                |
| ------- | ------------------ | ------------ | ------------------------------------ |
| Theme   | `ThemeContext.tsx` | `useTheme()` | `theme` and `toggleTheme`            |
| Toasts  | `ToastContext.tsx` | `useToast()` | `success`, `error`, `info` functions |
| Modals  | `ModalContext.tsx` | `useModal()` | `confirm` function                   |

</br></br>

### Why context, objects and hooks are in separate files

Each context has three files, for example:

- `context/themeContextObject.ts` holds the types and `createContext()`
- `context/ThemeContext.tsx` holds the `ThemeProvider` component
- `hooks/useTheme.ts` holds the hook
  </br></br>

**Why:** Vite's fast refresh (hot reload that keeps state) only works on files that export components and nothing else. Keeping the context object out of the component file means edits don't force a full reload. The ESLint `react-refresh` rule enforces this.
</br></br>

### Why hooks throw outside a provider

The context default is `null`. `useToast()` and friends throw a clear error if the value is null, so a missing provider fails immediately with a useful message, not with a vague "cannot read property of null" later.
</br></br>

### Why the APIs expose functions, not state

Consumers of `useToast()` only get functions. The React Compiler memoises that object automatically (there's no `useMemo` in the provider), so a component that fires a toast doesn't re-render each time the list of toasts changes.
</br></br>

### Modal as a promise

`confirm()` returns a `Promise<boolean>`. The provider stores the promise's `resolve` function next to the modal's options, and calls it when the user clicks. That lets calling code read like a normal sequence:

```ts
const ok = await modal.confirm({ ... });
if (ok) { ... }
```

There is no callback or "modal open" state in the caller. Only one modal shows at a time.
</br></br>

### Toast lifecycle

The provider keeps an array of toasts and an incrementing id (in a `ref`, because changing it shouldn't re-render). Each `Toast` sets its own timer with `useEffect` and cleans it up on unmount. `MAX_TOASTS` caps the array by keeping only the newest. `ToastProvider` renders `ToastContainer` itself, so nobody needs to place it manually.
</br></br>

## Theming

Light and dark are done with CSS variables.

1. `themes.css` defines tokens (`--surface`, `--accent`, `--content-text` ...) in `:root` (light).
2. The same tokens are redefined under `[data-theme='dark']`.
3. Components only use the tokens, never fixed colours, so both themes work automatically.
4. `ThemeProvider` sets `data-theme` on `<html>` and saves the choice to `localStorage`. It also copies `--content-bg` into the `theme-color` meta tags, so the browser's own UI (such as the mobile address bar) matches the page.
   </br></br>

The initial theme is the saved choice, or else the system preference (`prefers-color-scheme`). Until the user picks a theme, `ThemeProvider` also follows the system preference if it changes while the app is open.
</br></br>

### Why `public/theme-init.js`

React loads after the page's first paint. Without help, a dark-mode user would see a light flash before React sets the theme.

`index.html` loads a tiny script in `<head>` that sets `data-theme` before anything is drawn. It's plain JS (not TS) because it's served directly, not built by Vite.

`ThemeProvider` pulls this value from the DOM.
</br></br>

### Rules for new CSS

- Use variables from `themes.css`. Don't hard-code colours.
- Test light and dark.
- Add any new colour as a token in both blocks.
  </br></br>

## Responsive design

The breakpoint is defined **once**, as `MOBILE_QUERY` in `config/responsive.ts` (768px).

CSS media queries can't read a JS constant, so the CSS doesn't use one. Instead:

1. `hooks/useIsMobile.ts` reports whether the screen matches `MOBILE_QUERY`. It uses `useSyncExternalStore`, React's hook for subscribing to something outside React (here, `matchMedia`).
2. Components that need mobile styling add a `mobile` class: `<aside className="sidebar mobile">`.
3. The CSS targets that class (`.sidebar.mobile { ... }`) rather than `@media`.
   </br></br>

**Why:** changing the breakpoint is a one-line edit. The class is added during render, so the first paint is already correct, with no flash.
</br></br>

Other notes:

- The sidebar starts collapsed on small screens, collapses or expands when the breakpoint is crossed, and closes itself after navigation on mobile (where it overlays the page).
- Other layout CSS uses relative sizing, so pages reflow without special cases.
- `Modal.css` has its own `30rem` query, which stacks the dialog's buttons when the dialog is narrow. That's about the dialog's size, not the app breakpoint. The dialog's width uses `min()`, so it never needs a query.
- To make a new component responsive, call `useIsMobile()` and add the `mobile` class.
  </br></br>

## Config folder

Anything that is a value you might tune lives in `src/config/`, as exported constants: app name, nav items, breakpoint, toast timings. This keeps magic numbers out of components, and means changing behaviour doesn't need component edits.
</br></br>

## Accessibility notes

- Toasts use `role="alert"` (errors) or `role="status"` (others), inside an `aria-live` container.
- Icon-only buttons have `aria-label`.
- Keyboard focus always shows an outline (`:focus-visible` in `reset.css`). The sidebar uses `--sidebar-focus` for it, as the accent is too faint on the dark sidebar in the light theme. Inputs and dropdowns also get a glow from `--focus-ring`.
  </br></br>

## Conventions

- Prefer `const` and `let`, never `var`.
- Formatting and comment style: [style-guide.md](style-guide.md).
- Dummy pages don't have real behaviour. Places to connect real code are marked with `@todo` comments (for example, saving in `FormTemplate`, submitting in `SubmitTemplate`, and cancelling in `CancelButton`).
  </br></br>

## Known gaps (it's a template)

- Form fields are uncontrolled and nothing is sent anywhere.
- There is no authentication or route protection. The Login page is a visual example.
- No test setup.
