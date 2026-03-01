import { useState } from 'react';

const MEAL_TYPES = ['Breakfast', 'Lunch', 'Dinner', 'Snack'];
const DAILY_GOAL = 2000;

export default function NutritionTracker({ nutrition, setNutrition }) {
  const [showForm, setShowForm] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [form, setForm] = useState({
    name: '',
    mealType: 'Breakfast',
    date: new Date().toISOString().split('T')[0],
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
  });

  const handleChange = (field, value) => setForm(f => ({ ...f, [field]: value }));

  const saveEntry = () => {
    if (!form.name.trim() || !form.calories) return;
    setNutrition([...nutrition, { id: Date.now(), ...form }]);
    setForm(f => ({ ...f, name: '', calories: '', protein: '', carbs: '', fat: '' }));
    setShowForm(false);
  };

  const deleteEntry = (id) => setNutrition(nutrition.filter(n => n.id !== id));

  const dayEntries = nutrition.filter(n => n.date === selectedDate);
  const totals = dayEntries.reduce(
    (acc, n) => ({
      calories: acc.calories + Number(n.calories || 0),
      protein: acc.protein + Number(n.protein || 0),
      carbs: acc.carbs + Number(n.carbs || 0),
      fat: acc.fat + Number(n.fat || 0),
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  const caloriePercent = Math.min((totals.calories / DAILY_GOAL) * 100, 100);
  const byMeal = MEAL_TYPES.reduce((acc, m) => {
    acc[m] = dayEntries.filter(e => e.mealType === m);
    return acc;
  }, {});

  return (
    <div className="tracker-page">
      <div className="page-header">
        <h1>Nutrition Tracker</h1>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : '+ Log Meal'}
        </button>
      </div>

      {showForm && (
        <div className="form-card">
          <h2>Log Food</h2>
          <div className="form-grid">
            <div className="form-group full-width">
              <label>Food / Meal name</label>
              <input
                type="text"
                placeholder="e.g. Chicken breast with rice"
                value={form.name}
                onChange={e => handleChange('name', e.target.value)}
                className="input"
              />
            </div>
            <div className="form-group">
              <label>Meal Type</label>
              <select value={form.mealType} onChange={e => handleChange('mealType', e.target.value)} className="input">
                {MEAL_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Date</label>
              <input type="date" value={form.date} onChange={e => handleChange('date', e.target.value)} className="input" />
            </div>
            <div className="form-group">
              <label>Calories</label>
              <input type="number" placeholder="400" value={form.calories} onChange={e => handleChange('calories', e.target.value)} className="input" min="0" />
            </div>
            <div className="form-group">
              <label>Protein (g) <span className="optional">optional</span></label>
              <input type="number" placeholder="30" value={form.protein} onChange={e => handleChange('protein', e.target.value)} className="input" min="0" />
            </div>
            <div className="form-group">
              <label>Carbs (g) <span className="optional">optional</span></label>
              <input type="number" placeholder="50" value={form.carbs} onChange={e => handleChange('carbs', e.target.value)} className="input" min="0" />
            </div>
            <div className="form-group">
              <label>Fat (g) <span className="optional">optional</span></label>
              <input type="number" placeholder="15" value={form.fat} onChange={e => handleChange('fat', e.target.value)} className="input" min="0" />
            </div>
          </div>
          <div className="form-actions">
            <button className="btn-primary" onClick={saveEntry} disabled={!form.name.trim() || !form.calories}>
              Save Entry
            </button>
          </div>
        </div>
      )}

      <div className="date-nav">
        <button className="btn-icon-lg" onClick={() => {
          const d = new Date(selectedDate);
          d.setDate(d.getDate() - 1);
          setSelectedDate(d.toISOString().split('T')[0]);
        }}>‹</button>
        <input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} className="input date-nav-input" />
        <button className="btn-icon-lg" onClick={() => {
          const d = new Date(selectedDate);
          d.setDate(d.getDate() + 1);
          setSelectedDate(d.toISOString().split('T')[0]);
        }}>›</button>
      </div>

      <div className="calorie-summary">
        <div className="calorie-bar-header">
          <span className="calorie-count">{totals.calories} <small>/ {DAILY_GOAL} kcal</small></span>
          <span className={`calorie-status ${totals.calories > DAILY_GOAL ? 'over' : 'under'}`}>
            {totals.calories > DAILY_GOAL ? `${totals.calories - DAILY_GOAL} over` : `${DAILY_GOAL - totals.calories} remaining`}
          </span>
        </div>
        <div className="calorie-bar-bg">
          <div
            className={`calorie-bar-fill ${totals.calories > DAILY_GOAL ? 'over' : ''}`}
            style={{ width: `${caloriePercent}%` }}
          />
        </div>
        {(totals.protein || totals.carbs || totals.fat) > 0 && (
          <div className="macro-row">
            <span>🥩 Protein: <strong>{totals.protein}g</strong></span>
            <span>🌾 Carbs: <strong>{totals.carbs}g</strong></span>
            <span>🧈 Fat: <strong>{totals.fat}g</strong></span>
          </div>
        )}
      </div>

      {dayEntries.length === 0 ? (
        <div className="empty-page">
          <span>🥗</span>
          <p>Nothing logged for this day yet.</p>
        </div>
      ) : (
        <div className="meals-by-type">
          {MEAL_TYPES.map(mealType => byMeal[mealType].length > 0 && (
            <div key={mealType} className="meal-group">
              <h3 className="meal-group-title">{mealType}</h3>
              {byMeal[mealType].map(entry => (
                <div key={entry.id} className="nutrition-entry">
                  <div className="nutrition-entry-info">
                    <span className="nutrition-name">{entry.name}</span>
                    <span className="nutrition-calories">{entry.calories} kcal</span>
                    {(entry.protein || entry.carbs || entry.fat) && (
                      <span className="nutrition-macros">
                        {entry.protein ? `P: ${entry.protein}g` : ''}
                        {entry.carbs ? ` C: ${entry.carbs}g` : ''}
                        {entry.fat ? ` F: ${entry.fat}g` : ''}
                      </span>
                    )}
                  </div>
                  <button className="btn-danger-sm" onClick={() => deleteEntry(entry.id)}>Delete</button>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
