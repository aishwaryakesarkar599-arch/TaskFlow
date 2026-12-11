
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import AlarmManager from "./components/AlarmManager";

import Dashboard from "./pages/Dashboard";
import AddTask from "./pages/AddTask";
import AllTasks from "./pages/AllTasks";
import About from "./pages/About";
import TaskDetails from "./pages/TaskDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";

import "./App.css";

function ProtectedRoute({ children }) {
    const loggedInUser = localStorage.getItem("loggedInUser");

    if (!loggedInUser) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

function AppLayout() {
    const location = useLocation();

    const isAuthPage =
        location.pathname === "/login" ||
        location.pathname === "/register";

    return (
        <>
            {!isAuthPage && <Navbar />}
            {!isAuthPage && <AlarmManager />}

            <div className={isAuthPage ? "auth-layout" : "layout"}>

                {!isAuthPage && <Sidebar />}

                <main className={isAuthPage ? "auth-main" : "main-content"}>
                    <Routes>
    {/* Public Routes */}
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />

    {/* Protected Routes */}
    <Route path="/" element={
        <ProtectedRoute>
            <Dashboard />
        </ProtectedRoute>
    } />

    <Route path="/add-task" element={
        <ProtectedRoute>
            <AddTask />
        </ProtectedRoute>
    } />

    <Route path="/tasks" element={
        <ProtectedRoute>
            <AllTasks />
        </ProtectedRoute>
    } />

    <Route path="/tasks/:id" element={
        <ProtectedRoute>
            <TaskDetails />
        </ProtectedRoute>
    } />

    <Route path="/about" element={
        <ProtectedRoute>
            <About />
        </ProtectedRoute>
    } />
</Routes>
                </main>

            </div>
        </>
    );
}

function App() {
    return (
        <BrowserRouter>
            <AppLayout />
        </BrowserRouter>
    );
}

export default App;
