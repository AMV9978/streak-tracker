import { useState, useEffect } from "react";
import "./App.css";

const STARTER = [
  { id: 1, name: "Study React", streak: 0, best: 0 },
  { id: 2, name: "Exercise", streak: 0, best: 0 },
  { id: 3, name: "Read", streak: 0, best: 0 },
];

function App() {
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem("habits");
    return saved ? JSON.parse(saved) : STARTER;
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
  const bestOverall = habits.reduce((m, h) => Math.max(m, h.best), 0);
  const activeToday = habits.filter((h) => h.streak > 0).length;

  return (
    <div className="page">
      <div className="glow" />
      <main className="app">
        <header className="head">
          <div className="eyebrow">
            <span className="dot" /> Habit Engine
          </div>
          <h1>Streak Tracker</h1>
          <p className="subtitle">Build the habit. Keep the chain alive.</p>
        </header>

        <section className="stats">
          <div className="stat">
            <span className="stat-num">{habits.length}</span>
            <span className="stat-label">Habits</span>
          </div>
          <div className="stat">
            <span className="stat-num">{totalDays}</span>
            <span className="stat-label">Total Days</span>
          </div>
          <div className="stat">
            <span className="stat-num">{bestOverall}</span>
            <span className="stat-label">Best Streak</span>
          </div>
          <div className="stat">
            <span className="stat-num">{activeToday}</span>
            <span className="stat-label">Active</span>
          </div>
        </section>

        <section className="add-row">
          <input
            type="text"
            placeholder="Add a new habit…"
            value={newHabit}
            onChange={(e) => setNewHabit(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addHabit()}
          />
          <button className="btn-add" onClick={addHabit}>
            Add Habit
          </button>
        </section>

        <section className="habit-list">
          {habits.length === 0 && (
            <p className="empty">No habits yet — add one above to start your first chain.</p>
          )}
          {habits.map((habit) => (
            <article className="habit" key={habit.id}>
              <div className="habit-main">
                <div className="flame" data-active={habit.streak > 0}>
                  {habit.streak > 0 ? "🔥" : "○"}
                </div>
                <div className="habit-text">
                  <h2 className="habit-name">{habit.name}</h2>
                  <div className="habit-meta">
                    <span className="meta-streak">
                      {habit.streak} {habit.streak === 1 ? "day" : "days"}
                    </span>
                    <span className="meta-sep">·</span>
                    <span className="meta-best">best {habit.best}</span>
                  </div>
                </div>
              </div>
              <div className="habit-actions">
                <button className="btn-done" onClick={() => markDone(habit.id)}>
                  Mark done
                </button>
                <button
                  className="btn-reset"
                  onClick={() => reset(habit.id)}
                  title="Reset streak"
                >
                  Reset
                </button>
                <button
                  className="btn-delete"
                  onClick={() => deleteHabit(habit.id)}
                  title="Delete habit"
                  aria-label="Delete habit"
                >
                  ✕
                </button>
              </div>
            </article>
          ))}
        </section>

        <footer className="foot">
          Built with React · <a href="https://angelovasquez.net" target="_blank" rel="noopener">angelovasquez.net</a>
        </footer>
      </main>
    </div>
  );
}

export default App;
