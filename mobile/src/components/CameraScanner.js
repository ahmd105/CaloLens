import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { X, Check, Loader2, AlertCircle, RefreshCw } from 'lucide-react-native';
import { useTheme } from '../context/ThemeContext';

export const CameraScanner = ({ onScanComplete, onClose }) => {
    const { theme } = useTheme();
    const [permission, requestPermission] = useCameraPermissions();
    const [isScanning, setIsScanning] = useState(false);
    const [scannedData, setScannedData] = useState(null);
    const [error, setError] = useState(null);
    const [cameraRef, setCameraRef] = useState(null);

    useEffect(() => {
        if (!permission) {
            requestPermission();
        }
    }, [permission]);

    if (!permission) {
        return <View />;
    }

    if (!permission.granted) {
        return (
            <View style={[styles.container, { backgroundColor: theme.bg }]}>
                <Text style={[styles.text, { color: theme.text }]}>We need your permission to show the camera</Text>
                <TouchableOpacity onPress={requestPermission} style={[styles.button, { backgroundColor: theme.primary }]}>
                    <Text style={[styles.buttonText, { color: theme.bg }]}>Grant Permission</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const handleCapture = async () => {
        if (cameraRef) {
            setIsScanning(true);
            setError(null);
            setScannedData(null);

            // Simulate AI analysis
            setTimeout(() => {
                const randomOutcome = Math.random();

                if (randomOutcome > 0.7) {
                    // 30% chance of failure
                    setError("No food detected. Please try again.");
                    setIsScanning(false);
                } else {
                    // Success
                    setScannedData({
                        name: "Grilled Chicken Salad",
                        calories: 450,
                        protein: 35,
                        carbs: 12,
                        fat: 22
                    });
                    setIsScanning(false);
                }
            }, 2000);
        }
    };

    return (
        <View style={styles.container}>
            <CameraView
                style={styles.camera}
                facing="back"
                ref={(ref) => setCameraRef(ref)}
            >
                <View style={styles.overlay}>
                    {/* Close Button */}
                    <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                        <X size={24} color="#FFF" />
                    </TouchableOpacity>

                    {/* Scanning Animation Overlay */}
                    {isScanning && (
                        <View style={styles.scanningOverlay}>
                            <ActivityIndicator size="large" color={theme.primary} />
                            <Text style={[styles.scanningText, { color: theme.primary }]}>ANALYZING FOOD...</Text>
                        </View>
                    )}

                    {/* Scanner Frame */}
                    <View style={styles.frameContainer}>
                        <View style={[styles.corner, styles.topLeft, { borderColor: theme.primary }]} />
                        <View style={[styles.corner, styles.topRight, { borderColor: theme.primary }]} />
                        <View style={[styles.corner, styles.bottomLeft, { borderColor: theme.primary }]} />
                        <View style={[styles.corner, styles.bottomRight, { borderColor: theme.primary }]} />
                    </View>
                </View>
            </CameraView>

            {/* Controls / Result */}
            <View style={[styles.controls, { backgroundColor: theme.surface }]}>
                {!scannedData && !error ? (
                    <View style={styles.captureContainer}>
                        <Text style={[styles.hintText, { color: theme.textMuted }]}>Point camera at your food</Text>
                        <TouchableOpacity
                            onPress={handleCapture}
                            disabled={isScanning}
                            style={styles.captureButton}
                        >
                            <View style={styles.captureInner} />
                        </TouchableOpacity>
                    </View>
                ) : error ? (
                    <View style={styles.resultContainer}>
                        <View style={styles.errorContainer}>
                            <AlertCircle size={48} color={theme.secondary} />
                            <Text style={[styles.errorText, { color: theme.text }]}>{error}</Text>
                        </View>
                        <TouchableOpacity
                            onPress={handleCapture}
                            style={[styles.logButton, { backgroundColor: theme.primary }]}
                        >
                            <RefreshCw size={20} color={theme.bg} style={{ marginRight: 8 }} />
                            <Text style={[styles.logButtonText, { color: theme.bg }]}>Try Again</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View style={styles.resultContainer}>
                        <View style={styles.resultHeader}>
                            <View>
                                <Text style={[styles.foodName, { color: theme.text }]}>{scannedData.name}</Text>
                                <Text style={[styles.foodCalories, { color: theme.primary }]}>{scannedData.calories} kcal</Text>
                            </View>
                            <View style={[styles.checkIcon, { backgroundColor: 'rgba(0, 255, 157, 0.1)' }]}>
                                <Check size={24} color={theme.primary} />
                            </View>
                        </View>

                        <View style={styles.macrosRow}>
                            <View style={[styles.macroItem, { backgroundColor: theme.bg, borderColor: theme.border }]}>
                                <Text style={[styles.macroLabel, { color: theme.textMuted }]}>Protein</Text>
                                <Text style={[styles.macroValue, { color: theme.text }]}>{scannedData.protein}g</Text>
                            </View>
                            <View style={[styles.macroItem, { backgroundColor: theme.bg, borderColor: theme.border }]}>
                                <Text style={[styles.macroLabel, { color: theme.textMuted }]}>Carbs</Text>
                                <Text style={[styles.macroValue, { color: theme.text }]}>{scannedData.carbs}g</Text>
                            </View>
                            <View style={[styles.macroItem, { backgroundColor: theme.bg, borderColor: theme.border }]}>
                                <Text style={[styles.macroLabel, { color: theme.textMuted }]}>Fat</Text>
                                <Text style={[styles.macroValue, { color: theme.text }]}>{scannedData.fat}g</Text>
                            </View>
                        </View>

                        <TouchableOpacity
                            onPress={() => onScanComplete(scannedData)}
                            style={[styles.logButton, { backgroundColor: theme.primary }]}
                        >
                            <Text style={[styles.logButtonText, { color: theme.bg }]}>Log Meal</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    camera: {
        flex: 1,
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    closeButton: {
        position: 'absolute',
        top: 50,
        right: 20,
        padding: 10,
        backgroundColor: 'rgba(0,0,0,0.5)',
        borderRadius: 20,
        zIndex: 10,
    },
    scanningOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.7)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 5,
    },
    scanningText: {
        marginTop: 16,
        fontWeight: 'bold',
        letterSpacing: 2,
    },
    frameContainer: {
        width: 280,
        height: 280,
        position: 'relative',
    },
    corner: {
        position: 'absolute',
        width: 30,
        height: 30,
        borderWidth: 4,
    },
    topLeft: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0, borderTopLeftRadius: 20 },
    topRight: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0, borderTopRightRadius: 20 },
    bottomLeft: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0, borderBottomLeftRadius: 20 },
    bottomRight: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0, borderBottomRightRadius: 20 },

    controls: {
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        padding: 24,
        marginTop: -30,
    },
    captureContainer: {
        alignItems: 'center',
        paddingBottom: 20,
    },
    hintText: {
        marginBottom: 20,
    },
    captureButton: {
        width: 80,
        height: 80,
        borderRadius: 40,
        borderWidth: 4,
        borderColor: 'rgba(255,255,255,0.3)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    captureInner: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#FFF',
    },
    resultContainer: {
        gap: 20,
    },
    errorContainer: {
        alignItems: 'center',
        padding: 20,
        gap: 12,
    },
    errorText: {
        fontSize: 18,
        fontWeight: '600',
        textAlign: 'center',
    },
    resultHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    foodName: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    foodCalories: {
        fontSize: 18,
        fontWeight: '600',
    },
    checkIcon: {
        padding: 8,
        borderRadius: 12,
    },
    macrosRow: {
        flexDirection: 'row',
        gap: 12,
    },
    macroItem: {
        flex: 1,
        padding: 12,
        borderRadius: 12,
        alignItems: 'center',
        borderWidth: 1,
    },
    macroLabel: {
        fontSize: 12,
        marginBottom: 4,
    },
    macroValue: {
        fontWeight: '600',
    },
    logButton: {
        padding: 16,
        borderRadius: 16,
        alignItems: 'center',
        marginTop: 8,
        flexDirection: 'row',
        justifyContent: 'center',
    },
    logButtonText: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    text: {
        textAlign: 'center',
    },
    button: {
        padding: 10,
        borderRadius: 5,
        marginTop: 10,
    },
    buttonText: {
        fontWeight: 'bold',
    }
});
