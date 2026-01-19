import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AppRoute, DailyLog, FoodItem, UserStats } from './types';
import { BottomNav } from './components/BottomNav';
import Home from './views/Home';
import Camera from './views/Camera';
import Result from './views/Result';
import Profile from './views/Profile';
import WeeklySummary from './views/WeeklySummary';

// Mock Initial Data
const INITIAL_LOG: DailyLog = {
    targetCalories: 2000,
    items: [
        {
            id: '1',
            name: 'Oatmeal & Berries',
            calories: 350,
            macros: { protein: 12, fat: 6, carbs: 62 },
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLiVRGtVpPqTd-ciuVgOEgWkFebfzUglIAgkV1q7rOKyZ5SHb1qsdX1Sb8uw7Ov83xtc4zvRM9afbOsUsu23HyAVlStomXYzfbKmKMKVmUBDlcofXcl9KEri0tT4cp7_FDL2cjsF7UEgPkoP4HHoXDfk4w1HSvoWo_GOKPfx4KItSk37NgluLAWWKeP5pYjBVY5FGXln8i0dH7M_7UZPJuJz_3JMzg2chzi6u5Z21kAY9Cl-C9UIOAeMpedPveMii9tW8n3w6mb1g',
            timestamp: Date.now() - 100000,
            mealType: 'Breakfast'
        },
        {
            id: '2',
            name: 'Grilled Chicken Salad',
            calories: 520,
            macros: { protein: 45, fat: 20, carbs: 12 },
            image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4GzXV4qZ_pYfPAaHDek6etiJ43a3jit3D-jWIkoxlq4FCZZ-n_Fd99qvdBePFUSZ9tT6HXmaKdsldoQB1VlVTy814qQFTNMxT00Qj2FzNR0KQvMMxF4D_p1y3b6nSCA7CDB5YjVxEERr5dUWyPQmoQuywrpL0DLVnPMJ67r5ICWwRsUxn_N7p0jN1HRouuxBipzke5brS5ejIX5CRAVePyVmYIbRhGbpGNyklGvZKFc3CFnkrkxq5xluesG1DoQreQubRFnhDyJk',
            timestamp: Date.now() - 50000,
            mealType: 'Lunch'
        }
    ]
};

// SplashScreen Component (Internal to App for simplicity of state transition)
const SplashScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
    useEffect(() => {
        const timer = setTimeout(onComplete, 2500);
        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <div className="relative flex min-h-screen w-full flex-col overflow-hidden items-center justify-center p-6 bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white">
            {/* Background Effects */}
            <div className="absolute top-[-10%] left-[-10%] w-[50vh] h-[50vh] bg-primary/10 rounded-full blur-[80px] opacity-60 animate-pulse"></div>
            <div className="absolute bottom-[-5%] right-[-10%] w-[40vh] h-[40vh] bg-cream dark:bg-primary/5 rounded-full blur-[60px] opacity-80"></div>

            <div className="z-10 flex flex-col items-center justify-center w-full max-w-sm gap-8 animate-fade-in-up">
                {/* Logo */}
                <div className="relative flex items-center justify-center">
                    <div className="absolute w-32 h-32 rounded-full border-2 border-primary/20 animate-[spin_10s_linear_infinite]"></div>
                    <div className="absolute w-40 h-40 rounded-full border border-primary/10 animate-[spin_15s_linear_infinite_reverse]"></div>
                    <div className="w-24 h-24 bg-white dark:bg-background-dark shadow-xl shadow-primary/10 rounded-2xl flex items-center justify-center transform rotate-3 transition-transform hover:rotate-0 duration-500">
                        <span className="material-symbols-outlined text-primary !text-[48px]">eco</span>
                    </div>
                    <div className="absolute -right-4 -bottom-2 bg-primary text-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg transform -rotate-12 border-4 border-white dark:border-background-dark">
                        <span className="material-symbols-outlined !text-[20px]">restaurant</span>
                    </div>
                </div>

                <div className="text-center space-y-2">
                    <h1 className="text-slate-900 dark:text-white tracking-tight text-[40px] font-extrabold leading-tight">
                        Nutri<span className="text-primary">Snap</span>
                    </h1>
                    <p className="text-sage dark:text-sage/80 text-lg font-medium tracking-wide">
                        Snap. Track. Eat.
                    </p>
                </div>

                <div className="w-full max-w-[200px] flex flex-col gap-3 mt-8">
                    <div className="rounded-full bg-slate-200 dark:bg-slate-800 h-1.5 w-full overflow-hidden">
                        <div className="h-full rounded-full bg-primary w-[45%] animate-[pulse_2s_cubic-bezier(0.4,0,0.6,1)_infinite]"></div>
                    </div>
                    <p className="text-center text-xs text-slate-400 dark:text-slate-500 font-medium uppercase tracking-widest">
                        Loading Awareness...
                    </p>
                </div>
            </div>

             <div className="absolute bottom-8 w-full text-center">
                <p className="text-slate-400 dark:text-slate-600 text-xs font-medium opacity-80 flex items-center justify-center gap-1">
                    <span className="material-symbols-outlined !text-[14px]">bolt</span>
                    Powered by AI v1.0
                </p>
            </div>
        </div>
    );
};

// Layout Component
const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const location = useLocation();
    // Hide bottom nav on Splash, Camera, and Result screens
    const hideNav = [AppRoute.SPLASH, AppRoute.CAMERA, AppRoute.RESULT].includes(location.pathname as AppRoute);

    return (
        <div className="mx-auto h-screen max-w-md w-full flex flex-col overflow-hidden bg-background-light dark:bg-background-dark shadow-2xl relative">
            {children}
            {!hideNav && <BottomNav />}
        </div>
    );
};

// App Context definition
export const AppContext = React.createContext<{
    dailyLog: DailyLog;
    addToLog: (item: FoodItem) => void;
    currentScannedItem: FoodItem | null;
    setScannedItem: (item: FoodItem) => void;
}>({
    dailyLog: INITIAL_LOG,
    addToLog: () => {},
    currentScannedItem: null,
    setScannedItem: () => {},
});

const App: React.FC = () => {
    const [loading, setLoading] = useState(true);
    const [dailyLog, setDailyLog] = useState<DailyLog>(INITIAL_LOG);
    const [currentScannedItem, setCurrentScannedItem] = useState<FoodItem | null>(null);

    const addToLog = (item: FoodItem) => {
        setDailyLog(prev => ({
            ...prev,
            items: [item, ...prev.items]
        }));
    };

    if (loading) {
        return <SplashScreen onComplete={() => setLoading(false)} />;
    }

    return (
        <AppContext.Provider value={{ dailyLog, addToLog, currentScannedItem, setScannedItem: setCurrentScannedItem }}>
            <Router>
                <AppLayout>
                    <Routes>
                        <Route path={AppRoute.SPLASH} element={<Navigate to={AppRoute.HOME} />} />
                        <Route path={AppRoute.HOME} element={<Home />} />
                        <Route path={AppRoute.CAMERA} element={<Camera />} />
                        <Route path={AppRoute.RESULT} element={<Result />} />
                        <Route path={AppRoute.PROFILE} element={<Profile />} />
                        <Route path={AppRoute.WEEKLY} element={<WeeklySummary />} />
                        <Route path="*" element={<Navigate to={AppRoute.HOME} />} />
                    </Routes>
                </AppLayout>
            </Router>
        </AppContext.Provider>
    );
};

export default App;