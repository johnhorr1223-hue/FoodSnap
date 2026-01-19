import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../App';
import { AppRoute } from '../types';

const Home: React.FC = () => {
    const { dailyLog } = useContext(AppContext);
    const navigate = useNavigate();

    const totalCalories = dailyLog.items.reduce((sum, item) => sum + item.calories, 0);
    const remainingCalories = Math.max(0, dailyLog.targetCalories - totalCalories);
    const progressPercent = Math.min(100, (totalCalories / dailyLog.targetCalories) * 100);
    
    // Circle calculations
    const radius = 110;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (progressPercent / 100) * circumference;

    const totalProtein = dailyLog.items.reduce((sum, item) => sum + item.macros.protein, 0);
    const totalCarbs = dailyLog.items.reduce((sum, item) => sum + item.macros.carbs, 0);
    const totalFat = dailyLog.items.reduce((sum, item) => sum + item.macros.fat, 0);

    return (
        <div className="flex flex-col h-full bg-background-light dark:bg-background-dark font-display text-gray-900 dark:text-gray-100">
            {/* Header */}
            <header className="flex items-center justify-between px-6 pt-12 pb-4 z-10">
                <div className="flex flex-col">
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Today</span>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white leading-tight">Summary</h1>
                </div>
                <button 
                    onClick={() => navigate(AppRoute.WEEKLY)}
                    className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-surface-dark transition-colors"
                >
                    <span className="material-symbols-outlined text-gray-700 dark:text-gray-200">calendar_month</span>
                </button>
            </header>

            {/* Scrollable Main */}
            <main className="flex-1 overflow-y-auto no-scrollbar pb-32">
                {/* Hero Ring */}
                <div className="relative flex flex-col items-center justify-center pt-4 pb-8">
                    <div className="relative w-64 h-64">
                        <svg className="w-full h-full transform -rotate-90">
                            {/* Background Circle */}
                            <circle className="text-gray-200 dark:text-surface-dark" cx="128" cy="128" fill="transparent" r={radius} stroke="currentColor" strokeWidth="16"></circle>
                            {/* Progress Circle */}
                            <circle 
                                className="text-primary drop-shadow-[0_0_10px_rgba(110,230,25,0.4)] transition-all duration-1000 ease-out" 
                                cx="128" cy="128" 
                                fill="transparent" 
                                r={radius} 
                                stroke="currentColor" 
                                strokeDasharray={circumference} 
                                strokeDashoffset={strokeDashoffset} 
                                strokeLinecap="round" 
                                strokeWidth="16"
                            ></circle>
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="material-symbols-outlined text-primary mb-1 text-3xl">local_fire_department</span>
                            <h2 className="text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">{remainingCalories}</h2>
                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-1">kcal remaining</p>
                        </div>
                    </div>

                    {/* Macro Pills */}
                    <div className="flex gap-4 mt-8 w-full px-6 justify-center">
                        <div className="flex flex-col items-center bg-white dark:bg-surface-dark rounded-2xl p-3 flex-1 shadow-sm border border-gray-100 dark:border-gray-800">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mb-2"></div>
                            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Protein</span>
                            <span className="text-lg font-bold text-gray-900 dark:text-white">{totalProtein}g</span>
                        </div>
                        <div className="flex flex-col items-center bg-white dark:bg-surface-dark rounded-2xl p-3 flex-1 shadow-sm border border-gray-100 dark:border-gray-800">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary mb-2"></div>
                            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Carbs</span>
                            <span className="text-lg font-bold text-gray-900 dark:text-white">{totalCarbs}g</span>
                        </div>
                        <div className="flex flex-col items-center bg-white dark:bg-surface-dark rounded-2xl p-3 flex-1 shadow-sm border border-gray-100 dark:border-gray-800">
                            <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mb-2"></div>
                            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Fats</span>
                            <span className="text-lg font-bold text-gray-900 dark:text-white">{totalFat}g</span>
                        </div>
                    </div>
                </div>

                {/* Meals Section */}
                <div className="px-6 mt-4">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Meals</h3>
                        <button className="text-sm font-semibold text-primary hover:text-green-600 transition-colors">View all</button>
                    </div>
                    
                    <div className="flex flex-col gap-4">
                        {dailyLog.items.map((item) => (
                            <div key={item.id} className="group bg-white dark:bg-surface-dark rounded-2xl p-3 shadow-sm hover:shadow-md transition-all duration-300 border border-transparent hover:border-primary/20 flex items-center gap-4">
                                <div className="h-16 w-16 shrink-0 rounded-xl bg-gray-100 overflow-hidden relative">
                                    <img alt={item.name} className="w-full h-full object-cover" src={item.image} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start">
                                        <h4 className="text-base font-bold text-gray-900 dark:text-white truncate">{item.name}</h4>
                                        <span className="text-sm font-semibold text-gray-900 dark:text-white whitespace-nowrap">{item.calories} kcal</span>
                                    </div>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">{item.mealType} • {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                </div>
                                <button className="w-8 h-8 flex items-center justify-center rounded-full bg-background-light dark:bg-background-dark text-gray-400 group-hover:text-primary transition-colors">
                                    <span className="material-symbols-outlined text-[20px]">edit</span>
                                </button>
                            </div>
                        ))}

                        {/* Log Dinner Prompt - Static for demo */}
                         <button className="group w-full bg-accent-cream dark:bg-surface-dark/50 rounded-2xl p-4 border-2 border-dashed border-primary/30 hover:border-primary hover:bg-primary/5 dark:hover:bg-surface-dark transition-all duration-300 flex items-center justify-center gap-3 h-24">
                            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                <span className="material-symbols-outlined">add</span>
                            </div>
                            <div className="flex flex-col items-start">
                                <span className="text-sm font-bold text-gray-900 dark:text-white">Log Dinner</span>
                                <span className="text-xs text-gray-500 dark:text-gray-400">Suggest: 400-600 kcal</span>
                            </div>
                        </button>
                        
                        <div className="h-20"></div> {/* Spacer for FAB */}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Home;