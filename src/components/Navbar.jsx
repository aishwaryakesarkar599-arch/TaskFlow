
import React from 'react'
import { FaCheckDouble } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()

  const loggedInUser = JSON.parse(
    localStorage.getItem('loggedInUser') || 'null'
  )

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser')
    navigate('/login')
  }

  return (
    <nav className="navbar">

      <div className="brand">
        <div className="brand-icon">
          <FaCheckDouble />
        </div>
        <h2 className="logo">TaskFlow</h2>
      </div>

      <div className="nav-right">

        <span className="user-name">
          {loggedInUser
            ? loggedInUser.name
            : 'My Workspace'}
        </span>

        <div className="profile">
          {loggedInUser?.name?.trim().charAt(0).toUpperCase() || 'A'}
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>

      </div>

    </nav>
  )
}

export default Navbar
