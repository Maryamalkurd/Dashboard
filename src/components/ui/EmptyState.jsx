export default function EmptyState({ icon: Icon, title, text }) {
  return (
    <div className="empty">
      {Icon && <Icon size={36} aria-hidden="true" />}
      <h3>{title}</h3>
      {text && <p className="muted">{text}</p>}
    </div>
  );
}
