
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        email: '',
        password: ''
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

        const { email, password } = formData

        if (!email || !password) {
            setError('Please enter your email and password.')
            return
        }

        const existingUsers = JSON.parse(
            localStorage.getItem('users') || '[]'
        )

        const matchedUser = existingUsers.find(
            (user) =>
                user.email === email &&
                user.password === password
        )

        if (!matchedUser) {
            setError('Invalid email or password.')
            return
        }

        localStorage.setItem(
            'loggedInUser',
            JSON.stringify({
                name: matchedUser.name,
                email: matchedUser.email
            })
        )

        alert(`Welcome back, ${matchedUser.name}!`)

        navigate('/')
    }

    return (
        <div className="auth-container">
            <div className="auth-card">

                <h1>Welcome Back!</h1>
                <p>Login to continue managing your tasks.</p>

                {error && <div className="auth-error">{error}</div>}

                <form onSubmit={handleSubmit}>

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
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>

                    <button type="submit" className="auth-button">
                        Login
                    </button>

                </form>

                <div className="auth-footer">
                    Don't have an account? <Link to="/register">Register</Link>
                </div>

            </div>
        </div>
    )
}

export default Login
