import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { useLocalStorage } from './hooks/useLocalStorage';
import Dashboard from './components/Dashboard';
import WorkoutTracker from './components/WorkoutTracker';
import CardioTracker from './components/CardioTracker';
import NutritionTracker from './components/NutritionTracker';
import './App.css';

export default function App() {
  const [workouts, setWorkouts] = useLocalStorage('fitness_workouts', []);
  const [cardio, setCardio] = useLocalStorage('fitness_cardio', []);
  const [nutrition, setNutrition] = useLocalStorage('fitness_nutrition', []);

  return (
    <BrowserRouter>
      <div className="app">
        <nav className="sidebar">
          <div className="logo">
            <span className="logo-icon">💪</span>
            <span className="logo-text">FitTrack</span>
          </div>
          <ul className="nav-links">
            <li>
              <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
                <span>📊</span> Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink to="/workouts" className={({ isActive }) => isActive ? 'active' : ''}>
                <span>🏋️</span> Workouts
              </NavLink>
            </li>
            <li>
              <NavLink to="/cardio" className={({ isActive }) => isActive ? 'active' : ''}>
                <span>🏃</span> Cardio
              </NavLink>
            </li>
            <li>
              <NavLink to="/nutrition" className={({ isActive }) => isActive ? 'active' : ''}>
                <span>🥗</span> Nutrition
              </NavLink>
            </li>
          </ul>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard workouts={workouts} cardio={cardio} nutrition={nutrition} />} />
            <Route path="/workouts" element={<WorkoutTracker workouts={workouts} setWorkouts={setWorkouts} />} />
            <Route path="/cardio" element={<CardioTracker cardio={cardio} setCardio={setCardio} />} />
            <Route path="/nutrition" element={<NutritionTracker nutrition={nutrition} setNutrition={setNutrition} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
