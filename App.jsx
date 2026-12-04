
import { useMemo, useState } from 'react';
import { opportunities } from './data/opportunities.js';
import OpportunityCard from './components/OpportunityCard.jsx';

const savedFromStorage = () => {
  try {
    return JSON.parse(localStorage.getItem('saved-opportunities') || '[]');
  } catch {
    return [];
  }
};

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [saved, setSaved] = useState(savedFromStorage);
  const [showSaved, setShowSaved] = useState(false);
  const [selected, setSelected] = useState(null);

  function toggleSave(id) {
    setSaved(current => {
      const next = current.includes(id)
        ? current.filter(x => x !== id)
        : [...current, id];

      localStorage.setItem(
        'saved-opportunities',
        JSON.stringify(next)
      );

      return next;
    });
  }

  const visible = useMemo(() =>
    opportunities.filter(item => {
      const matchesText =
        `${item.title} ${item.category} ${item.description}`
          .toLowerCase()
          .includes(query.toLowerCase().trim());

      const matchesCategory =
        category === 'All' || item.category === category;

      const matchesSaved =
        !showSaved || saved.includes(item.id);

      return matchesText && matchesCategory && matchesSaved;
    }),
    [query, category, showSaved, saved]
  );

  return (
    <main className="page">
      <header className="hero">
        <div className="hero-inner">
          <p className="eyebrow">CAMPUS • CAREER • COMMUNITY</p>
          <h1>Opportunity Dashboard</h1>
          <p className="intro">
            Find a small opportunity to learn, contribute and grow.
          </p>
          <div className="stats">
            <span><strong>{opportunities.length}</strong> opportunities</span>
            <span><strong>{saved.length}</strong> saved</span>
          </div>
        </div>
      </header>

      <section className="content">
        <div className="toolbar">
          <label className="search-label">
            Search opportunities
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search by title or keyword..."
            />
          </label>

          <label>
            Category
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
            >
              {['All', 'Design', 'Data', 'Tech', 'Business'].map(x => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>

          <button
            className={showSaved ? 'saved' : 'secondary'}
            onClick={() => setShowSaved(v => !v)}
            aria-pressed={showSaved}
          >
            {showSaved ? 'Showing saved' : 'Saved items'}
          </button>
        </div>

        <div className="section-heading">
          <div>
            <p className="eyebrow">EXPLORE</p>
            <h2>
              {showSaved
                ? 'Your saved opportunities'
                : 'Available opportunities'}
            </h2>
          </div>
          <span className="muted">{visible.length} result(s)</span>
        </div>

        {visible.length ? (
          <div className="grid">
            {visible.map(item => (
              <OpportunityCard
                key={item.id}
                item={item}
                saved={saved.includes(item.id)}
                onSave={toggleSave}
                onOpen={setSelected}
              />
            ))}
          </div>
        ) : (
          <div className="empty">
            <h3>No opportunities found</h3>
            <p>Try another keyword or change the category filter.</p>
            <button
              className="secondary"
              onClick={() => {
                setQuery('');
                setCategory('All');
                setShowSaved(false);
              }}
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      {selected && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => setSelected(null)}
        >
          <section
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="close"
              onClick={() => setSelected(null)}
              aria-label="Close details"
            >
              ×
            </button>

            <span className="tag">{selected.category}</span>
            <h2 id="modal-title">{selected.title}</h2>
            <p>{selected.description}</p>

            <dl>
              <dt>Mode</dt>
              <dd>{selected.mode}</dd>
              <dt>Deadline</dt>
              <dd>{selected.days} days</dd>
              <dt>Skills</dt>
              <dd>{selected.skills}</dd>
              <dt>Time commitment</dt>
              <dd>{selected.commitment}</dd>
            </dl>

            <button
              className="primary"
              onClick={() => toggleSave(selected.id)}
            >
              {saved.includes(selected.id)
                ? 'Remove from saved'
                : 'Save opportunity'}
            </button>
          </section>
        </div>
      )}

      <footer>Opportunity Dashboard · Built with React</footer>
    </main>
  );
}
