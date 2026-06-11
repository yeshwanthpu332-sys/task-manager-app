import {useState} from 'react';

const TaskForm = ({onAddTask}) => {
  const [input, setInput] = useState('');
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() === '') return;

    onAddTask(input.trim());
    setInput('');
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
        <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What needs to be done?"
            autoFocus
            />
            <button type="submit">Add task</button>
    </form>
  );
};

export default TaskForm;