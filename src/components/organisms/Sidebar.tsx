/**
 * @fileoverview The sidebar, displayed on the left side of the page.
 * Contains navigation links to the different pages of the application.
 */

import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';

// Icons from Font Awesome 6 (react-icons/fa6)
import type { IconType } from 'react-icons';
import {
  FaChevronLeft,
  FaChevronRight,
  FaCircleInfo,
  FaGear,
  FaHouse,
  FaMoon,
  FaRightToBracket,
  FaSun,
} from 'react-icons/fa6';

// Custom hooks
import { useTheme } from '../../hooks/useTheme';

// Custom styles
import './Sidebar.css';

// The type structure for a navigation item
interface NavItem {
  label: string;
  path: string;
  icon: IconType;
}

// The navigation items to load
const navItems: NavItem[] = [
  { label: 'Home', path: '/', icon: FaHouse },
  { label: 'About', path: '/about', icon: FaCircleInfo },
  { label: 'Settings', path: '/settings', icon: FaGear },
  { label: 'Login', path: '/login', icon: FaRightToBracket },
];

// Define a small screen (responsive design)
const MOBILE_QUERY = '(max-width: 768px)';

/**
 * The sidebar component, displayed on the left side of the page.
 * Contains navigation links to the different pages of the application.
 * Collapsible on small screens, and can be toggled open or closed.
 */
export function Sidebar() {
  // Start collapsed on small screens, open on larger ones
  const [isOpen, setIsOpen] = useState(() => !window.matchMedia(MOBILE_QUERY).matches);
  
  // Set the light/dark theme and toggle function from the custom hook
  const { theme, toggleTheme } = useTheme();

  // Collapse or expand automatically when the screen crosses the breakpoint
  useEffect(() => {
    const mql = window.matchMedia(MOBILE_QUERY);
    const onChange = (e: MediaQueryListEvent) => setIsOpen(!e.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  // On small screens the open sidebar overlays the page, so close it after navigating
  const closeIfMobile = () => {
    if (window.matchMedia(MOBILE_QUERY).matches) setIsOpen(false);
  };

  return (
    // The sidebar container, separate from the main content
    <aside className={`sidebar ${isOpen ? 'open' : 'collapsed'}`}>
      {/* Header section */}
      <div className="sidebar-header">
        {isOpen && <span className="brand">MyApp</span>}
        <button
          className="toggle-btn"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Sidebar"
        >
          {isOpen ? <FaChevronLeft /> : <FaChevronRight />}
        </button>
      </div>

      {/* Navigation links */}
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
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
      <button
        className="nav-link theme-toggle"
        onClick={toggleTheme}
        aria-label="Toggle Theme"
      >
        <span className="nav-icon">{theme === 'light' ? <FaSun /> : <FaMoon />}</span>
        {isOpen && <span className="nav-text">{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>}
      </button>
    </aside>
  );
}
