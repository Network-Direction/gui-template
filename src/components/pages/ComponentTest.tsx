/**
 * @fileoverview The 'Component Test' page component
 * A place to try out components by hand, such as toasts and modals.
 * @exports ComponentTest
 */

import { PageHeader } from "../atoms/PageHeader";
import { useToast } from "../../hooks/useToast";
import { useModal } from "../../hooks/useModal";
import type { ModalVariant } from "../../context/modalContextObjects";

/**
 * A page for testing components.
 * Each group of components is in its own card.
 */
export function ComponentTest() {
  const toast = useToast();
  const modal = useModal();

  /**
   * Opens a test modal, then shows a toast saying how it was closed.
   * This checks the modal's promise resolves, as well as the modal opening.
   *
   * @param variant - The modal style to test ('default' or 'danger')
   */
  const openTestModal = async (variant: ModalVariant) => {
    const confirmed = await modal.confirm({
      title: `Test ${variant} modal`,
      message: "Confirm, cancel, press Escape, or click outside to close.",
      variant,
    });

    toast.info(
      confirmed ? "Modal was confirmed" : "Modal was cancelled or closed",
    );
  };

  return (
    <div className="page stack">
      <PageHeader
        title="Component Test"
        description="Try out components and check how they look in each theme"
      />

      <div className="card">
        <h2>Toasts</h2>
        <div className="button-row">
          <button
            className="btn btn-secondary"
            type="button"
            onClick={() => toast.success("This is a success toast")}
          >
            Success
          </button>
          <button
            className="btn btn-secondary"
            type="button"
            onClick={() => toast.info("This is an info toast")}
          >
            Info
          </button>
          <button
            className="btn btn-secondary"
            type="button"
            onClick={() => toast.error("This is an error toast")}
          >
            Error
          </button>
        </div>
      </div>

      <div className="card">
        <h2>Modals</h2>
        <div className="button-row">
          <button
            className="btn btn-secondary"
            type="button"
            onClick={() => openTestModal("default")}
          >
            Default
          </button>
          <button
            className="btn btn-secondary"
            type="button"
            onClick={() => openTestModal("danger")}
          >
            Danger
          </button>
        </div>
      </div>
    </div>
  );
}
