import React, { useState } from "react";

const TD = () => {
  const [todo, setTodo] = useState([]);
  const [task, setTask] = useState("");

  function addTodo() {
    console.log("Todo add button called");
    {task.trim() == "" ? null : setTodo([...todo, task]);}
    console.log(todo);
    clearText();
  }

  function clearText() {
    console.log("Input field cleared");
    setTask("");
  }

  function deleteTask(idx) {
    // todo.splice(1, idx)
    const newTodo = todo.filter(ele => ele !==  )
    setTodo(todo)
    console.log(idx);
    console.log(todo);
  }

  function doneTask(e){
    console.log(e);
    // console.log(e.target.);
    
    console.log(todo);
    
    console.log("Task done");
    
  }

  return (
    <div className="todo-container">
      <input
        type="text"
        placeholder="Add todo"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      {
        task.trim() == "" ? null : <button onClick={addTodo}>Add</button>
      }
      {
        task.trim() != "" ? <button onClick={clearText}>Clear</button> : null
      }
      
      <div className="todo-list-container">
        <ul>
          {todo.map((singleTodo, idx) => {
            return (
              <li key={idx}>
                <p>{singleTodo}</p>
                <button onClick={deleteTask}>Delete</button>
                <button onClick={doneTask}>Done</button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default TD;
