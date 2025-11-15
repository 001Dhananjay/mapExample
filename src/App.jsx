import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function StudentCard({ name }) {
  return <h3>{name}</h3>;
}

function App() {
  const students = ["Amit", "Priya", "Rahul", "Sneha"];

  return (
    <div>
      <h2>Student Cards</h2>
      {students.map((student, index) => (
        <StudentCard key={index} name={student} />
      ))}
    </div>
  );
}
export default App
