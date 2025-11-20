import React, { useState, useEffect } from 'react';
import { Camera, X, Check, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CameraScannerProps {
    onScanComplete: (meal: { name: string; calories: number; protein: number; carbs: number; fat: number }) => void;
    onClose: () => void;
}

export const CameraScanner: React.FC<CameraScannerProps> = ({ onScanComplete, onClose }) => {
    const [isScanning, setIsScanning] = useState(false);
    const [scannedData, setScannedData] = useState<null | { name: string; calories: number; protein: number; carbs: number; fat: number }>(null);

    const handleCapture = () => {
        setIsScanning(true);
        // Simulate AI analysis
        setTimeout(() => {
            setScannedData({
                name: "Grilled Chicken Salad",
                calories: 450,
                protein: 35,
                carbs: 12,
                fat: 22
            });
            setIsScanning(false);
        }, 2500);
    };

    return (
        <div className="fixed inset-0 bg-black z-50 flex flex-col">
            {/* Camera Viewfinder (Mock) */}
            <div className="relative flex-1 bg-gray-900 overflow-hidden">
                {/* Mock Camera Feed Image/Gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <p className="text-white/30 text-sm">Camera Feed Simulation</p>
                </div>

                {/* Scanning Overlay */}
                <AnimatePresence>
                    {isScanning && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 backdrop-blur-sm z-10"
                        >
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                            >
                                <Loader2 size={48} className="text-primary" />
                            </motion.div>
                            <p className="mt-4 text-primary font-medium tracking-wider">ANALYZING FOOD...</p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Scanner Frame */}
                <div className="absolute inset-8 border-2 border-white/20 rounded-3xl pointer-events-none">
                    <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-xl" />
                    <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-xl" />
                    <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-xl" />
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-xl" />
                </div>

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 p-2 bg-black/40 rounded-full text-white backdrop-blur-md z-20"
                >
                    <X size={24} />
                </button>
            </div>

            {/* Controls / Result */}
            <div className="bg-surface p-6 rounded-t-3xl -mt-6 relative z-30 border-t border-white/10">
                {!scannedData ? (
                    <div className="flex flex-col items-center gap-6">
                        <div className="text-center">
                            <h3 className="text-xl font-semibold text-white">Scan Meal</h3>
                            <p className="text-text-muted text-sm mt-1">Point camera at your food to analyze</p>
                        </div>

                        <button
                            onClick={handleCapture}
                            disabled={isScanning}
                            className="w-20 h-20 rounded-full border-4 border-white/20 flex items-center justify-center relative group"
                        >
                            <div className="w-16 h-16 bg-white rounded-full group-active:scale-90 transition-transform" />
                        </button>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <div className="flex items-start justify-between">
                            <div>
                                <h3 className="text-2xl font-bold text-white">{scannedData.name}</h3>
                                <p className="text-primary font-medium text-lg">{scannedData.calories} kcal</p>
                            </div>
                            <div className="bg-primary/10 p-2 rounded-lg">
                                <Check className="text-primary" size={24} />
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                            <div className="bg-bg p-3 rounded-xl text-center border border-border">
                                <span className="block text-xs text-text-muted mb-1">Protein</span>
                                <span className="text-lg font-semibold text-white">{scannedData.protein}g</span>
                            </div>
                            <div className="bg-bg p-3 rounded-xl text-center border border-border">
                                <span className="block text-xs text-text-muted mb-1">Carbs</span>
                                <span className="text-lg font-semibold text-white">{scannedData.carbs}g</span>
                            </div>
                            <div className="bg-bg p-3 rounded-xl text-center border border-border">
                                <span className="block text-xs text-text-muted mb-1">Fat</span>
                                <span className="text-lg font-semibold text-white">{scannedData.fat}g</span>
                            </div>
                        </div>

                        <button
                            onClick={() => onScanComplete(scannedData)}
                            className="w-full btn-primary py-4 text-lg"
                        >
                            Log Meal
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};
