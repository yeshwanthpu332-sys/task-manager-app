import TaskItem from './TaskItem';
import taskItem from './TaskItem';

const TaskList = ({ tasks, onToggle, onDelete, onEdit }) => {
    if(tasks.length === 0) {
        return <p className="empty-message">No tasks found in this filter.</p>;
    }

    return (
        <ul className="task-list">
            {tasks.map(task => (
                <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    onEdit={onEdit}
                    />
            ))}
        </ul>
    );
};

export default TaskList;