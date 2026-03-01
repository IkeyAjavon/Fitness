import { useState } from 'react';

export default function WorkoutTracker({ workouts, setWorkouts }) {
  const [showForm, setShowForm] = useState(false);
  const [workoutName, setWorkoutName] = useState('');
  const [workoutDate, setWorkoutDate] = useState(new Date().toISOString().split('T')[0]);
  const [exercises, setExercises] = useState([]);
  const [expandedId, setExpandedId] = useState(null);

  const addExercise = () => {
    setExercises([...exercises, { name: '', sets: [{ reps: '', weight: '' }] }]);
  };

  const updateExerciseName = (idx, name) => {
    const updated = [...exercises];
    updated[idx].name = name;
    setExercises(updated);
  };

  const addSet = (exIdx) => {
    const updated = [...exercises];
    updated[exIdx].sets.push({ reps: '', weight: '' });
    setExercises(updated);
  };

  const updateSet = (exIdx, setIdx, field, value) => {
    const updated = [...exercises];
    updated[exIdx].sets[setIdx][field] = value;
    setExercises(updated);
  };

  const removeExercise = (idx) => {
    setExercises(exercises.filter((_, i) => i !== idx));
  };

  const removeSet = (exIdx, setIdx) => {
    const updated = [...exercises];
    updated[exIdx].sets = updated[exIdx].sets.filter((_, i) => i !== setIdx);
    setExercises(updated);
  };

  const saveWorkout = () => {
    if (!workoutName.trim() || exercises.length === 0) return;
    const workout = {
      id: Date.now(),
      name: workoutName.trim(),
      date: workoutDate,
      exercises: exercises.filter(e => e.name.trim()),
    };
    setWorkouts([...workouts, workout]);
    setWorkoutName('');
    setWorkoutDate(new Date().toISOString().split('T')[0]);
    setExercises([]);
    setShowForm(false);
  };

  const deleteWorkout = (id) => {
    setWorkouts(workouts.filter(w => w.id !== id));
  };

  const sorted = [...workouts].reverse();

  return (
    <div className="tracker-page">
      <div className="page-header">
        <h1>Workout Tracker</h1>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ New Workout'}
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <h2>Log Workout</h2>
          <div className="form-row">
            <input
              type="text"
              placeholder="Workout name (e.g. Push Day)"
              value={workoutName}
              onChange={e => setWorkoutName(e.target.value)}
              className="input"
            />
            <input
              type="date"
              value={workoutDate}
              onChange={e => setWorkoutDate(e.target.value)}
              className="input date-input"
            />
          </div>

          <div className="exercises-list">
            {exercises.map((ex, exIdx) => (
              <div key={exIdx} className="exercise-block">
                <div className="exercise-header">
                  <input
                    type="text"
                    placeholder="Exercise name"
                    value={ex.name}
                    onChange={e => updateExerciseName(exIdx, e.target.value)}
                    className="input exercise-name-input"
                  />
                  <button className="btn-danger-sm" onClick={() => removeExercise(exIdx)}>Remove</button>
                </div>
                <div className="sets-header">
                  <span>Set</span><span>Reps</span><span>Weight (kg)</span><span></span>
                </div>
                {ex.sets.map((set, setIdx) => (
                  <div key={setIdx} className="set-row">
                    <span className="set-number">{setIdx + 1}</span>
                    <input
                      type="number"
                      placeholder="0"
                      value={set.reps}
                      onChange={e => updateSet(exIdx, setIdx, 'reps', e.target.value)}
                      className="input set-input"
                      min="0"
                    />
                    <input
                      type="number"
                      placeholder="0"
                      value={set.weight}
                      onChange={e => updateSet(exIdx, setIdx, 'weight', e.target.value)}
                      className="input set-input"
                      min="0"
                      step="0.5"
                    />
                    {ex.sets.length > 1 && (
                      <button className="btn-icon" onClick={() => removeSet(exIdx, setIdx)}>✕</button>
                    )}
                  </div>
                ))}
                <button className="btn-secondary-sm" onClick={() => addSet(exIdx)}>+ Add Set</button>
              </div>
            ))}
          </div>

          <div className="form-actions">
            <button className="btn-secondary" onClick={addExercise}>+ Add Exercise</button>
            <button
              className="btn-primary"
              onClick={saveWorkout}
              disabled={!workoutName.trim() || exercises.length === 0}
            >
              Save Workout
            </button>
          </div>
        </div>
      )}

      {sorted.length === 0 ? (
        <div className="empty-page">
          <span>🏋️</span>
          <p>No workouts yet. Hit the button above to log your first session!</p>
        </div>
      ) : (
        <div className="log-list">
          {sorted.map(w => (
            <div key={w.id} className="log-card">
              <div className="log-card-header" onClick={() => setExpandedId(expandedId === w.id ? null : w.id)}>
                <div>
                  <span className="log-name">{w.name}</span>
                  <span className="log-meta">{w.date} · {w.exercises.length} exercise{w.exercises.length !== 1 ? 's' : ''} · {w.exercises.reduce((s, e) => s + e.sets.length, 0)} sets</span>
                </div>
                <div className="log-card-actions">
                  <button className="btn-danger-sm" onClick={e => { e.stopPropagation(); deleteWorkout(w.id); }}>Delete</button>
                  <span className="expand-icon">{expandedId === w.id ? '▲' : '▼'}</span>
                </div>
              </div>
              {expandedId === w.id && (
                <div className="log-details">
                  {w.exercises.map((ex, i) => (
                    <div key={i} className="log-exercise">
                      <strong>{ex.name}</strong>
                      <table className="sets-table">
                        <thead><tr><th>Set</th><th>Reps</th><th>Weight</th></tr></thead>
                        <tbody>
                          {ex.sets.map((s, j) => (
                            <tr key={j}>
                              <td>{j + 1}</td>
                              <td>{s.reps}</td>
                              <td>{s.weight} kg</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
