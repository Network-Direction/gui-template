/**
 * @fileoverview The sidebar, displayed on the left side of the page.
 * Contains navigation links to the different pages of the application.
 */

import { useState } from 'react';
import { NavLink } from 'react-router-dom';

import './Sidebar.css';

// Variables
import { navItems } from '../../config/navigation.ts';
import { APP_NAME } from '../../config/app.ts';

// Hooks
import { useIsMobile } from '../../hooks/useIsMobile.ts';

// Molecules
import { ThemeToggle } from '../molecules/ThemeToggle.tsx';

// Icons from Font Awesome 6 (react-icons/fa6)
import {
  FaChevronLeft,
  FaChevronRight,
} from 'react-icons/fa6';


/**
 * The sidebar component, displayed on the left side of the page.
 * Contains navigation links to the different pages of the application.
 * Collapsible, and can be toggled open or closed.
 */
export function Sidebar() {
  const isMobile = useIsMobile();

  // Start collapsed on small screens, open on larger ones
  const [isOpen, setIsOpen] = useState(!isMobile);

  // Collapse or expand automatically when the screen crosses the breakpoint.
  // Done during render (not in an effect) by remembering the previous value:
  // React re-renders straight away, so the wrong layout is never painted
  const [wasMobile, setWasMobile] = useState(isMobile);
  if (wasMobile !== isMobile) {
    setWasMobile(isMobile);
    setIsOpen(!isMobile);
  }

  // On small screens the open sidebar overlays the page, so close it after navigating
  const closeIfMobile = () => {
    if (isMobile) setIsOpen(false);
  };

  return (
    // The sidebar container, separate from the main content
    <aside
      className={`sidebar ${isOpen ? 'open' : 'collapsed'}${isMobile ? ' mobile' : ''}`}
    >
      {/* Header section */}
      <div className="sidebar-header">
        {isOpen && <span className="brand">{APP_NAME}</span>}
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
            aria-name={item.path}
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            onClick={closeIfMobile}
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            <span className="nav-icon"><item.icon /></span>
            {isOpen && <span className="nav-text">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Theme toggle button */}
      <ThemeToggle isOpen={isOpen} />
    </aside>
  );
}
