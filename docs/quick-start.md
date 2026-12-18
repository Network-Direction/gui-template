# Quick Start

Get the template running, then make it yours.
</br></br>

> [!NOTE]
> If you are using AI, such as copilot or claude, give it instructions to read the style-guide.md file.
> </br></br>

## 1. Run it

Requires Node.js 20.19+ or 22.12+. `npm install` also installs Vite, which shows changes in real time.

```bash
npm install
npm run dev
```

The app opens at <http://localhost:3000>. Edits appear in the browser straight away.

Other commands: `npm run build` (production build into `dist/`), `npm run preview` (serve that build), `npm run lint`.

> [!NOTE]
> `npm run dev` is for development only.
> For production, run `npm run build`, then serve the `dist/` folder with a static web server, such as nginx.
> You don't need to replace Vite. Its build step creates the production files.
> </br></br>

## 2. Rename the app

The name appears in a few places. The sidebar and About page read from one config file, but the browser files below are separate.

| What               | Where                                                               |
| ------------------ | ------------------------------------------------------------------- |
| Sidebar and About  | `APP_NAME`, `APP_DESCRIPTION`, `APP_VERSION` in `src/config/app.ts` |
| Package name       | `name` and `version` in `package.json`                              |
| Browser tab title  | `<title>` in `index.html`                                           |
| Installed-app name | `name` and `short_name` in `public/site.webmanifest`                |
| Icons              | Replace the images in `public/` (keep the same file names)          |
| Browser UI colour  | `theme-color` in `index.html` and `public/site.webmanifest`         |

</br></br>

## 3. Add a page and a nav item

Adding a page takes three steps.

**a) Create the page.** Pages are thin: they pick a template and pass it data. Create `src/components/pages/Devices.tsx`:

```tsx
import { InfoTemplate } from "../templates/InfoTemplate";

export function Devices() {
  return (
    <InfoTemplate
      title="Devices"
      description="Everything connected to this unit."
      entries={[
        {
          kind: "info",
          subheading: "Main unit",
          contents: [
            { text: "Serial 12345" },
            { text: "Firmware 1.0.2", secondary: true },
          ],
        },
      ]}
    />
  );
}
```

</br></br>

Pick the template that suits the page:

| Template         | Use it for                                             | `kind` values / props        |
| ---------------- | ------------------------------------------------------ | ---------------------------- |
| `InfoTemplate`   | Read-only information, status                          | `info`, `grid`, `table`      |
| `FormTemplate`   | Settings, configuration (one Save/Cancel for the page) | `text`, `dropdown`, `toggle` |
| `SubmitTemplate` | A single centred form, such as login                   | `textFields`, `submitLabel`  |

</br></br>

> [!NOTE]
> If you know what you're doing, feel free to create your own templates!
> </br></br>

**b) Add the route** in `src/App.tsx`. Put it inside the `MainLayout` route to get the sidebar:

```tsx
<Route path="/devices" element={<Devices />} />
```

</br></br>

**c) Add the nav item** in `src/config/navigation.ts`. Icons come from `react-icons/fa6`:

```ts
import { FaServer } from 'react-icons/fa6';

{ label: 'Devices', path: '/devices', icon: FaServer },
```

The sidebar builds itself from that list, so there's nothing else to edit.
</br></br>

## 4. Show a toast

Toasts are small, self-dismissing messages. Call `useToast()` at the top of a component:

```tsx
import { useToast } from "../../hooks/useToast";

function SaveExample() {
  const toast = useToast();

  const save = async () => {
    try {
      // ... call your device or API
      toast.success("Changes saved");
    } catch {
      toast.error("Could not save");
    }
  };

  return (
    <button className="btn" onClick={save}>
      Save
    </button>
  );
}
```

`toast.info()` also exists. Timings and the maximum on screen are in `src/config/toast.ts`.
</br></br>

## 5. Ask for confirmation with a modal

`useModal().confirm()` returns a promise, so you can `await` the answer:

```tsx
import { useModal } from "../../hooks/useModal";

function DeleteExample() {
  const modal = useModal();

  const remove = async () => {
    const confirmed = await modal.confirm({
      title: "Delete device?",
      message: "This cannot be undone.",
      confirmLabel: "Delete", // optional
      cancelLabel: "Keep", // optional
      variant: "danger", // optional: 'default' or 'danger'
    });

    if (confirmed) {
      // ... do the delete
    }
  };

  return (
    <button className="btn btn-danger" onClick={remove}>
      Delete
    </button>
  );
}
```

It resolves to `true` if the user confirms, and `false` if they cancel or close it.
</br></br>

## 6. Change the colours

Colours are CSS variables in `src/styles/themes.css`. Light values are in `:root`, dark overrides are in `[data-theme='dark']`. Change `--accent` in both blocks to re-brand the app.

Always check both themes after a change.
</br></br>

## Where next?

- [Architecture](architecture.md) to understand why things are laid out this way
- [Components and API](components.md) for props and options
