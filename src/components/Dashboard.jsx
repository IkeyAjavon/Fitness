import { Link } from 'react-router-dom';

export default function Dashboard({ workouts, cardio, nutrition }) {
  const today = new Date().toISOString().split('T')[0];

  const todayWorkouts = workouts.filter(w => w.date === today);
  const todayCardio = cardio.filter(c => c.date === today);
  const todayNutrition = nutrition.filter(n => n.date === today);

  const totalCaloriesToday = todayNutrition.reduce((sum, n) => sum + Number(n.calories), 0);
  const totalCardioMinutes = todayCardio.reduce((sum, c) => sum + Number(c.duration), 0);
  const totalSets = todayWorkouts.reduce((sum, w) => sum + w.exercises.reduce((s, e) => s + e.sets.length, 0), 0);

  const recentWorkouts = [...workouts].reverse().slice(0, 3);
  const recentCardio = [...cardio].reverse().slice(0, 3);

  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <p className="subtitle">
        {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
      </p>

      <div className="stats-grid">
        <div className="stat-card workout">
          <div className="stat-icon">🏋️</div>
          <div className="stat-info">
            <span className="stat-value">{totalSets}</span>
            <span className="stat-label">Sets Today</span>
          </div>
        </div>
        <div className="stat-card cardio">
          <div className="stat-icon">🏃</div>
          <div className="stat-info">
            <span className="stat-value">{totalCardioMinutes}</span>
            <span className="stat-label">Cardio Minutes</span>
          </div>
        </div>
        <div className="stat-card nutrition">
          <div className="stat-icon">🥗</div>
          <div className="stat-info">
            <span className="stat-value">{totalCaloriesToday}</span>
            <span className="stat-label">Calories Today</span>
          </div>
        </div>
      </div>

      <div className="recent-grid">
        <div className="recent-card">
          <div className="recent-header">
            <h2>Recent Workouts</h2>
            <Link to="/workouts" className="see-all">See all →</Link>
          </div>
          {recentWorkouts.length === 0 ? (
            <p className="empty-state">No workouts logged yet. <Link to="/workouts">Add one!</Link></p>
          ) : (
            <ul className="recent-list">
              {recentWorkouts.map(w => (
                <li key={w.id}>
                  <span className="recent-name">{w.name}</span>
                  <span className="recent-meta">{w.date} · {w.exercises.length} exercise{w.exercises.length !== 1 ? 's' : ''}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="recent-card">
          <div className="recent-header">
            <h2>Recent Cardio</h2>
            <Link to="/cardio" className="see-all">See all →</Link>
          </div>
          {recentCardio.length === 0 ? (
            <p className="empty-state">No cardio logged yet. <Link to="/cardio">Add one!</Link></p>
          ) : (
            <ul className="recent-list">
              {recentCardio.map(c => (
                <li key={c.id}>
                  <span className="recent-name">{c.type}</span>
                  <span className="recent-meta">{c.date} · {c.duration} min · {c.distance} km</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
