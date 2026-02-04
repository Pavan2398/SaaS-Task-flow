import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout, reset } from '../features/auth/authSlice';

const Dashboard = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);

    const onLogout = () => {
        dispatch(logout());
        dispatch(reset());
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-background p-8 transition-colors duration-300">
            <div className="max-w-7xl mx-auto">
                <header className="flex justify-between items-center bg-surface p-6 rounded-xl shadow-sm border border-border mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-text-primary">Dashboard</h1>
                        <p className="text-text-secondary">Welcome back, {user && user.name}</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={onLogout}
                            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                        >
                            Logout
                        </button>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-surface p-6 rounded-xl shadow-card border border-border transition-all hover:-translate-y-1">
                        <h3 className="text-lg font-semibold text-text-primary mb-2">Projects</h3>
                        <p className="text-3xl font-bold text-primary">3</p>
                    </div>
                    <div className="bg-surface p-6 rounded-xl shadow-card border border-border transition-all hover:-translate-y-1">
                        <h3 className="text-lg font-semibold text-text-primary mb-2">My Tasks</h3>
                        <p className="text-3xl font-bold text-amber-500">12</p>
                    </div>
                    <div className="bg-surface p-6 rounded-xl shadow-card border border-border transition-all hover:-translate-y-1">
                        <h3 className="text-lg font-semibold text-text-primary mb-2">Pending</h3>
                        <p className="text-3xl font-bold text-text-secondary">5</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
