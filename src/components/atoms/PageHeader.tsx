/**
 * Atom
 * A reusable header component for pages.
 * @exports PageHeader
 */

import './PageHeader.css'

interface HeaderProps {
    title: string;
    description?: string;
}


/**
 * A reusable header component for pages.
 * 
 * @param props.title - The title of the page.
 * @param props.description - An optional description of the page.
 */
export function PageHeader({ title, description }: HeaderProps) {
    return (
        <header className="page-header">
            <h1>{title}</h1>
            {description && <p>{description}</p>}
        </header>
    );
};
