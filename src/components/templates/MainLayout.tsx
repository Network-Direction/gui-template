/**
 * @fileoverview Main layout template
 * Defines the layout for the main app
 * Separate to the sidebar (<aside />)
 * @exports MainLayout
 */

import './MainLayout.css';

import { Outlet } from 'react-router-dom';

// Organisms
import { Sidebar } from '../organisms/Sidebar';


/**
 * A template to control the main layout of the project
 */
export function MainLayout() {
  return (
    <div className="layout">
      <Sidebar />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
