import React from 'react';

const Profile: React.FC = () => {
    return (
        <div className="flex flex-col h-full bg-white dark:bg-background-dark font-display text-[#141811] dark:text-white overflow-y-auto no-scrollbar pb-32">
             {/* Header */}
            <header className="flex items-center justify-between px-6 py-4 sticky top-0 z-10 bg-white/95 dark:bg-background-dark/95 backdrop-blur">
                <h1 className="text-xl font-extrabold tracking-tight">Profile</h1>
                <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                    <span className="material-symbols-outlined">settings</span>
                </button>
            </header>

            {/* Hero */}
            <section className="flex flex-col items-center px-6 pt-2 pb-6">
                <div className="relative group cursor-pointer">
                    <div className="h-28 w-28 rounded-full p-1 border-2 border-primary/50">
                        <img 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7C3v_HYo0kLmrvPweAjpqav04rSmqV_o6Smrin4fovHAKlqdc4AO4sVc-r1oygQI5347c6IHe_b_IcoQw1pCHGin8RWmOr5MaNdwvPygAIR7HQdZ-hIGBkp9aJyL3Wshr10wzY9EAI2IIXCcUjf5Sctxya-PQdRblgDh_vSvqI10NSoF_atuGtIlEMbZYx_m4WMK_67evsh7Y3BzuBXXUTEOfE78h1e1swguNQrxz2tchPGE6H5tfb4Ybl-kHjJRP3H_LNrLz6Dw" 
                            alt="Profile" 
                            className="h-full w-full rounded-full object-cover"
                        />
                    </div>
                    <div className="absolute bottom-0 right-0 bg-primary text-[#141811] rounded-full p-1.5 border-2 border-white dark:border-background-dark flex items-center justify-center shadow-sm">
                        <span className="material-symbols-outlined text-[16px] font-bold">edit</span>
                    </div>
                </div>
                <div className="mt-4 text-center">
                    <h2 className="text-2xl font-extrabold text-[#141811] dark:text-white">Alex Johnson</h2>
                    <div className="flex items-center justify-center gap-2 mt-1">
                        <span className="bg-cream dark:bg-gray-800 px-3 py-1 rounded-full text-xs font-bold text-[#141811] dark:text-primary tracking-wide uppercase">Pro Member</span>
                    </div>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-2 font-medium">Daily Goal: 2000 kcal</p>
                </div>
            </section>

             {/* Stats */}
            <section className="px-6 pb-6">
                <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-3 rounded-3xl bg-cream dark:bg-gray-800 p-5 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                        <div className="flex items-center gap-2 text-[#141811] dark:text-white">
                            <span className="material-symbols-filled text-orange-500 material-symbols-outlined">local_fire_department</span>
                            <span className="text-sm font-bold">Streak</span>
                        </div>
                        <div>
                            <p className="text-3xl font-extrabold text-[#141811] dark:text-white leading-none">12</p>
                            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mt-1">Days in a row</p>
                        </div>
                    </div>
                    <div className="flex flex-col gap-3 rounded-3xl bg-cream dark:bg-gray-800 p-5 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
                        <div className="flex items-center gap-2 text-[#141811] dark:text-white">
                            <span className="material-symbols-filled text-primary material-symbols-outlined">check_circle</span>
                            <span className="text-sm font-bold">Goals</span>
                        </div>
                        <div>
                            <p className="text-3xl font-extrabold text-[#141811] dark:text-white leading-none">85%</p>
                            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mt-1">Completion rate</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Menu */}
            <section className="px-6 flex flex-col gap-3">
                <button className="flex items-center justify-between w-full p-4 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl shadow-sm group active:scale-[0.98] transition-all">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-cream dark:bg-gray-700 flex items-center justify-center text-[#141811] dark:text-white group-hover:bg-primary transition-colors">
                            <span className="material-symbols-outlined">nutrition</span>
                        </div>
                        <span className="text-base font-bold text-[#141811] dark:text-white">My Food Data</span>
                    </div>
                    <span className="material-symbols-outlined text-gray-400">chevron_right</span>
                </button>
                <button className="flex items-center justify-between w-full p-4 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl shadow-sm group active:scale-[0.98] transition-all">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-cream dark:bg-gray-700 flex items-center justify-center text-[#141811] dark:text-white group-hover:bg-primary transition-colors">
                            <span className="material-symbols-outlined">tune</span>
                        </div>
                        <span className="text-base font-bold text-[#141811] dark:text-white">Preferences</span>
                    </div>
                    <span className="material-symbols-outlined text-gray-400">chevron_right</span>
                </button>
                 <button className="flex items-center justify-between w-full p-4 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-2xl shadow-sm group active:scale-[0.98] transition-all">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-cream dark:bg-gray-700 flex items-center justify-center text-[#141811] dark:text-white group-hover:bg-primary transition-colors">
                            <span className="material-symbols-outlined">help</span>
                        </div>
                        <span className="text-base font-bold text-[#141811] dark:text-white">Help & Support</span>
                    </div>
                    <span className="material-symbols-outlined text-gray-400">chevron_right</span>
                </button>
            </section>
        </div>
    );
};

export default Profile;
