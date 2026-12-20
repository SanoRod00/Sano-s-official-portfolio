import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { EventPhoto } from "@/components/EventPhoto";

/* A native modal dialog, so the page behind it is inert and Esc closes it */
export const Lightbox = ({ photos, index, onMove, onClose }) => {
  const dialog = useRef(null);
  const photo = photos[index];

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
  }, []);

  const move = (step) => onMove((index + step + photos.length) % photos.length);
  const close = () => dialog.current.close();

  const handleKeyDown = (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowRight" ? 1 : -1);
    }

    // Without this, Tab can leave the dialog for the browser's own toolbar
    if (event.key === "Tab") {
      const buttons = [...dialog.current.querySelectorAll("button")];
      const edge = event.shiftKey ? buttons[0] : buttons.at(-1);
      if (document.activeElement === edge) {
        event.preventDefault();
        (event.shiftKey ? buttons.at(-1) : buttons[0]).focus();
      }
    }
  };

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label="Event photo"
      onClose={onClose}
      onKeyDown={handleKeyDown}
    >
      <button type="button" className="icon-btn lightbox__close" aria-label="Close" onClick={close}>
        <X aria-hidden="true" size={16} />
      </button>
      <div
        className="lightbox__stage"
        onClick={(event) => event.target === event.currentTarget && close()}
      >
        <EventPhoto key={photo.file} photo={photo} sizes="100vw" />
      </div>
      <div className="lightbox__foot">
        <p aria-live="polite">{photo.caption}</p>
        <button type="button" className="icon-btn" aria-label="Previous photo" onClick={() => move(-1)}>
          <ChevronLeft aria-hidden="true" size={16} />
        </button>
        <button type="button" className="icon-btn" aria-label="Next photo" onClick={() => move(1)}>
          <ChevronRight aria-hidden="true" size={16} />
        </button>
      </div>
    </dialog>
  );
};
