import ImageUpload from "./ImageUpload";

function TaskItem({ task, onDelete, onToggle, onImageUploaded }) {
    return (
        <div className="task-card">
            <h4>{task.title}</h4>

            <p>{task.description}</p>

            <p>
                Status: {task.completed ? "Completed" : "Pending"}
            </p>

            {task.image && (
                <img
                    src={`http://localhost:5000${task.image}`}
                    alt="Task"
                    width="150"
                    style={{ display: "block", margin: "10px 0" }}
                />
            )}

            <ImageUpload
                task={task}
                onImageUploaded={onImageUploaded}
            />

            <button onClick={() => onToggle(task._id)}>
                {task.completed ? "Mark Pending" : "Mark Completed"}
            </button>

            <button onClick={() => onDelete(task._id)}>
                Delete
            </button>
        </div>
    );
}

export default TaskItem;