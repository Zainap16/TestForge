import { useState } from 'react'


// Add task
// text field with a + buttom
// Mark task as complete/incomplete
// Delete task
// Filter tasks (All / Active / Completed)
// Optional: simple login mock (no backend needed)

import './App.css'

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

 
  const handleAddTask =() =>{
    if (task.trim() === "") return;

    setTasks([...tasks, task]);
    setTask("");
  }

  const handleDeleteTask = (indexToDelete) => {
  // Keep every task EXCEPT the one that matches the indexToDelete
  const updatedTasks = tasks.filter((_, index) => index !== indexToDelete);
  setTasks(updatedTasks);
};

  return (
    <>
     <h1>Learning Playwright</h1>

    <section >
    <input type="text" placeholder="Enter a task"  
    data-testid="task-input"
    value={task} onChange={(e) => setTask(e.target.value)}  />
    <button  data-testid="add-task-btn" onClick={handleAddTask} >+</button>
    </section>

    <section id="listOfTasks" >
      {/* once you add a task have a delete button
      a mark as completed button */}
      <ul>
        {tasks.map((t, index) =>(
          <li key={index}>{t}
           <span>{t}</span>
        
        {/* Delete Button */}
        <button 
         data-testid={`delete-task-${index}`}
          onClick={() => handleDeleteTask(index)} 
          style={{ marginLeft: '10px'}}
        >
          -
        </button></li>
          
        ))}
      
      </ul>
      
    </section>
    </>
  )
}

export default App
