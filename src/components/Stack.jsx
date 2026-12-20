export const Stack = ({ items }) => (
  <ul className="stack" aria-label="Technology stack">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);
