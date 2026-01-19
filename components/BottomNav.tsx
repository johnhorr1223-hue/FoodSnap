import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AppRoute } from '../types';

export const BottomNav: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path;
    const isStatsActive = location.pathname === AppRoute.WEEKLY;

    return (
        <div className="absolute bottom-0 w-full z-20">
            {/* Gradient fade above nav */}
            <div className="h-12 w-full bg-gradient-to-t from-background-light dark:from-background-dark to-transparent pointer-events-none"></div>
            
            <div className="relative bg-surface-light dark:bg-surface-dark px-6 pb-6 pt-2 rounded-t-3xl shadow-[0_-8px_30px_rgba(0,0,0,0.04)] dark:shadow-[0_-8px_30px_rgba(0,0,0,0.2)]">
                {/* FAB */}
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
                    <button 
                        onClick={() => navigate(AppRoute.CAMERA)}
                        className="h-20 w-20 rounded-full bg-primary shadow-lg shadow-primary/40 flex items-center justify-center hover:scale-105 active:scale-95 transition-all duration-300 group border-4 border-background-light dark:border-background-dark"
                    >
                        <span className="material-symbols-outlined text-primary-content !text-4xl group-hover:rotate-12 transition-transform">photo_camera</span>
                    </button>
                </div>

                {/* Nav Items */}
                <div className="flex justify-between items-center h-16">
                    {/* Left Nav */}
                    <button 
                        onClick={() => navigate(AppRoute.HOME)}
                        className={`flex flex-col items-center gap-1 w-16 group ${isActive(AppRoute.HOME) ? 'text-primary' : 'text-gray-400 dark:text-gray-500'}`}
                    >
                        <span className={`material-symbols-outlined text-2xl group-hover:scale-110 transition-transform ${isActive(AppRoute.HOME) ? 'material-symbols-filled' : ''}`}>home</span>
                        <span className={`text-[10px] font-bold ${isActive(AppRoute.HOME) ? 'text-gray-900 dark:text-white' : ''}`}>Home</span>
                    </button>
                    
                    <button 
                        onClick={() => navigate(AppRoute.WEEKLY)}
                        className={`flex flex-col items-center gap-1 w-16 group mr-12 ${isStatsActive ? 'text-primary' : 'text-gray-400 dark:text-gray-500'} hover:text-primary transition-colors`}
                    >
                        <span className={`material-symbols-outlined text-2xl group-hover:scale-110 transition-transform ${isStatsActive ? 'material-symbols-filled' : ''}`}>bar_chart</span>
                        <span className={`text-[10px] font-medium ${isStatsActive ? 'text-gray-900 dark:text-white font-bold' : ''} group-hover:text-gray-900 dark:group-hover:text-white transition-colors`}>Stats</span>
                    </button>

                    {/* Right Nav */}
                    <button className="flex flex-col items-center gap-1 w-16 group ml-12 text-gray-400 dark:text-gray-500 hover:text-primary transition-colors">
                        <span className="material-symbols-outlined text-2xl">restaurant_menu</span>
                        <span className="text-[10px] font-medium group-hover:text-gray-900 dark:group-hover:text-white transition-colors">Recipes</span>
                    </button>

                    <button 
                        onClick={() => navigate(AppRoute.PROFILE)}
                        className={`flex flex-col items-center gap-1 w-16 group ${isActive(AppRoute.PROFILE) ? 'text-primary' : 'text-gray-400 dark:text-gray-500'}`}
                    >
                        <span className={`material-symbols-outlined text-2xl group-hover:scale-110 transition-transform ${isActive(AppRoute.PROFILE) ? 'material-symbols-filled' : ''}`}>person</span>
                        <span className={`text-[10px] font-bold ${isActive(AppRoute.PROFILE) ? 'text-gray-900 dark:text-white' : ''}`}>Profile</span>
                    </button>
                </div>
            </div>
        </div>
    );
};