import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { X, Check, Loader2 } from 'lucide-react-native';
import { COLORS, FONTS } from '../constants/theme';

export const CameraScanner = ({ onScanComplete, onClose }) => {
    const [permission, requestPermission] = useCameraPermissions();
    const [isScanning, setIsScanning] = useState(false);
    const [scannedData, setScannedData] = useState(null);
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
            <View style={styles.container}>
                <Text style={styles.text}>We need your permission to show the camera</Text>
                <TouchableOpacity onPress={requestPermission} style={styles.button}>
                    <Text style={styles.buttonText}>Grant Permission</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const handleCapture = async () => {
        if (cameraRef) {
            setIsScanning(true);
            // In a real app, we would take a picture here:
            // const photo = await cameraRef.takePictureAsync();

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
                            <ActivityIndicator size="large" color={COLORS.primary} />
                            <Text style={styles.scanningText}>ANALYZING FOOD...</Text>
                        </View>
                    )}

                    {/* Scanner Frame */}
                    <View style={styles.frameContainer}>
                        <View style={[styles.corner, styles.topLeft]} />
                        <View style={[styles.corner, styles.topRight]} />
                        <View style={[styles.corner, styles.bottomLeft]} />
                        <View style={[styles.corner, styles.bottomRight]} />
                    </View>
                </View>
            </CameraView>

            {/* Controls / Result */}
            <View style={styles.controls}>
                {!scannedData ? (
                    <View style={styles.captureContainer}>
                        <Text style={styles.hintText}>Point camera at your food</Text>
                        <TouchableOpacity
                            onPress={handleCapture}
                            disabled={isScanning}
                            style={styles.captureButton}
                        >
                            <View style={styles.captureInner} />
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View style={styles.resultContainer}>
                        <View style={styles.resultHeader}>
                            <View>
                                <Text style={styles.foodName}>{scannedData.name}</Text>
                                <Text style={styles.foodCalories}>{scannedData.calories} kcal</Text>
                            </View>
                            <View style={styles.checkIcon}>
                                <Check size={24} color={COLORS.primary} />
                            </View>
                        </View>

                        <View style={styles.macrosRow}>
                            <View style={styles.macroItem}>
                                <Text style={styles.macroLabel}>Protein</Text>
                                <Text style={styles.macroValue}>{scannedData.protein}g</Text>
                            </View>
                            <View style={styles.macroItem}>
                                <Text style={styles.macroLabel}>Carbs</Text>
                                <Text style={styles.macroValue}>{scannedData.carbs}g</Text>
                            </View>
                            <View style={styles.macroItem}>
                                <Text style={styles.macroLabel}>Fat</Text>
                                <Text style={styles.macroValue}>{scannedData.fat}g</Text>
                            </View>
                        </View>

                        <TouchableOpacity
                            onPress={() => onScanComplete(scannedData)}
                            style={styles.logButton}
                        >
                            <Text style={styles.logButtonText}>Log Meal</Text>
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
        color: COLORS.primary,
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
        borderColor: COLORS.primary,
        borderWidth: 4,
    },
    topLeft: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0, borderTopLeftRadius: 20 },
    topRight: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0, borderTopRightRadius: 20 },
    bottomLeft: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0, borderBottomLeftRadius: 20 },
    bottomRight: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0, borderBottomRightRadius: 20 },

    controls: {
        backgroundColor: COLORS.surface,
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
        color: COLORS.textMuted,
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
    resultHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    foodName: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.text,
        marginBottom: 4,
    },
    foodCalories: {
        fontSize: 18,
        color: COLORS.primary,
        fontWeight: '600',
    },
    checkIcon: {
        backgroundColor: 'rgba(0, 255, 157, 0.1)',
        padding: 8,
        borderRadius: 12,
    },
    macrosRow: {
        flexDirection: 'row',
        gap: 12,
    },
    macroItem: {
        flex: 1,
        backgroundColor: COLORS.bg,
        padding: 12,
        borderRadius: 12,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    macroLabel: {
        color: COLORS.textMuted,
        fontSize: 12,
        marginBottom: 4,
    },
    macroValue: {
        color: COLORS.text,
        fontWeight: '600',
    },
    logButton: {
        backgroundColor: COLORS.primary,
        padding: 16,
        borderRadius: 16,
        alignItems: 'center',
        marginTop: 8,
    },
    logButtonText: {
        color: COLORS.bg,
        fontWeight: 'bold',
        fontSize: 16,
    },
    text: {
        color: COLORS.text,
        textAlign: 'center',
    },
    button: {
        backgroundColor: COLORS.primary,
        padding: 10,
        borderRadius: 5,
        marginTop: 10,
    },
    buttonText: {
        color: COLORS.bg,
        fontWeight: 'bold',
    }
});
