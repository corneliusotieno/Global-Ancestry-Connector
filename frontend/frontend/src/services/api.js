import axios from 'axios';
import setAuthToken from './setAuthToken';

const api = axios.create({
    baseURL: 'http://localhost:5000/api', // Your backend API URL
    headers: {
        'Content-Type': 'application/json'
    }
});

// Interceptor to handle token expiration or other auth errors
api.interceptors.response.use(
    res => res,
    err => {
        if (err.response.status === 401) {
            // Handle unauthorized access, e.g., logout user
            localStorage.removeItem('token');
            setAuthToken(null);
            window.location.href = '/login';
        }
        return Promise.reject(err);
    }
);

export default api;