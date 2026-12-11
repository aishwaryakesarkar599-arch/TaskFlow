
import React, { createContext, useState, useEffect } from 'react'

export const TaskContext = createContext()

export function TaskProvider({ children }) {

    // Load tasks from Local Storage
    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem('tasks')
        return savedTasks ? JSON.parse(savedTasks) : []
    })

    // Save tasks whenever they change
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks))
    }, [tasks])

    const addTask = (task) => {
        setTasks((prevTasks) => [...prevTasks, task])
    }

    const deleteTask = (id) => {
        setTasks((prevTasks) =>
            prevTasks.filter((task) => task.id !== id)
        )
    }

    const toggleComplete = (id) => {
        setTasks((prevTasks) =>
            prevTasks.map((task) =>
                task.id === id
                    ? { ...task, completed: !task.completed }
                    : task
            )
        )
    }


const updateTask = (updatedTask) => {
    setTasks((prevTasks) =>
        prevTasks.map((task) =>
            task.id === updatedTask.id ? updatedTask : task
        )
    )
}


    return (
        <TaskContext.Provider
            value={{ tasks, addTask, deleteTask, toggleComplete, updateTask }}
        >
            {children}
        </TaskContext.Provider>
    )
}
