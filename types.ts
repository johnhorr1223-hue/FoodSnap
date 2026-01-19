export interface Macronutrients {
    protein: number;
    fat: number;
    carbs: number;
}

export interface FoodItem {
    id: string;
    name: string;
    calories: number;
    macros: Macronutrients;
    image: string; // URL or base64
    timestamp: number;
    mealType: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
    sources?: { uri: string; title: string }[];
}

export interface DailyLog {
    items: FoodItem[];
    targetCalories: number;
}

export interface UserStats {
    streak: number;
    goalsCompletion: number;
    weight: number;
}

export enum AppRoute {
    SPLASH = '/',
    HOME = '/home',
    CAMERA = '/camera',
    RESULT = '/result',
    PROFILE = '/profile',
    WEEKLY = '/weekly'
}

// For passing data between routes (simplified state management)
export interface AppState {
    dailyLog: DailyLog;
    userStats: UserStats;
    currentScannedItem: FoodItem | null;
}