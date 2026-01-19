import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppRoute } from '../types';

// Mock data for last 7 days
const WEEKLY_DATA = [
    { day: 'M', fullDay: 'Monday', calories: 1950, protein: 120, fat: 65, carbs: 210 },
    { day: 'T', fullDay: 'Tuesday', calories: 2100, protein: 110, fat: 75, carbs: 230 },
    { day: 'W', fullDay: 'Wednesday', calories: 1800, protein: 140, fat: 55, carbs: 160 },
    { day: 'T', fullDay: 'Thursday', calories: 2250, protein: 115, fat: 80, carbs: 250 },
    { day: 'F', fullDay: 'Friday', calories: 2000, protein: 125, fat: 70, carbs: 195 },
    { day: 'S', fullDay: 'Saturday', calories: 2400, protein: 100, fat: 95, carbs: 280 },
    { day: 'S', fullDay: 'Sunday', calories: 870, protein: 57, fat: 26, carbs: 74 } // Today (partial)
];

const TARGET_CALORIES = 2000;

const WeeklySummary: React.FC = () => {
    const navigate = useNavigate();
    const [animate, setAnimate] = useState(false);
    const [selectedDayIndex, setSelectedDayIndex] = useState(6); // Default to today (Sunday in mock)

    useEffect(() => {
        // Trigger animations
        setTimeout(() => setAnimate(true), 100);
    }, []);

    const selectedDay = WEEKLY_DATA[selectedDayIndex];
    
    // Average calculations
    const avgCalories = Math.round(WEEKLY_DATA.reduce((acc, curr) => acc + curr.calories, 0) / WEEKLY_DATA.length);
    const avgProtein = Math.round(WEEKLY_DATA.reduce((acc, curr) => acc + curr.protein, 0) / WEEKLY_DATA.length);
    const avgFat = Math.round(WEEKLY_DATA.reduce((acc, curr) => acc + curr.fat, 0) / WEEKLY_DATA.length);
    const avgCarbs = Math.round(WEEKLY_DATA.reduce((acc, curr) => acc + curr.carbs, 0) / WEEKLY_DATA.length);

    return (
        <div className="flex flex-col h-full bg-background-light dark:bg-background-dark font-display text-[#141811] dark:text-gray-100 overflow-y-auto no-scrollbar">
             {/* Header */}
             <header className="flex items-center justify-between px-6 py-5 sticky top-0 z-10 bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-sm">
                <button 
                    onClick={() => navigate(AppRoute.HOME)}
                    className="flex size-10 shrink-0 items-center justify-center rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                    <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
                </button>
                <h2 className="text-lg font-bold leading-tight tracking-tight">Weekly Report</h2>
                <div className="size-10"></div> {/* Spacer for balance */}
            </header>

            <main className="flex-1 flex flex-col px-6 pb-32">
                
                {/* Chart Section */}
                <div className="bg-white dark:bg-surface-dark rounded-3xl p-6 shadow-sm border border-black/5 dark:border-white/5 mb-6">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Average Intake</p>
                            <div className="flex items-baseline gap-1.5">
                                <h3 className="text-3xl font-extrabold text-[#141811] dark:text-white">{avgCalories}</h3>
                                <span className="text-sm font-semibold text-gray-400">kcal</span>
                            </div>
                        </div>
                        <div className="px-3 py-1 bg-primary/10 rounded-full">
                            <span className="text-xs font-bold text-primary dark:text-primary">Last 7 Days</span>
                        </div>
                    </div>

                    {/* Bar Chart */}
                    <div className="h-48 flex items-end justify-between gap-2 relative">
                        {/* Target Line */}
                        <div className="absolute top-[15%] w-full border-t border-dashed border-gray-300 dark:border-gray-600 opacity-50 z-0"></div>
                        <span className="absolute top-[10%] right-0 text-[10px] font-bold text-gray-400 bg-white dark:bg-surface-dark px-1 z-10">Target</span>

                        {WEEKLY_DATA.map((day, index) => {
                            const heightPercent = Math.min((day.calories / 2500) * 100, 100);
                            const isSelected = index === selectedDayIndex;
                            const isOver = day.calories > TARGET_CALORIES;
                            
                            return (
                                <div 
                                    key={index} 
                                    className="flex flex-col items-center gap-2 flex-1 group cursor-pointer"
                                    onClick={() => setSelectedDayIndex(index)}
                                >
                                    <div className="w-full relative flex items-end justify-center h-full">
                                        <div 
                                            className={`
                                                w-full rounded-t-xl transition-all duration-1000 ease-out relative
                                                ${isSelected ? 'opacity-100' : 'opacity-60 hover:opacity-80'}
                                                ${isOver ? 'bg-orange-400' : 'bg-primary'}
                                            `}
                                            style={{ 
                                                height: animate ? `${heightPercent}%` : '4%',
                                                minHeight: '4%'
                                            }}
                                        >
                                            {/* Tooltip on hover/active */}
                                            {isSelected && (
                                                 <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-[#141811] text-white text-[10px] font-bold py-1 px-2 rounded-lg whitespace-nowrap z-20 animate-fade-in-up">
                                                    {day.calories}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <span className={`text-xs font-bold ${isSelected ? 'text-[#141811] dark:text-white' : 'text-gray-400'}`}>{day.day}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Selected Day Stats */}
                <h3 className="text-lg font-bold text-[#141811] dark:text-white mb-4">
                    {selectedDayIndex === 6 ? 'Today' : selectedDay.fullDay}
                    <span className="text-gray-400 font-normal ml-2 text-sm">Breakdown</span>
                </h3>

                <div className="grid grid-cols-1 gap-4">
                    {/* Protein */}
                    <div className="flex items-center gap-4 bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-black/5 dark:border-white/5">
                        <div className="size-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-500">
                            <span className="material-symbols-outlined">egg_alt</span>
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between mb-1.5">
                                <span className="font-bold text-sm text-[#141811] dark:text-white">Protein</span>
                                <span className="font-bold text-sm text-gray-500">{selectedDay.protein}g</span>
                            </div>
                            <div className="w-full h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(selectedDay.protein / 150) * 100}%` }}></div>
                            </div>
                        </div>
                    </div>

                    {/* Carbs */}
                    <div className="flex items-center gap-4 bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-black/5 dark:border-white/5">
                        <div className="size-12 rounded-xl bg-green-50 dark:bg-green-900/20 flex items-center justify-center text-primary">
                            <span className="material-symbols-outlined">bakery_dining</span>
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between mb-1.5">
                                <span className="font-bold text-sm text-[#141811] dark:text-white">Carbs</span>
                                <span className="font-bold text-sm text-gray-500">{selectedDay.carbs}g</span>
                            </div>
                            <div className="w-full h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                                <div className="h-full bg-primary rounded-full" style={{ width: `${(selectedDay.carbs / 300) * 100}%` }}></div>
                            </div>
                        </div>
                    </div>

                    {/* Fat */}
                    <div className="flex items-center gap-4 bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-black/5 dark:border-white/5">
                        <div className="size-12 rounded-xl bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-400">
                            <span className="material-symbols-outlined">oil_barrel</span>
                        </div>
                        <div className="flex-1">
                            <div className="flex justify-between mb-1.5">
                                <span className="font-bold text-sm text-[#141811] dark:text-white">Fats</span>
                                <span className="font-bold text-sm text-gray-500">{selectedDay.fat}g</span>
                            </div>
                            <div className="w-full h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                                <div className="h-full bg-orange-400 rounded-full" style={{ width: `${(selectedDay.fat / 90) * 100}%` }}></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-6 flex gap-4">
                    <div className="flex-1 bg-cream dark:bg-surface-dark p-4 rounded-2xl border border-transparent dark:border-white/5">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Weekly Avg</p>
                        <p className="text-2xl font-extrabold text-[#141811] dark:text-white mt-1">{avgProtein}g</p>
                        <p className="text-xs text-gray-400">Protein</p>
                    </div>
                     <div className="flex-1 bg-cream dark:bg-surface-dark p-4 rounded-2xl border border-transparent dark:border-white/5">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">Weekly Avg</p>
                        <p className="text-2xl font-extrabold text-[#141811] dark:text-white mt-1">{avgCarbs}g</p>
                        <p className="text-xs text-gray-400">Carbs</p>
                    </div>
                </div>

            </main>
        </div>
    );
};

export default WeeklySummary;