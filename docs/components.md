# Components and API

Reference for everything in `src/`. For the reasoning behind the structure, see [Architecture](architecture.md).

Optional props are marked with `?`.
</br></br>

---

## Atoms

### Badge

`components/atoms/Badge.tsx`. A small coloured label.

| Prop    | Type                                 | Notes           |
| ------- | ------------------------------------ | --------------- |
| `type`  | `'success' \| 'warning' \| 'danger'` | Sets the colour |
| `label` | `string`                             | Text shown      |

</br></br>

### CancelButton

`components/atoms/CancelButton.tsx`. A red (danger style) button that asks "Discard changes?" in a modal (using `useModal()`). What happens after the user confirms is still a placeholder.

| Prop          | Type     | Notes              |
| ------------- | -------- | ------------------ |
| `buttonLabel` | `string` | Text on the button |

</br></br>

### PageHeader

`components/atoms/PageHeader.tsx`. The `<h1>` and optional description at the top of a page.

| Prop           | Type     |
| -------------- | -------- |
| `title`        | `string` |
| `description?` | `string` |

</br></br>

---

## Molecules

### TextField

A labelled text input. Used by `FormTemplate` and `SubmitTemplate`.

| Prop            | Type     | Notes                                                                                                     |
| --------------- | -------- | --------------------------------------------------------------------------------------------------------- |
| `label`         | `string` | Label text                                                                                                |
| `name`          | `string` | The input's `id` and the label's `htmlFor`, and the React `key` in templates, so keep it unique on a page |
| `type?`         | `string` | Input type. Default `"text"` (use `"password"` etc.)                                                      |
| `placeholder?`  | `string` | Hint text shown in the empty input                                                                        |
| `autoComplete?` | `string` | Browser autofill hint, such as `"username"` or `"current-password"`                                       |

</br></br>

### DropDown

A labelled `<select>`.

| Prop          | Type       | Notes                            |
| ------------- | ---------- | -------------------------------- |
| `label`       | `string`   |                                  |
| `name`        | `string`   | `id` / `htmlFor`, and unique key |
| `placeholder` | `string`   | Disabled first option            |
| `options`     | `string[]` | Selectable values                |

</br></br>

### ToggleRow

A checkbox with a description, for on/off settings.

| Prop            | Type            | Notes                                                                                        |
| --------------- | --------------- | -------------------------------------------------------------------------------------------- |
| `label`         | `string`        | Bold text above the description                                                              |
| `name`          | `string`        | The checkbox's form name, and the React `key` in `FormTemplate`, so keep it unique on a page |
| `description`   | `string`        |                                                                                              |
| `defaultState?` | `'on' \| 'off'` | Default `'on'`                                                                               |

</br></br>

### StatusCard

A card showing one status value.

| Prop     | Type         |
| -------- | ------------ |
| `title`  | `string`     |
| `value`  | `string`     |
| `badge?` | `BadgeProps` |

</br></br>

### ActivityRow

A table row (`<tr>`) for an event. Must be placed inside a table.

| Prop     | Type         |
| -------- | ------------ |
| `event`  | `string`     |
| `time`   | `string`     |
| `status` | `BadgeProps` |

</br></br>

### FormButtons

Save (submit) and Cancel buttons. Cancel is a `CancelButton`, which opens a confirmation modal. No props.
</br></br>

### ThemeToggle

Sidebar button that switches theme using `useTheme()`.

| Prop     | Type      | Notes                                                    |
| -------- | --------- | -------------------------------------------------------- |
| `isOpen` | `boolean` | Whether the sidebar is expanded (shows text label if so) |

</br></br>

### Toast

One notification. Dismisses itself after a delay from `config/toast.ts`, or when closed. You shouldn't render this directly, use `useToast()`.
</br></br>

### Modal

A confirmation dialog built on the native `<dialog>` element. Opened by `useModal()`, not rendered directly. Escape and the buttons all resolve the promise.

| Prop               | Type                           | Notes                        |
| ------------------ | ------------------------------ | ---------------------------- |
| `title`, `message` | `string`                       |                              |
| `confirmLabel?`    | `string`                       | Default `"Confirm"`          |
| `cancelLabel?`     | `string`                       | Default `"Cancel"`           |
| `variant?`         | `'default' \| 'danger'`        | Changes the icon and styling |
| `onDismiss`        | `(confirmed: boolean) => void` | Supplied by the provider     |

</br></br>

---

## Organisms

### Sidebar

The navigation. Reads items from `config/navigation.ts`, holds its own open/closed state, and collapses at the mobile breakpoint (using `useIsMobile()`). No props. The brand text is `APP_NAME` from `config/app.ts`.
</br></br>

### StatusGrid

A responsive grid of `StatusCard`s.

| Prop          | Type                |
| ------------- | ------------------- |
| `statusCards` | `StatusCardProps[]` |

</br></br>

### StatusTable

A titled table of `ActivityRow`s.

| Prop    | Type                 |
| ------- | -------------------- |
| `title` | `string`             |
| `rows`  | `ActivityRowProps[]` |

</br></br>

### InfoCard

A card with a subheading and paragraphs.

