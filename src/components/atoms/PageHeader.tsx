/**
 * @fileoverview Atom. A reusable header for pages.
 * @exports PageHeader
 */

import "./PageHeader.css";

interface PageHeaderProps {
  /** The title of the page */
  title: string;
  /** An optional description of the page */
  description?: string;
}

/**
 * A reusable header component for pages.
 *
 * @param title - The title of the page.
 * @param description - An optional description of the page.
 */
export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className="page-header">
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </header>
  );
}
