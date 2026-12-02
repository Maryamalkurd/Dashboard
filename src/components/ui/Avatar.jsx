const hue = (name) => [...name].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);

const initials = (name) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');

/** Initials avatar: no remote images, so it works offline and never breaks. */
export default function Avatar({ name, size = 40, online }) {
  return (
    <span
      className="avatar"
      style={{ width: size, height: size, fontSize: size * 0.38, background: `hsl(${hue(name)} 55% 45%)` }}
      aria-hidden="true"
    >
      {initials(name)}
      {online !== undefined && <span className={`avatar__dot ${online ? 'is-online' : ''}`} />}
    </span>
  );
}
