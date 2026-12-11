
import React, { useState, useContext } from 'react'
import { TaskContext } from '../context/TaskContext'
import { useNavigate } from 'react-router-dom'

function AllTasks() {
    const navigate = useNavigate()

    // Get shared data from Context
    const {
        tasks,
        addTask,
        deleteTask,
        toggleComplete,
        updateTask
    } = useContext(TaskContext)

    // State variables
    const [newTask, setNewTask] = useState("")
    const [searchTerm, setSearchTerm] = useState("")
    const [filter, setFilter] = useState("All")

    const [editingTaskId, setEditingTaskId] = useState(null)

    const [editForm, setEditForm] = useState({
        title: "",
        description: "",
        priority: "Medium",
        dueDate: "",
        alarmDateTime: ""
    })

    // Add new task
    function handleAddTask() {
        if (newTask.trim() === "") return

        const task = {
            id: Date.now(),
            title: newTask.trim(),
            description: "",
            priority: "Medium",
            dueDate: "",
            alarmDateTime: "",
            alarmTriggered: false,
            completed: false
        }

        addTask(task)
        setNewTask("")
    }

    // Start editing
    function handleEdit(task) {
        setEditingTaskId(task.id)

        setEditForm({
            title: task.title,
            description: task.description || "",
            priority: task.priority || "Medium",
            dueDate: task.dueDate || "",
            alarmDateTime: task.alarmDateTime || ""
        })
    }

    // Handle edit input changes
    function handleEditChange(e) {
        const { name, value } = e.target

        setEditForm(prev => ({
            ...prev,
            [name]: value
        }))
    }

    // Save edited task

    function handleSave(e) {
        e.preventDefault()

        if (editForm.title.trim() === "") return

        const updatedTask = tasks.find(
            task => task.id === editingTaskId
        )

        if (!updatedTask) return

        // Validate new alarm time
        if (
            editForm.alarmDateTime &&
            new Date(editForm.alarmDateTime).getTime() <= Date.now()
        ) {
            alert("Please select a future alarm time!")
            return
        }

        const alarmChanged =
            (updatedTask.alarmDateTime || "") !==
            (editForm.alarmDateTime || "")

        updateTask({
            ...updatedTask,
            ...editForm,
            title: editForm.title.trim(),

            // Allow a changed alarm to ring again
            alarmTriggered: alarmChanged
                ? false
                : updatedTask.alarmTriggered
        })

        setEditingTaskId(null)
    }


    // Cancel editing
    function handleCancel() {
        setEditingTaskId(null)
    }

    // Search and filter tasks
    const filteredTasks = tasks.filter(task => {

        const matchesSearch = task.title
            .toLowerCase()
            .includes(searchTerm.toLowerCase())

        const matchesFilter =
            filter === "All" ||
            (filter === "Pending" && !task.completed) ||
            (filter === "Completed" && task.completed)

        return matchesSearch && matchesFilter
    })

    return (
        <div className="all-tasks">

            {/* Header */}
            <div className="tasks-header">
                <div>
                    <h1>My Tasks</h1>
                    <p>Manage and organize your daily tasks.</p>
                </div>

                <span className="task-count">
                    {tasks.length} Tasks
                </span>
            </div>

            {/* Search and Filter */}
            <div className="task-controls">

                <input
                    type="text"
                    placeholder="Search tasks..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <select
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                >
                    <option value="All">All Tasks</option>
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                </select>

            </div>

            {/* Add Task */}
            <div className="add-task-box">

                <input
                    type="text"
                    placeholder="Enter a new task..."
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") handleAddTask()
                    }}
                />

                <button onClick={handleAddTask}>
                    + Add Task
                </button>

            </div>

            {/* Task List */}
            <div className="task-list">

                {filteredTasks.length === 0 ? (

                    <p className="empty-message">
                        {tasks.length === 0
                            ? "No tasks yet. Add your first task!"
                            : "No matching tasks found."
                        }
                    </p>

                ) : (

                    filteredTasks.map(task => (

                        <div className="task-item" key={task.id}>

                            {editingTaskId === task.id ? (

                                /* Edit Form */
                                <form
                                    className="edit-task-form"
                                    onSubmit={handleSave}
                                >

                                    <label>Task Title</label>
                                    <input
                                        type="text"
                                        name="title"
                                        value={editForm.title}
                                        onChange={handleEditChange}
                                        required
                                    />

                                    <label>Description</label>
                                    <textarea
                                        name="description"
                                        value={editForm.description}
                                        onChange={handleEditChange}
                                    />

                                    <label>Priority</label>
                                    <select
                                        name="priority"
                                        value={editForm.priority}
                                        onChange={handleEditChange}
                                    >
                                        <option>Low</option>
                                        <option>Medium</option>
                                        <option>High</option>
                                    </select>

                                    <label>Due Date</label>
                                    <input
                                        type="date"
                                        name="dueDate"
                                        value={editForm.dueDate}
                                        onChange={handleEditChange}
                                    />

                                    <label>Task Alarm</label>
                                    <input
                                        type="datetime-local"
                                        name="alarmDateTime"
                                        value={editForm.alarmDateTime}
                                        onChange={handleEditChange}
                                    />

                                    <div className="edit-actions">

                                        <button type="submit">
                                            Save Changes
                                        </button>

                                        <button
                                            type="button"
                                            onClick={handleCancel}
                                        >
                                            Cancel
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setEditForm(prev => ({
                                                    ...prev,
                                                    alarmDateTime: ""
                                                }))
                                            }
                                        >
                                            Remove Alarm
                                        </button>

                                    </div>

                                </form>

                            ) : (

                                /* Display Task */
                                <>
                                    <div className="task-info">

                                        <input
                                            type="checkbox"
                                            checked={task.completed}
                                            onChange={() =>
                                                toggleComplete(task.id)
                                            }
                                        />

                                        <div>
                                            <span className={
                                                task.completed ? "completed" : ""
                                            }>
                                                {task.title}
                                            </span>

                                            {task.description && (
                                                <p>{task.description}</p>
                                            )}

                                            <small>
                                                Priority: {task.priority || "Medium"}
                                            </small>

                                            {task.dueDate && (
                                                <p>Due: {task.dueDate}</p>
                                            )}

                                            {task.alarmDateTime && (
                                                <p className="task-alarm">
                                                    🔔 Alarm: {new Date(task.alarmDateTime).toLocaleString()}
                                                </p>
                                            )}
                                        </div>

                                    </div>

                                    {/* Action Buttons */}
                                    <div className="task-actions">

                                        <button
                                            className="edit-btn"
                                            onClick={() => handleEdit(task)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-btn"
                                            onClick={() => deleteTask(task.id)}
                                        >
                                            Delete
                                        </button>

                                        <button
                                            onClick={() => navigate(`/tasks/${task.id}`)}
                                        >
                                            View Details
                                        </button>

                                    </div>
                                </>

                            )}

                        </div>

                    ))

                )}

            </div>

        </div>
    )
}

export default AllTasks
