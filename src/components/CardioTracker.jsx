import { useState } from 'react';

const CARDIO_TYPES = ['Running', 'Cycling', 'Swimming', 'Walking', 'Rowing', 'Jump Rope', 'HIIT', 'Other'];

export default function CardioTracker({ cardio, setCardio }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    type: 'Running',
    date: new Date().toISOString().split('T')[0],
    duration: '',
    distance: '',
    notes: '',
  });

  const handleChange = (field, value) => setForm(f => ({ ...f, [field]: value }));

  const saveSession = () => {
    if (!form.duration) return;
    setCardio([...cardio, { id: Date.now(), ...form }]);
    setForm({ type: 'Running', date: new Date().toISOString().split('T')[0], duration: '', distance: '', notes: '' });
    setShowForm(false);
  };

  const deleteSession = (id) => setCardio(cardio.filter(c => c.id !== id));

  const sorted = [...cardio].reverse();

  const pace = (c) => {
    if (!c.distance || !c.duration || Number(c.distance) === 0) return null;
    const minPerKm = Number(c.duration) / Number(c.distance);
    const mins = Math.floor(minPerKm);
    const secs = Math.round((minPerKm - mins) * 60);
    return `${mins}:${secs.toString().padStart(2, '0')} /km`;
  };

  return (
    <div className="tracker-page">
      <div className="page-header">
        <h1>Cardio Tracker</h1>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Log Session'}
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <h2>Log Cardio Session</h2>
          <div className="form-grid">
            <div className="form-group">
              <label>Type</label>
              <select value={form.type} onChange={e => handleChange('type', e.target.value)} className="input">
                {CARDIO_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Date</label>
              <input type="date" value={form.date} onChange={e => handleChange('date', e.target.value)} className="input" />
            </div>
            <div className="form-group">
              <label>Duration (minutes)</label>
              <input
                type="number"
                placeholder="30"
                value={form.duration}
                onChange={e => handleChange('duration', e.target.value)}
                className="input"
                min="0"
              />
            </div>
            <div className="form-group">
              <label>Distance (km) <span className="optional">optional</span></label>
              <input
                type="number"
                placeholder="5.0"
                value={form.distance}
                onChange={e => handleChange('distance', e.target.value)}
                className="input"
                min="0"
                step="0.1"
              />
            </div>
            <div className="form-group full-width">
              <label>Notes <span className="optional">optional</span></label>
              <input
                type="text"
                placeholder="How did it go?"
                value={form.notes}
                onChange={e => handleChange('notes', e.target.value)}
                className="input"
              />
            </div>
          </div>
          <div className="form-actions">
            <button className="btn-primary" onClick={saveSession} disabled={!form.duration}>
              Save Session
            </button>
          </div>
        </div>
      )}

      {sorted.length === 0 ? (
        <div className="empty-page">
          <span>🏃</span>
          <p>No cardio sessions logged yet. Get moving!</p>
        </div>
      ) : (
        <div className="log-list">
          {sorted.map(c => (
            <div key={c.id} className="log-card log-card-flat">
              <div className="cardio-card-content">
                <div className="cardio-type-badge">{c.type}</div>
                <div className="cardio-stats">
                  <span>📅 {c.date}</span>
                  <span>⏱ {c.duration} min</span>
                  {c.distance && <span>📍 {c.distance} km</span>}
                  {pace(c) && <span>⚡ {pace(c)}</span>}
                </div>
                {c.notes && <p className="cardio-notes">{c.notes}</p>}
              </div>
              <button className="btn-danger-sm" onClick={() => deleteSession(c.id)}>Delete</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
