import React from "react";

function HabitList({ habits, deleteHabit }) {
  return (
    <ul>
      {habits.map((habit, index) => (
        <li key={index}>
          {habit}
          <button onClick={() => deleteHabit(index)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default HabitList;