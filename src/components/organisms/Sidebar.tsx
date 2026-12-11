import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';
import './Sidebar.css';

interface NavItem {
  label: string;
  path: string;
  icon: string;
}

const navItems: NavItem[] = [
  { label: 'Home', path: '/', icon: '🏠' },
  { label: 'About', path: '/about', icon: 'ℹ️' },
  { label: 'Settings', path: '/settings', icon: '⚙️' },
  { label: 'Login', path: '/login', icon: '🔑' },
];

const MOBILE_QUERY = '(max-width: 768px)';

export function Sidebar() {
  // Start collapsed on small screens, open on larger ones
  const [isOpen, setIsOpen] = useState(() => !window.matchMedia(MOBILE_QUERY).matches);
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
    <aside className={`sidebar ${isOpen ? 'open' : 'collapsed'}`}>
      <div className="sidebar-header">
        {isOpen && <span className="brand">MyApp</span>}
        <button
          className="toggle-btn"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Sidebar"
        >
          {isOpen ? '◀' : '▶'}
        </button>
      </div>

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
            <span className="nav-icon">{item.icon}</span>
            {isOpen && <span className="nav-text">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <button
        className="nav-link theme-toggle"
        onClick={toggleTheme}
        aria-label="Toggle Theme"
      >
        <span className="nav-icon">{theme === 'light' ? '🌞' : '🌜'}</span>
        {isOpen && <span className="nav-text">{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>}
      </button>
    </aside>
  );
}
