# React Notes

Just some simple notes on using React.

Most people can ignore this, as there's nothing here that's not in a tutorial.
</br></br>


## ReactRouter

`import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';`
`import { NavLink } from 'react-router-dom';`
</br></br>


### BrowserRouter and Routes

Standard wrappers for routing.

```tsx
    <BrowserRouter>
      <Routes>
        {/* Routes within a parent layout */}
        <Route element={<ParentLayout />}>
          <Route path="/" element={<Home />} />
        </Route>

        {/* Routes outside the layout */}
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
```
</br></br>


`BrowserRouter` enables client-side routing.

`Routes` contains one or more routes
</br></br>


### Route

A route to a given location in the application.

**Args:**
- `path`: The URL to route to (commonly a relative path)
- `element`: The component that represents this element (should be imported at the top of the file)

Routes can be nested. These allow child components to be rendered within a consistent parent layout. This is commonly used where there is a sidebar, header, or dashboard shell.

When nested routes are used, the parent route uses the *layout* element.
</br></br>


### Outlet

This is a *placeholder* component. It tells a parent route (layout) where a child route should be rendered.

```tsx
    <div className="layout">
      <Sidebar />
      <main className="main-content">
        {/* Child route is rendered here */}
        <Outlet />
      </main>
    </div>
```
</br></br>


### Link and NavLink

`<Link>` enables client side navigation between routes without triggering a full page reload. It is effectively an `<a>` tag with `href`.

`<NavLink>` is a special version of `<Link>`. It is built specifically for navigation menus and sidebars.

NavLink knows which link is currently active, so it can highlight the currently active page in the navigation menu.

Both Link and NavLink can take extra props.
