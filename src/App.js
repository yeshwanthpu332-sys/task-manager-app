import { useState, useMemo } from 'react';
import { useLocalStorage } from './service/useLocalStorage';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import Filters from './components/Filters';
import './App.css';

function App() {
  const [tasks, setTasks] = useLocalStorage('tasks', []);
  const [filter, setFilter] = useState('all');

  const addTask = (text) => {
    setTasks([...tasks, {
      id: Date.now(),
      text: text,
      completed: false,
    }]);
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? {...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const editTask = (id, newText) => {
    setTasks(tasks.map(task =>
      task.id === id ? {...task, text: newText } : task
    ));
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter(task =>{
      if(filter === 'active') return !task.completed;
      if(filter === 'completed') return task.completed;
      return true;
    });
  }, [tasks, filter]);

 return (
    <div className="app">
      <h1>✅ Task Manager </h1>

      <TaskForm onAddTask={addTask} />

      <Filters filter={filter} setFilter={setFilter} />

      <TaskList
         tasks={filteredTasks}
         onToggle={toggleTask}
         onDelete={deleteTask}
         onEdit={editTask}
         />

      {tasks.length > 0 && (
        <p className="task-count">{filteredTasks.length} of {tasks.length} tasks
        </p>
      )}   
    </div>
 ); 
}

export default App;