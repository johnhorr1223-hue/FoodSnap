import React, { useContext } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { AppContext } from '../App';
import { AppRoute } from '../types';

const Result: React.FC = () => {
    const navigate = useNavigate();
    const { currentScannedItem, addToLog } = useContext(AppContext);

    if (!currentScannedItem) {
        return <Navigate to={AppRoute.HOME} />;
    }

    const handleSave = () => {
        addToLog(currentScannedItem);
        navigate(AppRoute.HOME);
    };

    const { protein, fat, carbs } = currentScannedItem.macros;
    const totalMacros = protein + fat + carbs;
    
    // Calculate percentages for chart
    const pProtein = Math.round((protein / totalMacros) * 100);
    const pFat = Math.round((fat / totalMacros) * 100);
    const pCarbs = Math.round((carbs / totalMacros) * 100);

    // Conic gradient string
    // Protein (Primary) -> Fat (Cream) -> Carbs (Sage)
    const chartBackground = `conic-gradient(
        #6ee619 0% ${pProtein}%, 
        #FDF6D5 ${pProtein}% ${pProtein + pFat}%, 
        #859F69 ${pProtein + pFat}% 100%
    )`;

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
                <h2 className="text-lg font-bold leading-tight tracking-tight">Calorie Result</h2>
                <button 
                    onClick={handleSave}
                    className="flex size-10 items-center justify-center"
                >
                    <p className="text-sage dark:text-primary text-base font-bold leading-normal tracking-wide">Save</p>
                </button>
            </header>

            <main className="flex-1 flex flex-col px-6 pb-32">
                 {/* Hero Image */}
                <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-sm mb-6 bg-gray-200 dark:bg-gray-800">
                    <img 
                        src={currentScannedItem.image} 
                        alt={currentScannedItem.name}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Info */}
                <div className="flex flex-col items-center text-center gap-1 mb-8">
                    <div className="flex items-center gap-2 text-sage dark:text-gray-400 font-medium text-sm uppercase tracking-wider">
                        <span className="material-symbols-outlined text-lg">auto_awesome</span>
                        <span>AI Detected</span>
                    </div>
                    <h1 className="text-3xl font-bold text-[#141811] dark:text-white mt-1">{currentScannedItem.name}</h1>
                    <p className="text-6xl font-extrabold text-primary tracking-tighter mt-2 drop-shadow-sm">
                        {currentScannedItem.calories} <span className="text-2xl font-bold text-gray-500 dark:text-gray-400">kcal</span>
                    </p>
                </div>

                {/* Card */}
                <div className="bg-surface-light dark:bg-surface-dark rounded-3xl p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-none border border-black/5 dark:border-white/5">
                    <div className="flex flex-col gap-6">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-bold dark:text-white">Macronutrients</h3>
                            <span className="text-sm text-gray-400 font-medium">1 serving</span>
                        </div>
                        
                        <div className="flex items-center gap-8">
                            {/* Donut Chart */}
                            <div className="relative size-32 shrink-0">
                                <div 
                                    className="w-full h-full rounded-full transform -rotate-90"
                                    style={{ background: chartBackground }}
                                ></div>
                                <div className="absolute inset-2 bg-surface-light dark:bg-surface-dark rounded-full flex flex-col items-center justify-center">
                                    <span className="text-xs text-gray-400 font-medium">Total</span>
                                    <span className="text-xl font-bold text-gray-800 dark:text-white">100%</span>
                                </div>
                            </div>

                            {/* Legend */}
                            <div className="flex flex-col flex-1 gap-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="size-3 rounded-full bg-primary shadow-sm"></div>
                                        <div className="flex flex-col">
                                            <span className="text-sm font-bold text-gray-900 dark:text-white leading-none">Protein</span>
                                            <span className="text-xs text-gray-400 mt-1">{pProtein}%</span>
                                        </div>
                                    </div>
                                    <span className="text-base font-bold text-primary">{protein}g</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="size-3 rounded-full bg-cream border border-black/5 dark:border-none shadow-sm"></div>
                                        <div className="flex flex-col">
                                            <span className="text-sm font-bold text-gray-900 dark:text-white leading-none">Fat</span>
                                            <span className="text-xs text-gray-400 mt-1">{pFat}%</span>
                                        </div>
                                    </div>
                                    <span className="text-base font-bold text-[#DBC876] dark:text-cream">{fat}g</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="size-3 rounded-full bg-sage shadow-sm"></div>
                                        <div className="flex flex-col">
                                            <span className="text-sm font-bold text-gray-900 dark:text-white leading-none">Carbs</span>
                                            <span className="text-xs text-gray-400 mt-1">{pCarbs}%</span>
                                        </div>
                                    </div>
                                    <span className="text-base font-bold text-sage">{carbs}g</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                 {/* Sources & Metadata */}
                <div className="mt-8 flex flex-col gap-3">
                    <div className="flex items-center justify-between p-4 rounded-xl bg-white dark:bg-surface-dark border border-black/5 dark:border-white/5">
                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-sage dark:text-primary">local_fire_department</span>
                            <span className="font-semibold text-sm text-[#141811] dark:text-white">Energy Density</span>
                        </div>
                        <span className="font-bold text-sm text-[#141811] dark:text-white">High</span>
                    </div>

                    {currentScannedItem.sources && currentScannedItem.sources.length > 0 && (
                        <div className="flex flex-col gap-2 mt-4 p-4 rounded-xl bg-white dark:bg-surface-dark border border-black/5 dark:border-white/5">
                            <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                                <span className="material-symbols-outlined text-sm">public</span>
                                Verified Sources
                            </h4>
                            <div className="flex flex-col gap-2 mt-1">
                                {currentScannedItem.sources.map((source, idx) => (
                                    <a 
                                        key={idx} 
                                        href={source.uri} 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        className="text-xs font-medium text-primary hover:text-[#5cd412] underline truncate flex items-center gap-1.5"
                                    >
                                        <span className="material-symbols-outlined text-[10px]">open_in_new</span>
                                        {source.title || source.uri}
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </main>

            <div className="fixed bottom-0 left-0 w-full p-6 bg-gradient-to-t from-white via-white/95 to-transparent dark:from-background-dark dark:via-background-dark/95 pt-12 z-20">
                <div className="max-w-md mx-auto">
                    <button 
                        onClick={handleSave}
                        className="w-full bg-primary hover:bg-[#5cd412] active:scale-[0.98] transition-all text-[#141811] text-lg font-bold py-4 rounded-2xl shadow-lg shadow-primary/30 flex items-center justify-center gap-2"
                    >
                        <span className="material-symbols-outlined">add_circle</span>
                        Add to Daily Diary
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Result;