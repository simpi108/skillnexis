import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import API from "../services/api";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

function Dashboard() {
    const { user } = useContext(AuthContext);
    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState("all");
    const [loading, setLoading] = useState(true);

    const fetchTasks = async () => {
        try {
            const response = await API.get("/tasks");
            setTasks(response.data);
        } catch (error) {
            console.error("Error fetching tasks:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const filteredTasks = tasks.filter((task) => {
    if (filter === "pending") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
    });

    const addTask = async (taskData) => {
        try {
            await API.post("/tasks", taskData);
            fetchTasks();
        } catch (error) {
            alert("Unable to add task");
        }
    };

    const deleteTask = async (id) => {
        try {
            await API.delete(`/tasks/${id}`);
            fetchTasks();
        } catch (error) {
            alert("Unable to delete task");
        }
    };

    const toggleTask = async (id) => {
        try {
            const task = tasks.find((item) => item._id === id);

            await API.put(`/tasks/${id}`, {
                completed: !task.completed
            });

            fetchTasks();
        } catch (error) {
            alert("Unable to update task");
        }
    };

    return (
        <div className="dashboard">
            <h2>Welcome, {user?.name}!</h2>

            <TaskForm onTaskAdded={addTask} />

            <h3>Your Tasks</h3>

<div className="filter-buttons">
    <button onClick={() => setFilter("all")}>
        All
    </button>

    <button onClick={() => setFilter("pending")}>
        Pending
    </button>

    <button onClick={() => setFilter("completed")}>
        Completed
    </button>
</div>

            {loading ? (
                <p>Loading tasks...</p>
            ) : tasks.length === 0 ? (
                <p>No tasks available. Add your first task!</p>
            ) : (
                <TaskList
    tasks={filteredTasks}
    onDelete={deleteTask}
    onToggle={toggleTask}
    onImageUploaded={fetchTasks}
/>
            )}
        </div>
    );
}

export default Dashboard;