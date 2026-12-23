import { useState } from "react";

function TaskForm({ onTaskAdded }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim()) return;

        onTaskAdded({
            title,
            description
        });

        setTitle("");
        setDescription("");
    };

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <h3>Add New Task</h3>

            <input
                type="text"
                placeholder="Task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />

            <textarea
                placeholder="Task description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <button type="submit">Add Task</button>
        </form>
    );
}

export default TaskForm;