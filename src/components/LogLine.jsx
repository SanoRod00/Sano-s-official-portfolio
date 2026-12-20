/* One line per event, the way a station logbook reads: date first, then what happened */
export const LogLine = ({ date, text, className = "" }) =>
  date || text ? (
    <p className={`log-line ${className}`}>
      {date ? <time>{date}</time> : null}
      {text ? <span>{text}</span> : null}
    </p>
  ) : null;
