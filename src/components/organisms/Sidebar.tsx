/**
 * @fileoverview The sidebar, displayed on the left side of the page.
 * Contains navigation links to the different pages of the application.
 * @exports Sidebar
 */

import { useState, useRef, useEffect } from "react";
import { NavLink } from "react-router-dom";

import "./Sidebar.css";

// Variables
import { navItems } from "../../config/navigation.ts";
import { name } from "../../../package.json";

// Hooks
import { useIsMobile } from "../../hooks/useIsMobile.ts";

// Molecules
import { ThemeToggle } from "../molecules/ThemeToggle.tsx";

// Icons from Font Awesome 6 (react-icons/fa6)
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

/**
 * The sidebar component, displayed on the left side of the page.
 * Contains navigation links to the different pages of the application.
 * Collapsible, and can be toggled open or closed.
 */
export function Sidebar() {
  // Start collapsed on small screens, open on larger ones
  const isMobile = useIsMobile();
  const [isOpen, setIsOpen] = useState(!isMobile);

  /* Collapse or expand automatically when the screen crosses the breakpoint.
   * Done during render (not in an effect) by remembering the previous value:
   * React re-renders straight away, so the wrong layout is never painted
   */
  const [wasMobile, setWasMobile] = useState(isMobile);
  if (wasMobile !== isMobile) {
    setWasMobile(isMobile);
    setIsOpen(!isMobile);
  }

  // Close the nav bar on small screens after an event, like clicking a link
  const closeIfMobile = () => {
    if (isMobile) setIsOpen(false);
  };

  /* On small screens, the sidebar takes up too much of the screen.
   * If a user presses 'esc' or clicks away from the navbar, it should close.
   * Listeners are on the document, to catch events outside the navbar.
   */
  const sidebarRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isMobile || !isOpen) return;

    // PointerEvent catches mouse clicks, touchscreen, and pens
    const handlePointerDown = (e: PointerEvent) => {
      if (!sidebarRef.current?.contains(e.target as Node)) setIsOpen(false);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    // Cleanup: Event listeners are removed when the effect's conditions change
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobile, isOpen]);

  return (
    <>
      {/* Add a backdrop on small screens when the sidebar is open */}
      {isMobile && isOpen && <div className="sidebar-backdrop" />}

      {/* The sidebar container, separate from the main content */}
      <aside
        ref={sidebarRef}
        className={`sidebar ${isOpen ? "open" : "collapsed"}${isMobile ? " mobile" : ""}`}
      >
        {/* Header section */}
        <div className="sidebar-header">
          {isOpen && <span className="brand">{name}</span>}
          <button
            className="toggle-btn"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Sidebar"
            aria-expanded={isOpen ? "true" : "false"}
          >
            {isOpen ? <FaChevronLeft /> : <FaChevronRight />}
          </button>
        </div>

        {/* Navigation links */}
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              aria-label={item.path}
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              onClick={closeIfMobile}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <span className="nav-icon">
                <item.icon />
              </span>
              {isOpen && <span className="nav-text">{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Theme toggle button */}
        <ThemeToggle isOpen={isOpen} />
      </aside>
    </>
  );
}
