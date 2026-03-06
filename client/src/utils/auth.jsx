import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true); // helps prevent redirect till check is done

    useEffect(() => {
        const checkAuth = async () => {
            const token = localStorage.getItem('token');
            if (token) {
                try {
                    // Attach token to request header 
                    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

                    // Fetch user info across sessions
                    const res = await axios.get('http://localhost:5000/api/auth/user');
                    setUser(res.data);
                } catch (err) {
                    // Token might be expired or invalid
                    console.error('Initial auth check failed:', err);
                    localStorage.removeItem('token');
                    delete axios.defaults.headers.common['Authorization'];
                    setUser(null);
                }
            }
            setLoading(false);
        };
        checkAuth();
    }, []);

    const login = async (email, password) => {
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });

            // Set Token
            const { token, user } = res.data;
            localStorage.setItem('token', token);
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            setUser(user);
            return { success: true };
        } catch (error) {
            console.error('Login error:', error.response?.data?.msg || error.message);
            return { success: false, msg: error.response?.data?.msg || 'Login failed' };
        }
    };

    const register = async (name, email, password) => {
        try {
            const res = await axios.post('http://localhost:5000/api/auth/register', { name, email, password });

            // Auto Login after Register
            const { token, user } = res.data;
            localStorage.setItem('token', token);
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            setUser(user);
            // Track user for dev dashboard
            try {
                const existingUsers = JSON.parse(localStorage.getItem('aura_users') || '[]');
                if (!existingUsers.find(u => u.email === user.email)) {
                    existingUsers.push({ name: user.name, email: user.email, joinedAt: new Date().toISOString() });
                    localStorage.setItem('aura_users', JSON.stringify(existingUsers));
                }
            } catch (_) { }
            return { success: true };
        } catch (error) {
            console.error('Register error:', error.response?.data?.msg || error.message);
            return { success: false, msg: error.response?.data?.msg || 'Registration failed' };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        delete axios.defaults.headers.common['Authorization'];
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, register, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
