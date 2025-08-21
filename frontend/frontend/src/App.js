import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import RegisterPage from './pages/RegisterPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import PublicProfilesPage from './pages/PublicProfilesPage';
import ViewTreePage from './pages/ViewTreePage';
import PrivateRoute from './routing/PrivateRoute';

import AuthState from './context/AuthState';
import setAuthToken from './services/setAuthToken';
import './App.css';

if (localStorage.token) {
    setAuthToken(localStorage.token);
}

const App = () => {
    return (
        <AuthState>
            <Router>
                <Navbar />
                <div className="container">
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/register" element={<RegisterPage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/dashboard" element={<PrivateRoute component={DashboardPage} />} />
                        <Route path="/public-profiles" element={<PrivateRoute component={PublicProfilesPage} />} />
                        <Route path="/tree/:userId" element={<PrivateRoute component={ViewTreePage} />} />
                    </Routes>
                </div>
            </Router>
        </AuthState>
    );
};

export default App;