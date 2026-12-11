import React from 'react'
import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside className="sidebar">
        <h3>MENU</h3>
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/tasks" end> All Tasks</NavLink>
        <NavLink to="/add-task">Add Task</NavLink>
        <NavLink to="/about" end>About</NavLink>
    </aside>
  )
}

export default Sidebar
