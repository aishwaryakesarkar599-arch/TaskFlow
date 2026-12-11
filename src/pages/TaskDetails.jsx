
import React, { useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { TaskContext } from '../context/TaskContext'

function TaskDetails() {
    const { id } = useParams()
    const navigate = useNavigate()

    const { tasks } = useContext(TaskContext)

    const task = tasks.find(
        (task) => task.id.toString() === id
    )

    if (!task) {
        return (
            <div className="task-details">
                <h2>Task not found!</h2>
                <button onClick={() => navigate('/tasks')}>
                    Back to All Tasks
                </button>
            </div>
        )
    }

    return (
        <div className="task-details">
            <h1>Task Details</h1>

            <div className="details-card">
                <h2>{task.title}</h2>

                <p>
                    <strong>Description:</strong>{' '}
                    {task.description || 'No description provided'}
                </p>

                <p>
                    <strong>Priority:</strong> {task.priority}
                </p>

                <p>
                    <strong>Due Date:</strong>{' '}
                    {task.dueDate || 'No due date'}
                </p>

                <p>
                    <strong>Status:</strong>{' '}
                    {task.completed ? 'Completed' : 'Pending'}
                </p>

                <button onClick={() => navigate('/tasks')}>
                    Back to All Tasks
                </button>
            </div>
        </div>
    )
}

export default TaskDetails
