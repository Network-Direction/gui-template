/**
 * Organism
 * Holds the visible toast popups, stacked in a corner of the screen
 * @exports ToastContainer
 */

import type { ToastItem } from '../../context/toastContextObject';
import { Toast } from '../molecules/Toast';

import { useIsMobile } from '../../hooks/useIsMobile';
import './ToastContainer.css';


interface ToastContainerProps {
  toasts: ToastItem[];
  onDismiss: (id: number) => void;
}

/**
 * Renders every active toast.
 *
 * @param toasts - The toasts to show
 * @param onDismiss - Called with a toast's id when it should be removed
 */
export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  const isMobile = useIsMobile();

  return (
    // The live region stays in the page even when empty, so screen readers reliably announce new toasts
    <div className={`toast-container${isMobile ? ' mobile' : ''}`} aria-live="polite">
      {/* The id is the key, so React removes the right toast rather than reusing a neighbour */}
      {toasts.map(toast => (
        <Toast key={toast.id} {...toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
}
