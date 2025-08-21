import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
    return (
        <div style={{ textAlign: 'center', marginTop: '5rem' }}>
            <h1>Welcome to the Global Ancestry Connector</h1>
            <p>Build your family tree, connect with relatives, and discover your roots.</p>
            <div>
                <Link to="/register" className="btn" style={{ marginRight: '1rem' }}>Get Started</Link>
                <Link to="/login" className="btn">Login</Link>
            </div>
        </div>
    );
};

export default HomePage;