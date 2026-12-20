/*
 * The one status style: quiet mono text, like the log line.
 * Pass a tone only when colour carries meaning, such as built against planned.
 */
export const Status = ({ children, tone }) => (
  <span className={`status${tone ? ` status--${tone}` : ""}`}>{children}</span>
);
