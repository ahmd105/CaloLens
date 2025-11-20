import React, { useState } from 'react';
import { X, Plus, Flame } from 'lucide-react';

interface ManualEntryFormProps {
    onLogMeal: (meal: { name: string; calories: number; protein: number; carbs: number; fat: number }) => void;
    onClose: () => void;
}

export const ManualEntryForm: React.FC<ManualEntryFormProps> = ({ onLogMeal, onClose }) => {
    const [name, setName] = useState('');
    const [calories, setCalories] = useState('');
    const [protein, setProtein] = useState('');
    const [carbs, setCarbs] = useState('');
    const [fat, setFat] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !calories) return;

        onLogMeal({
            name,
            calories: parseInt(calories),
            protein: parseInt(protein) || 0,
            carbs: parseInt(carbs) || 0,
            fat: parseInt(fat) || 0
        });
    };

    return (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4">
            <div className="bg-surface w-full max-w-md rounded-3xl p-6 border border-white/10 relative animate-in slide-in-from-bottom-10 fade-in duration-300">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 text-text-muted hover:text-white transition-colors"
                >
                    <X size={24} />
                </button>

                <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-primary/10 rounded-xl text-primary">
                        <Flame size={24} />
                    </div>
                    <h2 className="text-xl font-bold text-white">Log Meal Manually</h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-xs text-text-muted mb-1.5 ml-1">Meal Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g., Oatmeal & Berries"
                            className="w-full bg-bg border border-border rounded-xl p-4 text-white placeholder:text-white/20 focus:outline-none focus:border-primary transition-colors"
                            autoFocus
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs text-text-muted mb-1.5 ml-1">Calories</label>
                            <input
                                type="number"
                                value={calories}
                                onChange={(e) => setCalories(e.target.value)}
                                placeholder="0"
                                className="w-full bg-bg border border-border rounded-xl p-4 text-white placeholder:text-white/20 focus:outline-none focus:border-primary transition-colors"
                            />
                        </div>
                        <div>
                            <label className="block text-xs text-text-muted mb-1.5 ml-1">Protein (g)</label>
                            <input
                                type="number"
                                value={protein}
                                onChange={(e) => setProtein(e.target.value)}
                                placeholder="0"
                                className="w-full bg-bg border border-border rounded-xl p-4 text-white placeholder:text-white/20 focus:outline-none focus:border-primary transition-colors"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs text-text-muted mb-1.5 ml-1">Carbs (g)</label>
                            <input
                                type="number"
                                value={carbs}
                                onChange={(e) => setCarbs(e.target.value)}
                                placeholder="0"
                                className="w-full bg-bg border border-border rounded-xl p-4 text-white placeholder:text-white/20 focus:outline-none focus:border-primary transition-colors"
                            />
                        </div>
                        <div>
                            <label className="block text-xs text-text-muted mb-1.5 ml-1">Fat (g)</label>
                            <input
                                type="number"
                                value={fat}
                                onChange={(e) => setFat(e.target.value)}
                                placeholder="0"
                                className="w-full bg-bg border border-border rounded-xl p-4 text-white placeholder:text-white/20 focus:outline-none focus:border-primary transition-colors"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={!name || !calories}
                        className="w-full btn-primary py-4 mt-4 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Plus size={20} />
                        Add to Log
                    </button>
                </form>
            </div>
        </div>
    );
};
