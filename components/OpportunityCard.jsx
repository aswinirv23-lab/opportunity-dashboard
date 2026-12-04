
export default function OpportunityCard({ item, saved, onSave, onOpen }) {
  return (
    <article className="card">
      <span className="tag">{item.category}</span>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <p><strong>Mode:</strong> {item.mode}</p>
      <p><strong>Deadline:</strong> {item.days} days</p>
      <p><strong>Skills:</strong> {item.skills}</p>
      <p><strong>Commitment:</strong> {item.commitment}</p>
      <button className="primary" onClick={() => onOpen(item)}>
        View Details
      </button>
      <button className="secondary" onClick={() => onSave(item.id)}>
        {saved ? 'Saved' : 'Save'}
      </button>
    </article>
  );
}
