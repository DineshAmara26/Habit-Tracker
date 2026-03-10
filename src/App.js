import React, { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [habit, setHabit] = useState("");
  const [category, setCategory] = useState("Health");
  const [habits, setHabits] = useState([]);
  const [date, setDate] = useState("");

  // Load habits from local storage
  useEffect(() => {
    const savedHabits = JSON.parse(localStorage.getItem("habits"));
    if (savedHabits) {
      setHabits(savedHabits);
    }

    const today = new Date().toDateString();
    setDate(today);
  }, []);

  // Save habits
  useEffect(() => {
    localStorage.setItem("habits", JSON.stringify(habits));
  }, [habits]);

  const addHabit = () => {
    if (habit.trim() === "") return;

    const newHabit = {
      text: habit,
      category: category,
      completed: false
    };

    setHabits([...habits, newHabit]);
    setHabit("");
  };

  const toggleComplete = (index) => {

    const updated = [...habits];
    updated[index].completed = !updated[index].completed;

    setHabits(updated);
  };

  const deleteHabit = (index) => {
    const updated = habits.filter((_, i) => i !== index);
    setHabits(updated);
  };

  const completedCount = habits.filter(h => h.completed).length;
  const progress = habits.length === 0 ? 0 : (completedCount / habits.length) * 100;

  return (

    <div className="container">

      <h1>Smart Habit Tracker</h1>
      <p className="date">{date}</p>

      <div className="inputBox">

        <input
          type="text"
          placeholder="Enter habit..."
          value={habit}
          onChange={(e) => setHabit(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Health</option>
          <option>Study</option>
          <option>Personal</option>
        </select>

        <button onClick={addHabit}>Add</button>

      </div>

      <h3>Progress: {completedCount} / {habits.length}</h3>

      <div className="progressBar">
        <div className="progressFill" style={{width: progress + "%"}}></div>
      </div>

      {habits.length === 0 ? (
        <p className="empty">No habits added yet</p>
      ) : (

        habits.map((h, index) => (

          <div className="habitCard" key={index}>

            <input
              type="checkbox"
              checked={h.completed}
              onChange={() => toggleComplete(index)}
            />

            <span className={h.completed ? "done" : ""}>
              {h.text} ({h.category})
            </span>

            <button
              className="deleteBtn"
              onClick={() => deleteHabit(index)}
            >
              Delete
            </button>

          </div>

        ))

      )}

      {completedCount === habits.length && habits.length > 0 && (
        <p className="message">
          🎉 Amazing! All habits completed today!
        </p>
      )}

    </div>

  );
}

export default App;