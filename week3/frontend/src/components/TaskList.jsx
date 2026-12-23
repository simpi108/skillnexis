import TaskItem from "./TaskItem";

function TaskList({ tasks, onDelete, onToggle, onImageUploaded }) {
    return (
        <div className="task-list">
            {tasks.map((task) => (
                <TaskItem
                    key={task._id}
                    task={task}
                    onDelete={onDelete}
                    onToggle={onToggle}
                    onImageUploaded={onImageUploaded}
                />
            ))}
        </div>
    );
}

export default TaskList;