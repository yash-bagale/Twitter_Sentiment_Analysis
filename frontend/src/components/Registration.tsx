import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Registration = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'user' });
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/auth/register', formData);
            navigate('/login');
        } catch (err) {
            alert("Registration failed");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
            <form onSubmit={handleSubmit} className="p-10 bg-white rounded shadow-xl w-96">
                <h2 className="text-2xl font-bold mb-5">Register</h2>
                <input className="w-full p-2 mb-3 border" placeholder="Name" onChange={e => setFormData({...formData, name: e.target.value})} />
                <input className="w-full p-2 mb-3 border" placeholder="Email" onChange={e => setFormData({...formData, email: e.target.value})} />
                <input className="w-full p-2 mb-3 border" type="password" placeholder="Password" onChange={e => setFormData({...formData, password: e.target.value})} />
                <select className="w-full p-2 mb-3 border" onChange={e => setFormData({...formData, role: e.target.value})}>
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                </select>
                <button className="w-full bg-blue-500 text-white p-2 rounded">Sign Up</button>
            </form>
        </div>
    );
};
export default Registration;