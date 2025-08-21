import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const Navbar = () => {
    const authContext = useContext(AuthContext);
    const { isAuthenticated, logout, user } = authContext;

    const onLogout = () => {
        logout();
    };

    const authLinks = (
        <ul>
            <li>Hello, {user && user.email}</li>
            <li>
                <Link to="/dashboard">My Tree</Link>
            </li>
            <li>
                <Link to="/public-profiles">Public Profiles</Link>
            </li>
            <li>
                <a onClick={onLogout} href="#!">
                    Logout
                </a>
            </li>
        </ul>
    );

    const guestLinks = (
        <ul>
            <li>
                <Link to="/register">Register</Link>
            </li>
            <li>
                <Link to="/login">Login</Link>
            </li>
        </ul>
    );

    return (
        <nav className="navbar">
            <h1>
                <Link to="/">Global Ancestry Connector</Link>
            </h1>
            {isAuthenticated ? authLinks : guestLinks}
        </nav>
    );
};

export default Navbar;