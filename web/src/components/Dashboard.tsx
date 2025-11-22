import React from 'react';
import { Flame, Droplets, Zap } from 'lucide-react';

interface DashboardProps {
    dailyCalories: number;
    calorieGoal: number;
    meals: Array<{ id: number; name: string; calories: number; time: string }>;
}

export const Dashboard: React.FC<DashboardProps> = ({ dailyCalories, calorieGoal, meals }) => {
    const progress = Math.min((dailyCalories / calorieGoal) * 100, 100);

    return (
        <div className="p-6 space-y-8 pt-12">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-white">Hello, Alex</h1>
                    <p className="text-text-muted">Let's hit your goals today</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary" />
            </div>

            {/* Main Stats Card */}
            <div className="glass-panel p-6 rounded-3xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-3xl rounded-full -mr-10 -mt-10" />

                <div className="relative z-10">
                    <div className="flex justify-between items-end mb-2">
                        <span className="text-text-muted font-medium">Calories</span>
                        <span className="text-primary font-bold">{calorieGoal - dailyCalories} left</span>
                    </div>

                    <div className="flex items-baseline gap-1 mb-6">
                        <span className="text-4xl font-bold text-white">{dailyCalories}</span>
                        <span className="text-text-muted">/ {calorieGoal} kcal</span>
                    </div>

                    {/* Progress Bar */}
                    <div className="h-3 bg-bg rounded-full overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-1000 ease-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>

                    {/* Macros Mini-Stats */}
                    <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/5">
                        <div className="text-center">
                            <div className="flex justify-center mb-2 text-secondary">
                                <Flame size={20} />
                            </div>
                            <span className="text-xs text-text-muted block">Protein</span>
                            <span className="font-semibold">124g</span>
                        </div>
                        <div className="text-center">
                            <div className="flex justify-center mb-2 text-blue-400">
                                <Droplets size={20} />
                            </div>
                            <span className="text-xs text-text-muted block">Water</span>
                            <span className="font-semibold">1.2L</span>
                        </div>
                        <div className="text-center">
                            <div className="flex justify-center mb-2 text-yellow-400">
                                <Zap size={20} />
                            </div>
                            <span className="text-xs text-text-muted block">Carbs</span>
                            <span className="font-semibold">85g</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Meals */}
            <div>
                <h2 className="text-lg font-semibold text-white mb-4">Recent Meals</h2>
                <div className="space-y-3">
                    {meals.map((meal) => (
                        <div key={meal.id} className="bg-surface p-4 rounded-2xl flex justify-between items-center border border-border">
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-xl">
                                    🥗
                                </div>
                                <div>
                                    <h4 className="font-medium text-white">{meal.name}</h4>
                                    <p className="text-xs text-text-muted">{meal.time}</p>
                                </div>
                            </div>
                            <span className="font-semibold text-white">{meal.calories} kcal</span>
                        </div>
                    ))}

                    {meals.length === 0 && (
                        <div className="text-center py-8 text-text-muted text-sm">
                            No meals logged yet today.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
