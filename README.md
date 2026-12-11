# 🚀 TaskFlow – Smart Task Management App

\<p align="center">
&#x20; \<img src="[https://img.shields.io/badge/TaskFlow-Manage%20Smarter-5145CD?style=for-the-badge](https://img.shields.io/badge/TaskFlow-Manage%20Smarter-5145CD?style=for-the-badge)" alt="TaskFlow"/>
\</p>

\<h3 align="center">✨ Plan Better. Stay Organized. Get Things Done.\</h3>

\<p align="center">   A modern and responsive task management application built with React.js to organize daily activities, manage deadlines, set reminders, and track productivity. \</p>

\<p align="center">   \<img src="[https://img.shields.io/badge/React.js-Frontend-61DAFB?style=flat-square&logo=react&logoColor=black](https://img.shields.io/badge/React.js-Frontend-61DAFB?style=flat-square\&logo=react\&logoColor=black)" />   \<img src="[https://img.shields.io/badge/Vite-Build%20Tool-646CFF?style=flat-square&logo=vite&logoColor=white](https://img.shields.io/badge/Vite-Build%20Tool-646CFF?style=flat-square\&logo=vite\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=black](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat-square\&logo=javascript\&logoColor=black)" />   \<img src="[https://img.shields.io/badge/CSS3-Styling-1572B6?style=flat-square&logo=css3&logoColor=white](https://img.shields.io/badge/CSS3-Styling-1572B6?style=flat-square\&logo=css3\&logoColor=white)" />   \<img src="[https://img.shields.io/badge/Status-Completed-2EA44F?style=flat-square](https://img.shields.io/badge/Status-Completed-2EA44F?style=flat-square)" /> \</p>

---

## 📌 Table of Contents

