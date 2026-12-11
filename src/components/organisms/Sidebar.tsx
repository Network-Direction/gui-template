import { useState } from 'react';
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

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="layout">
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
            <a key={item.path} href={item.path} className="nav-link">
              <span className="nav-icon">{item.icon}</span>
              {isOpen && <span className="nav-text">{item.label}</span>}
            </a>
          ))}
        </nav>
      </aside>

      <main className="main-content">
        <h1>Main Page Content</h1>
        <p>Your routed pages render here.</p>
      </main>
    </div>
  );
}
