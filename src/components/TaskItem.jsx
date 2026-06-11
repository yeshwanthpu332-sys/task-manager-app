import {useState} from 'react';

const TaskItem = ({ task, onToggle, onDelete, onEdit }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(task.text);

    const handleSave = () => {
        if (editText.trim()) {
            onEdit(task.id, editText.trim());
        }  else {
              onDelete(task.id);
        }  
        setIsEditing(false);
        };

        const handleCancel = () => {
            setEditText(task.text);
            setIsEditing(false);
        };

       return (
        <li className={`task-item ${task.completed ? 'completed' : ''}`}>
          {isEditing ? (
            <div className="edit-mode">
                <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSave();
                        if (e.key=== 'Escape') handleCancel();
                    }}
                    autoFocus
                    />
                    <button onClick={handleSave}>Save</button>
                    <button onClick={handleCancel}>Cancel</button>
            </div>
          ) : (
            <>
            <input 
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggle(task.id)}
            />
            <span className="task-text">{task.text}</span>
             
             <div className="task-actions">
               <button onClick={() => setIsEditing(true)}>
                Edit
               </button>
               <button onClick={() => onDelete(task.id)}>
                Delete
               </button>
             </div>
            </>
          )}    
        </li>
       ); 
    };

    export default TaskItem;
    
