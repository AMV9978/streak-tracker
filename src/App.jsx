import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem("habits");
    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, name: "Study React", streak: 0, best: 0 },
          { id: 2, name: "Exercise", streak: 0, best: 0 },
          { id: 3, name: "Read", streak: 0, best: 0 },
        ];
  });
  const [newHabit, setNewHabit] = useState("");

  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  function markDone(id) {
    setHabits(
      habits.map((h) => {
        if (h.id !== id) return h;
        const streak = h.streak + 1;
        return { ...h, streak, best: Math.max(streak, h.best) };
      })
    );
  }

  function reset(id) {
    setHabits(habits.map((h) => (h.id === id ? { ...h, streak: 0 } : h)));
  }

  function addHabit() {
    const name = newHabit.trim();
    if (!name) return;
    setHabits([...habits, { id: Date.now(), name, streak: 0, best: 0 }]);
    setNewHabit("");
  }

  function deleteHabit(id) {
    setHabits(habits.filter((h) => h.id !== id));
  }

  const totalDays = habits.reduce((sum, h) => sum + h.streak, 0);

  return (
    <div className="app">
      <header>
        <h1>Streak Tracker</h1>
        <p className="subtitle">Build the habit. Keep the chain alive.</p>
      </header>

      <div className="stats">
        <div className="stat">
          <span className="stat-num">{habits.length}</span>
          <span className="stat-label">Habits</span>
        </div>
        <div className="stat">
          <span className="stat-num">{totalDays}</span>
          <span className="stat-label">Total days</span>
        </div>
      </div>

      <div className="add-row">
        <input
          type="text"
          placeholder="Add a new habit..."
          value={newHabit}
          onChange={(e) => setNewHabit(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addHabit()}
        />
        <button className="btn-add" onClick={addHabit}>
          Add
        </button>
      </div>

      <div className="habit-list">
        {habits.length === 0 && (
          <p className="empty">No habits yet. Add one above to get started.</p>
        )}
        {habits.map((habit) => (
          <div className="habit-card" key={habit.id}>
            <div className="habit-info">
              <span className="habit-name">{habit.name}</span>
              <span className="habit-streak">
                {habit.streak} {habit.streak === 1 ? "day" : "days"} 🔥
                {habit.best > 0 && (
                  <span className="habit-best"> · best {habit.best}</span>
                )}
              </span>
            </div>
            <div className="habit-actions">
              <button className="btn-done" onClick={() => markDone(habit.id)}>
                Mark done
              </button>
              <button className="btn-reset" onClick={() => reset(habit.id)}>
                Reset
              </button>
              <button
                className="btn-delete"
                onClick={() => deleteHabit(habit.id)}
                aria-label="Delete habit"
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;