
import React from 'react'

function About() {
    return (
        <div className="about-page">

            <div className="about-header">
                <h1>About TaskFlow</h1>
                <p>
                    Organize your work, manage your time,
                    and accomplish more every day.
                </p>
            </div>

            <div className="about-card">
                <h2>What is TaskFlow?</h2>
                <p>
                    TaskFlow is a simple and user-friendly task
                    management application designed to help you
                    organize your daily activities. You can create,
                    update, track, and manage your tasks in one place.
                </p>
            </div>

            <div className="about-card">
                <h2>Our Key Features</h2>

                <div className="about-features">

                    <div className="feature-item">
                        <span>📝</span>
                        <h3>Task Management</h3>
                        <p>Create, edit, delete, and organize tasks.</p>
                    </div>

                    <div className="feature-item">
                        <span>📊</span>
                        <h3>Dashboard</h3>
                        <p>Track completed and pending tasks.</p>
                    </div>

                    <div className="feature-item">
                        <span>🔍</span>
                        <h3>Search & Filter</h3>
                        <p>Find tasks quickly using search and filters.</p>
                    </div>

                    <div className="feature-item">
                        <span>⏰</span>
                        <h3>Task Reminders</h3>
                        <p>Set alarms to remember important tasks.</p>
                    </div>

                    <div className="feature-item">
                        <span>💾</span>
                        <h3>Local Storage</h3>
                        <p>Your tasks remain saved in your browser.</p>
                    </div>

                    <div className="feature-item">
                        <span>📱</span>
                        <h3>Responsive Design</h3>
                        <p>Use TaskFlow across different screen sizes.</p>
                    </div>

                </div>
            </div>

            <div className="about-card about-mission">
                <h2>Our Mission</h2>
                <p>
                    Our goal is to make everyday task management
                    easier, more organized, and more productive.
                    TaskFlow helps you stay focused on what matters.
                </p>
            </div>

        </div>
    )
}

export default About
