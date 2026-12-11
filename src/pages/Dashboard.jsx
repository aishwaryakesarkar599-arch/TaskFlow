
import React, { useContext } from 'react'
import { TaskContext } from '../context/TaskContext'

function Dashboard() {
    const { tasks } = useContext(TaskContext)

    const totalTasks = tasks.length

    const completedTasks = tasks.filter(
        task => task.completed
    ).length

    const pendingTasks = tasks.filter(
        task => !task.completed
    ).length

    const progress = totalTasks === 0
        ? 0
        : Math.round((completedTasks / totalTasks) * 100)

    return (
        <div className="dashboard">
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your task overview.</p>

            <div className="stats">
                <div className="stat-card">
                    <h3>Total Tasks</h3>
                    <h1>{totalTasks}</h1>
                </div>

                <div className="stat-card">
                    <h3>Pending Tasks</h3>
                    <h1>{pendingTasks}</h1>
                </div>

                <div className="stat-card">
                    <h3>Completed Tasks</h3>
                    <h1>{completedTasks}</h1>
                </div>
            </div>

            <div className="progress-card">
                <h2>Task Progress</h2>
                <p>{progress}% Completed</p>

                <div className="progress-bar">
                    <div
                        className="progress-fill"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard
