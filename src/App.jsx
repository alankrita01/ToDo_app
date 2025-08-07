import React, { useState } from 'react'
import './App.css'

const App = () => {

  const[input,setInput] = useState('');
  const[todos, setTodos] = useState([]);
  const[editMode, setEditMode] = useState(false); //Mode to track if we are editing a todo
  const[editId, setEditId] = useState(null); //ID of the todo being edited
  const[editValue, setEditValue] = useState(''); //Value of the todo being edited

  const handleAdd = (e) =>{
    e.preventDefault();

    if(input.trim()!== ''){
      const newTodo = {
      id: new Date().getTime(),
      title:input
      };

      setTodos([...todos,newTodo]);
      setInput('');
    }
  }

  const handleDelete = (id) =>{
    setTodos(todos.filter((todos) => todos.id !== id))
  }

  const handleEditMode = (id, title) => {
    setEditMode(true);
    setEditId(id);
    setEditValue(title);
  }

  const updateTodo = (e) => {
    e.preventDefault();

    const updateTodos = todos.map((todo)=>{
      if(todo.id === editId){
        return {...todo, title:editValue};
      }
      return todo;
    });

    setTodos(updateTodos);
    setEditId(null);
    setEditValue('');
    setEditMode(false);
    
  }


  return (
    <div className='todo-container'>
      <h1>ToDo List</h1>
      <form>
        <input type='text' value={input} onChange={(e)=>setInput(e.target.value)}/>
        <br/>
        {
          editMode ? (
            <div>
              <input type='text' value={editValue} onChange={(e)=>setEditValue(e.target.value)}/>
              <button onClick={updateTodo}>Update</button>
            </div>
          ):(
            <button onClick={handleAdd}>Add</button>
          )
        }
        
      </form>

      <ul className='todo_list'>
        {
          todos.map((todo)=>(
            <li key={todo.id}>
              <span>{todo.title} </span>
              <div>
              <button onClick={()=>handleDelete(todo.id)}>Delete</button>
              <button onClick={()=>handleEditMode(todo.id, todo.title)}>Edit</button>
              </div>
            </li>
          ))
        }
      </ul>
    </div>
  )
}

export default App