| Prop         | Type                                      | Notes                            |
| ------------ | ----------------------------------------- | -------------------------------- |
| `subheading` | `string`                                  |                                  |
| `contents`   | `{ text: string; secondary?: boolean }[]` | `secondary` makes the text muted |

</br></br>

### ToastContainer

Renders the active toasts in a screen corner, and spans the width on mobile. Rendered by `ToastProvider`.
</br></br>

---

## Templates

### MainLayout

The sidebar plus an `<Outlet />` for the current page. Used as a parent route in `App.tsx`.
</br></br>

### InfoTemplate

A read-only page made of any mix of sections.

| Prop          | Type            |
| ------------- | --------------- |
| `title`       | `string`        |
| `description` | `string`        |
| `entries`     | `ContentType[]` |

</br></br>

Each entry has a `kind`:

| `kind`    | Extra props              | Renders       |
| --------- | ------------------------ | ------------- |
| `"info"`  | `subheading`, `contents` | `InfoCard`    |
| `"grid"`  | `statusCards`            | `StatusGrid`  |
| `"table"` | `title`, `rows`          | `StatusTable` |

</br></br>

### FormTemplate

A settings-style page. One `<form>`, so one Save and Cancel for the page. Save currently shows a "Changes saved" toast, with a `@todo` for real saving.

| Prop          | Type                                               |
| ------------- | -------------------------------------------------- |
| `title`       | `string`                                           |
| `description` | `string`                                           |
| `cards`       | `{ subheading?: string; fields: FieldConfig[] }[]` |

</br></br>

Each field has a `kind` plus that component's own props:

| `kind`       | Props from  |
| ------------ | ----------- |
| `"text"`     | `TextField` |
| `"dropdown"` | `DropDown`  |
| `"toggle"`   | `ToggleRow` |

</br></br>

### SubmitTemplate

A single centred card form, for login and similar. Submit has a `@todo` for sending the values. Cancel goes back to the previous page, or to the home page if the form was the first page opened.

| Prop           | Type                                   |
| -------------- | -------------------------------------- |
| `title`        | `string`                               |
| `description?` | `string`                               |
| `textFields`   | `TextFieldProps[]`                     |
| `submitLabel`  | `string`                               |
| `cancelLabel?` | `string` (no cancel button if omitted) |

</br></br>

---

## Pages

`Home`, `About`, `Settings` and `Login` are dummy pages. Each just renders a template with data (see [Quick Start](quick-start.md#3-add-a-page-and-a-nav-item) for adding your own).

| Page            | Route         | Purpose                                                     |
| --------------- | ------------- | ----------------------------------------------------------- |
| `NotFound`      | `*`           | 404 page, for any path that doesn't match a route           |
| `Forbidden`     | `/forbidden`  | 403 page, for when the user isn't allowed to see something  |
| `ComponentTest` | `/components` | A page to try out components by hand, such as toasts/modals |

</br></br>

---

## Contexts and hooks

### Theme: `useTheme()`

```ts
const { theme, toggleTheme } = useTheme();
// theme: 'light' | 'dark'
```

The provider sets `data-theme` on `<html>` and saves the choice in `localStorage` under the key `theme`. Until a choice is saved, it follows the system setting, including changes while the app is open. It also keeps the browser's `theme-color` in step with the page.
</br></br>

### Toast: `useToast()`

```ts
const toast = useToast();
toast.success("Saved");
toast.error("Failed");
toast.info("Heads up");
```

Each takes a message string and returns nothing.
</br></br>

### Modal: `useModal()`

```ts
const modal = useModal();
const confirmed: boolean = await modal.confirm({
  title, message, confirmLabel?, cancelLabel?, variant?
});
```

All three hooks throw if called outside their provider.
</br></br>

### Screen size: `useIsMobile()`

```ts
const isMobile = useIsMobile();
```

Returns `true` when the screen matches `MOBILE_QUERY`, and re-renders the component when that changes. It needs no provider. Add a `mobile` class when true, and target it from CSS.
</br></br>

---

## Config

| File                   | Exports                                      | Purpose                                                                       |
| ---------------------- | -------------------------------------------- | ----------------------------------------------------------------------------- |
| `config/app.ts`        | `APP_NAME`, `APP_DESCRIPTION`, `APP_VERSION` | Shown in the sidebar and on the About page                                    |
| `config/navigation.ts` | `navItems`                                   | `{ label, path, icon }` entries for the sidebar                               |
| `config/responsive.ts` | `MOBILE_QUERY`                               | The single definition of the small-screen breakpoint. Read by `useIsMobile()` |
| `config/toast.ts`      | `DISMISS_AFTER_MS`, `MAX_TOASTS`             | Time on screen per variant, and maximum shown at once                         |

</br></br>

---

## Global CSS

| File                | Contents                                                                                                                               |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `styles/themes.css` | Colour, spacing and shadow variables for light and dark                                                                                |
| `styles/reset.css`  | Removes browser default styles, so every browser starts from the same base                                                             |
| `styles/styles.css` | Base styles and shared classes: `.page`, `.page-center`, `.stack`, `.card`, `.field`, `.input`, `.select`, `.text-muted`, `.auth-card` |
|                     | Buttons: `.btn`, `.btn-secondary`, `.btn-danger`, `.btn-block`, and `.button-row` to lay out a group of buttons                        |
