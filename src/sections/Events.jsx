import { useRef, useState } from "react";
import { EventPhoto } from "@/components/EventPhoto";
import { Lightbox } from "@/components/Lightbox";
import { LogLine } from "@/components/LogLine";
import { events } from "@/data/events";

const allPhotos = events.flatMap((event) => event.photos);

const LARGE_SIZES = "(min-width: 64rem) 38rem, 100vw";
const LARGE_PORTRAIT_SIZES = "(min-width: 48rem) 25rem, 100vw";
const SMALL_SIZES = "(min-width: 64rem) 14rem, 50vw";

export const Events = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const opener = useRef(null);

  const open = (event, photo) => {
    opener.current = event.currentTarget;
    setOpenIndex(allPhotos.indexOf(photo));
  };

  const close = () => {
    setOpenIndex(null);
    // Safari does not focus a clicked button, so return the focus ourselves
    opener.current?.focus({ preventScroll: true });
  };

  const figure = (photo, sizes) => (
    <figure key={photo.file} className="event__figure">
      <button
        type="button"
        className="event__photo"
        aria-haspopup="dialog"
        onClick={(event) => open(event, photo)}
      >
        <EventPhoto photo={photo} sizes={sizes} loading="lazy" />
      </button>
      <figcaption>{photo.caption}</figcaption>
    </figure>
  );

  return (
    <section id="events" className="section-shell section-spacing">
      <h2 className="section-title">Events</h2>
      <ul className="ledger">
        {events.map(({ date, name, photos: [featured, ...others] }) => {
          const portrait = featured.height > featured.width;

          return (
            <li key={name} className="ledger__row ledger__row--event">
              <div className="ledger__head">
                <LogLine date={date} text={name} />
              </div>
              <div className={`event${portrait ? " event--portrait" : ""}`}>
                {figure(featured, portrait ? LARGE_PORTRAIT_SIZES : LARGE_SIZES)}
                <div className="event__others">
                  {others.map((photo) => figure(photo, SMALL_SIZES))}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {openIndex !== null ? (
        <Lightbox photos={allPhotos} index={openIndex} onMove={setOpenIndex} onClose={close} />
      ) : null}
    </section>
  );
};