- [🌟 About the Project](#-about-the-project)
- [✨ Features](#-features)
- [🛠️ Technology Stack](#️-technology-stack)
- [📂 Project Structure](#-project-structure)
- [⚙️ Installation](#️-installation)
- [🔄 Application Workflow](#-application-workflow)
- [🔐 Authentication Details](#-authentication-details)
- [🎯 Future Enhancements](#-future-enhancements)
- [🧠 Learning Outcomes](#-learning-outcomes)
- [👩‍💻 Developer](#-developer)

---

## 🌟 About the Project

**TaskFlow** is a React-based task management application designed to make everyday task organization simple and efficient.

Users can create tasks, set priorities, manage deadlines, schedule alarms, and monitor their productivity through an interactive dashboard.

The project demonstrates practical frontend development concepts, including reusable components, routing, state management, form handling, and browser-based data persistence.

## ✨ Features

### 🔐 1. User Authentication

- 📝 User registration with form validation.
- 🔑 Login using registered credentials.
- ⚠️ Duplicate email validation.
- 🛡️ Protected application routes.
- 🚪 Logout functionality.
- 👤 Dynamic user name and profile initial.

### 📊 2. Interactive Dashboard

- 📌 Total tasks overview.
- ⏳ Pending tasks count.
- ✅ Completed tasks count.
- 📈 Task completion progress.

### 📝 3. Task Management

- ➕ Add new tasks.
- ✏️ Edit existing tasks.
- 🗑️ Delete tasks.
- ☑️ Mark tasks as completed.
- 🎯 Set task priorities.
- 📅 Add due dates.
- 📄 Add task descriptions.

### ⏰ 4. Alarm & Reminder System

- ⏱️ Schedule alarms for tasks.
- 🔔 Popup notifications.
- 🔊 Alarm sound functionality.
- 🛑 Stop alarm option.
- 📳 Vibration support on compatible devices.

### 🔍 5. Search & Filtering

- 🔎 Search tasks by keyword.
- 📋 View all tasks.
- ⏳ Filter pending tasks.
- ✅ Filter completed tasks.

### 💾 6. Data Persistence

- ⚛️ Context API for shared application state.
- 💽 Local Storage for saving tasks.
- 🔐 Local Storage for demo registration and login data.

### 📱 7. User Interface & Navigation

- 🎨 Responsive purple-themed design.
- 🧭 Navbar and Sidebar.
- 📑 Task details page.
- ℹ️ About page.
- 🔀 Navigation using React Router DOM.

---

## 🛠️ Technology Stack

| Technology           | Purpose                        |
| -------------------- | ------------------------------ |
| ⚛️ React.js          | Component-based user interface |
| 🟨 JavaScript (ES6+) | Application logic              |
| 🌐 HTML5             | Page structure                 |
| 🎨 CSS3              | Styling and responsive layouts |
| ⚡ Vite               | Development and build tool     |
| 🔀 React Router DOM  | Navigation and routing         |
| 🌍 Context API       | Global state management        |
| 🪝 React Hooks       | State and lifecycle management |
| 🎭 React Icons       | Icons                          |
| 💾 Local Storage     | Browser data persistence       |

---

## 📂 Project Structure

```text
TaskFlow/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   └── AlarmManager.jsx
│   │
│   ├── context/
│   │   └── TaskContext.jsx
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── AddTask.jsx
│   │   ├── AllTasks.jsx
│   │   ├── TaskDetails.jsx
│   │   ├── About.jsx
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

---

## ⚙️ Installation

Follow these steps to run TaskFlow on your local machine.

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/aishwaryakesarkar599-arch/TaskFlow.git
```

### 2️⃣ Navigate to the Project Folder

```bash
cd TaskFlow
```

### 3️⃣ Install Dependencies

```bash
npm install
```

### 4️⃣ Start the Development Server

```bash
npm run dev
```

### 5️⃣ Open in Browser

Visit:

```text
http://localhost:5173
```

**Prerequisite:** Make sure Node.js and npm are installed.

---

## 🔄 Application Workflow

```text
             🚀 START
                 |
                 ▼
          📝 Registration
                 |
                 ▼
             🔑 Login
                 |
                 ▼
           📊 Dashboard
                 |
       ┌─────────┼──────────┐
       ▼         ▼          ▼
   ➕ Add Task  📋 All Tasks  ℹ️ About
       |         |
       ▼         ▼
    💾 Save    🔍 Search
       |         |
       └────┬────┘
            ▼
       📄 Task Details
            |
       ┌────┴─────┐
       ▼          ▼
    ✏️ Edit    🗑️ Delete
            |
            ▼
         🚪 Logout
            |
            ▼
           🏁 END
```

---

## 🔐 Authentication Details

TaskFlow currently implements **frontend-only authentication**.

| Functionality    | Implementation                  |
| ---------------- | ------------------------------- |
| Registration     | Browser Local Storage           |
| Login            | Stored credential comparison    |
| Session          | `loggedInUser` in Local Storage |
| Route Protection | React Router DOM                |
| Logout           | Remove login session            |

> ⚠️ **Security Notice**
>
> This authentication is intended for learning and demonstration purposes only. Passwords are stored in browser Local Storage and are not secure. Task data is also currently shared between accounts in the same browser.
>
> A real-world multi-user application should use secure backend authentication, password hashing, authenticated APIs, and user-specific database access.

---

## 🎯 Future Enhancements

Potential improvements for future versions:

- [ ] 🔒 Secure authentication using Django.
- [ ] 🌐 Django REST Framework API integration.
- [ ] 🗄️ MySQL database integration.
- [ ] 👥 Separate task data for each user.
- [ ] ☁️ Cloud-based task synchronization.
- [ ] 📧 Email notifications and reminders.
- [ ] 📈 Advanced task analytics.
- [ ] 🚀 Production deployment.

---

## 🧠 Learning Outcomes

Developing TaskFlow helped me gain practical experience in:

- ⚛️ Building reusable React components.
- 🪝 Using `useState`, `useEffect`, and `useContext`.
- 🌍 Managing global state with Context API.
- 🔀 Implementing routing with React Router DOM.
- 📝 Handling forms and input validation.
- 🔄 Performing CRUD operations.
- 💾 Managing browser data with Local Storage.
- 🛡️ Implementing frontend protected routes.
- 📱 Creating responsive layouts.
- 🧩 Structuring a multi-page React application.

---

## 👩‍💻 Developer

\<p align="center">   \<b>✨ Aishwarya Kesarkar ✨\</b>   \<br/>   Computer Science Graduate | Frontend Developer \</p>

\<p align="center">   \<a href="[https://github.com/aishwaryakesarkar599-arch](https://github.com/aishwaryakesarkar599-arch)">     \<img src="[https://img.shields.io/badge/GitHub-Profile-181717?style=for-the-badge&logo=github&logoColor=white](https://img.shields.io/badge/GitHub-Profile-181717?style=for-the-badge\&logo=github\&logoColor=white)" alt="GitHub"/>   \</a>   \<a href="[https://www.linkedin.com/in/aishwarya-kesarkar-578439342/](https://www.linkedin.com/in/aishwarya-kesarkar-578439342/)">     \<img src="[https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge\&logo=linkedin\&logoColor=white)" alt="LinkedIn"/>   \</a> \</p>

---

\<p align="center">
&#x20; ⭐ If you find TaskFlow useful, please consider giving this repository a star!
&#x20; \<br/>\<br/>
&#x20; Built with ❤️, ☕ and React.js
&#x20; \<br/>
&#x20; \<b>TaskFlow — Turn Your Tasks Into Achievements! 🚀\</b>
\</p>
