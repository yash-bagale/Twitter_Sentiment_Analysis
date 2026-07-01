import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import login from '../services/api';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            // axios instance expects an AxiosRequestConfig. Send payload as `data` with method and url.
            const res = await login({ url: '/login', method: 'post', data: { email, password } });
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('role', res.data.user.role);
            navigate(res.data.user.role === 'admin' ? '/dashboard' : '/comments');
        } catch (err) {
            alert("Invalid credentials");
        }
    };

    return (
        <div className="flex h-screen items-center justify-center bg-gray-100">
            <form onSubmit={handleLogin} className="bg-white p-8 rounded shadow-md w-96">
                <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
                <input type="email" placeholder="Email" className="w-full p-2 mb-4 border rounded" 
                       onChange={(e) => setEmail(e.target.value)} />
                <input type="password" placeholder="Password" className="w-full p-2 mb-6 border rounded" 
                       onChange={(e) => setPassword(e.target.value)} />
                <button className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Login</button>
                <p className="mt-4 text-center text-sm">
                    No account? <a href="/register" className="text-blue-600">Register here</a>
                </p>
            </form>
        </div>
    );
};
export default Login;