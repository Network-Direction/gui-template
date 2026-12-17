# Style Guide

The way everything should be formatted.

> [!NOTE]
> Readable code is preferred to using comments.

## Comments

Code should make sense by its flow. Use comments to explain **why** something has been done, not **what** the code does.

When a workaround is needed (for example, something for a specific browser), use a single line comment.

### Top of File

#### TS and TSX

Use the `@fileoverview` JSDoc to provide a brief description of the file. Place this as the first line in a multiline comment. Additional lines can provide more detail.

Component files start the description with their atomic level (`Atom`, `Molecule`, `Organism`, `Template` or `Page`), so they're easily recognisable when opened. Other files (hooks, context, config) don't need a level.

Add `@exports` for all explicit exports. In config files, add a short description after the name.

```ts
/**
 * @fileoverview Atom. Badges, such as status indicators or labels, used to highlight information.
 * @exports BadgeProps
 * @exports Badge
 */
```

```ts
/**
 * @fileoverview Variables used with the responsive design
 *
 * @exports MOBILE_QUERY - The media query string for small screens.
 */
```

#### CSS

No top of file comment is necessary, especially when a CSS file sits beside a component.

A top of file comment may be used if it assists understanding, such as for file in `/styles`.

Separate sections of a CSS file with a banner comment:

```css
/* =========================================
   PAGE HEADER
   ========================================= */
```

### Functions

Use explicit function exports rather than default exports.

Function comments are multiline, and include a brief description of the function at the top. `@param` and `@return` may be useful, but omit if not needed.

Do not include `@returns` for every standard react/html object, as it is clear what these are for.

When a prop is an object or a list, document its fields with a path. Use `[]` only for arrays:

```ts
/**
 * @param badge.type - The type of the badge (a single object)
 * @param rows[].status.type - The type of each row's badge (an array of objects)
 */
```

### Grouping Imports

When a file has several groups of imports, label each group with a single line comment:

```ts
// Icons from Font Awesome 6 (react-icons/fa6)
import { FaMoon, FaSun } from "react-icons/fa6";

// Custom hooks
import { useTheme } from "../../hooks/useTheme";
```

Common labels are `// Pages`, `// Templates`, `// Organisms`, `// Import context` and `// Import config (variables)`.

## Imports

Named imports are preferred to default imports. For example `import { Something } from ...`

Imports do not need the `.ts` or `.tsx` extension.

Import types inline with the `type` keyword. For example `import { Badge, type BadgeProps } from "../atoms/Badge";`

A component imports its own CSS file. For example `import "./Badge.css";`

## Tabs

TS and TSX files should use two spaces for tabs.

## Types

`useRef` should always include a type. For example `useRef<number>`

Interfaces and types should include comments within, to help with IDE hints. Use a `/** */` comment on each field.

A component's props are an interface named after the component, such as `BadgeProps`. Export it when other components build on it.

When a template accepts a mix of components, use a union tagged with `kind`, and pick the component with a `switch`:

```ts
type FieldConfig =
  (TextFieldProps & { kind: "text" }) | (DropDownProps & { kind: "dropdown" });
```

## Variables and Functions

Variable and function names should be understandable without comments to explain them. Clear names are always preferred to comments.

Prefer `let` and `const` over `var`.

Constants in `src/config/` use `UPPER_SNAKE_CASE`, such as `APP_NAME` and `MAX_TOASTS`. Lists of data, such as `navItems`, use `camelCase`.

## Files and Folders

One component per file. The file is named after the component, in `PascalCase`, such as `StatusCard.tsx`.

Component CSS sits beside the component, with the same name, such as `StatusCard.css`.

Hooks start with `use`, such as `useToast.ts`, and live in `src/hooks/`.

Context objects (types and `createContext()`) live in their own file, separate from the provider, so fast refresh keeps working.

Icons come from `react-icons/fa6` (Font Awesome 6).

## CSS

Use the variables from `themes.css`. Don't hard-code colours. Check any change in both light and dark themes.

For mobile styling, add a `mobile` class with `useIsMobile()` and target that class. Don't use `@media` for the app breakpoint.

## Additional JSDoc

For external references, use `@see`.

When there is future work, use `@todo`. Avoid unnecessary `@todo` comments.
