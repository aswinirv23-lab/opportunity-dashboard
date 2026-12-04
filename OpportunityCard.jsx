export default function OpportunityCard({ item, saved, onSave, onOpen }) {
  return <article className="card">
    <div className="card-top"><span className="tag">{item.category}</span><span className="muted">{item.mode}</span></div>
    <h3>{item.title}</h3>
    <p className="muted">Deadline in {item.days} days</p>
    <div className="card-actions">
      <button className="secondary" onClick={() => onOpen(item)}>View details</button>
      <button className={saved ? 'saved' : 'secondary'} onClick={() => onSave(item.id)} aria-pressed={saved}>{saved ? 'Saved ✓' : '☆ Save'}</button>
    </div>
  </article>;
}
