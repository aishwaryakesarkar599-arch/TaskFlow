
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Register() {
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    })

    const [error, setError] = useState('')

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setError('')

        const { name, email, password, confirmPassword } = formData

        if (!name || !email || !password || !confirmPassword) {
            setError('Please fill in all fields.')
            return
        }

        if (password.length < 6) {
            setError('Password must contain at least 6 characters.')
            return
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match.')
            return
        }

        const existingUsers = JSON.parse(
            localStorage.getItem('users') || '[]'
        )

        const userExists = existingUsers.some(
            (user) => user.email === email
        )

        if (userExists) {
            setError('An account with this email already exists.')
            return
        }

        const newUser = {
            name,
            email,
            password
        }

        localStorage.setItem(
            'users',
            JSON.stringify([...existingUsers, newUser])
        )

        alert('Registration successful! Please login.')

        navigate('/login')
    }

    return (
        <div className="auth-container">
            <div className="auth-card">

                <h1>Create Account</h1>
                <p>Join TaskFlow and manage your tasks efficiently.</p>

                {error && <div className="auth-error">{error}</div>}

                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Create a password"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Confirm Password</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm your password"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                        />
                    </div>

                    <button type="submit" className="auth-button">
                        Register
                    </button>

                </form>

                <div className="auth-footer">
                    Already have an account? <Link to="/login">Login</Link>
                </div>

            </div>
        </div>
    )
}

export default Register
