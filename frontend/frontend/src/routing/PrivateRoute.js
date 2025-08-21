import React, { useContext, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';

const PrivateRoute = ({ component: Component }) => {
    const authContext = useContext(AuthContext);
    const { isAuthenticated, loading, loadUser } = authContext;

    useEffect(() => {
        if (localStorage.token) {
            loadUser();
        }
        // eslint-disable-next-line
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }
    
    if (isAuthenticated) {
        return <Component />;
    }

    return <Navigate to="/login" />;
};

export default PrivateRoute;