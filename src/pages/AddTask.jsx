
import React, { useState, useContext } from 'react'
import { TaskContext } from '../context/TaskContext'

function AddTask() {

    const { addTask } = useContext(TaskContext)

    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [priority, setPriority] = useState('Medium')
    const [dueDate, setDueDate] = useState('')
    const [alarmDateTime, setAlarmDateTime] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()

        // Validate alarm time
        if (
            alarmDateTime &&
            new Date(alarmDateTime).getTime() <= Date.now()
        ) {
            alert('Please select a future alarm date and time!')
            return
        }

        const newTask = {
            id: Date.now(),
            title: title.trim(),
            description,
            priority,
            dueDate,
            alarmDateTime,
            alarmTriggered: false,
            completed: false
        }

        // Add task to Context
        addTask(newTask)

        alert('Task added successfully!')

        // Reset form
        setTitle('')
        setDescription('')
        setPriority('Medium')
        setDueDate('')
        setAlarmDateTime('')
    }

    return (
        <div className="add-task">

            <h1>Add New Task</h1>
            <p>Create a new task for your workspace.</p>

            <form onSubmit={handleSubmit} className="task-form">

                <label>Task Title</label>
                <input
                    type="text"
                    placeholder="Enter task title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                <label>Description</label>
                <textarea
                    placeholder="Enter task description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <label>Priority</label>
                <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                </select>

                <label>Due Date</label>
                <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                />

                <div className="form-group">
                    <label>Set Task Alarm</label>

                    <input
                        type="datetime-local"
                        value={alarmDateTime}
                        onChange={(e) =>
                            setAlarmDateTime(e.target.value)
                        }
                        min={new Date(
                            Date.now() - new Date().getTimezoneOffset() * 60000
                        ).toISOString().slice(0, 16)}
                    />
                </div>

                <button type="submit">
                    Add Task
                </button>

            </form>
        </div>
    )
}

export default AddTask
