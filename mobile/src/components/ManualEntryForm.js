import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Modal, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { X, Plus, Flame } from 'lucide-react-native';
import { COLORS, FONTS } from '../constants/theme';

export const ManualEntryForm = ({ onLogMeal, onClose, visible }) => {
    const [name, setName] = useState('');
    const [calories, setCalories] = useState('');
    const [protein, setProtein] = useState('');
    const [carbs, setCarbs] = useState('');
    const [fat, setFat] = useState('');

    const handleSubmit = () => {
        if (!name || !calories) return;

        onLogMeal({
            name,
            calories: parseInt(calories),
            protein: parseInt(protein) || 0,
            carbs: parseInt(carbs) || 0,
            fat: parseInt(fat) || 0
        });

        // Reset form
        setName('');
        setCalories('');
        setProtein('');
        setCarbs('');
        setFat('');
    };

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent={true}
            onRequestClose={onClose}
        >
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={styles.container}
            >
                <View style={styles.content}>
                    <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                        <X size={24} color={COLORS.textMuted} />
                    </TouchableOpacity>

                    <View style={styles.header}>
                        <View style={styles.iconContainer}>
                            <Flame size={24} color={COLORS.primary} />
                        </View>
                        <Text style={styles.title}>Log Meal Manually</Text>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        <View style={styles.formGroup}>
                            <Text style={styles.label}>Meal Name</Text>
                            <TextInput
                                style={styles.input}
                                value={name}
                                onChangeText={setName}
                                placeholder="e.g., Oatmeal & Berries"
                                placeholderTextColor="rgba(255,255,255,0.2)"
                            />
                        </View>

                        <View style={styles.row}>
                            <View style={[styles.formGroup, { flex: 1 }]}>
                                <Text style={styles.label}>Calories</Text>
                                <TextInput
                                    style={styles.input}
                                    value={calories}
                                    onChangeText={setCalories}
                                    placeholder="0"
                                    placeholderTextColor="rgba(255,255,255,0.2)"
                                    keyboardType="numeric"
                                />
                            </View>
                            <View style={[styles.formGroup, { flex: 1 }]}>
                                <Text style={styles.label}>Protein (g)</Text>
                                <TextInput
                                    style={styles.input}
                                    value={protein}
                                    onChangeText={setProtein}
                                    placeholder="0"
                                    placeholderTextColor="rgba(255,255,255,0.2)"
                                    keyboardType="numeric"
                                />
                            </View>
                        </View>

                        <View style={styles.row}>
                            <View style={[styles.formGroup, { flex: 1 }]}>
                                <Text style={styles.label}>Carbs (g)</Text>
                                <TextInput
                                    style={styles.input}
                                    value={carbs}
                                    onChangeText={setCarbs}
                                    placeholder="0"
                                    placeholderTextColor="rgba(255,255,255,0.2)"
                                    keyboardType="numeric"
                                />
                            </View>
                            <View style={[styles.formGroup, { flex: 1 }]}>
                                <Text style={styles.label}>Fat (g)</Text>
                                <TextInput
                                    style={styles.input}
                                    value={fat}
                                    onChangeText={setFat}
                                    placeholder="0"
                                    placeholderTextColor="rgba(255,255,255,0.2)"
                                    keyboardType="numeric"
                                />
                            </View>
                        </View>

                        <TouchableOpacity
                            onPress={handleSubmit}
                            disabled={!name || !calories}
                            style={[styles.submitButton, (!name || !calories) && styles.submitButtonDisabled]}
                        >
                            <Plus size={20} color={COLORS.bg} />
                            <Text style={styles.submitButtonText}>Add to Log</Text>
                        </TouchableOpacity>
                    </ScrollView>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0,0,0,0.8)',
    },
    content: {
        backgroundColor: COLORS.surface,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        padding: 24,
        maxHeight: '85%',
    },
    closeButton: {
        alignSelf: 'flex-end',
        padding: 8,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
        gap: 12,
    },
    iconContainer: {
        padding: 12,
        backgroundColor: 'rgba(0, 255, 157, 0.1)',
        borderRadius: 12,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.text,
    },
    formGroup: {
        marginBottom: 16,
    },
    label: {
        color: COLORS.textMuted,
        fontSize: 12,
        marginBottom: 6,
        marginLeft: 4,
    },
    input: {
        backgroundColor: COLORS.bg,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 12,
        padding: 16,
        color: COLORS.text,
        fontSize: 16,
    },
    row: {
        flexDirection: 'row',
        gap: 16,
    },
    submitButton: {
        backgroundColor: COLORS.primary,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        borderRadius: 12,
        marginTop: 16,
        gap: 8,
    },
    submitButtonDisabled: {
        opacity: 0.5,
    },
    submitButtonText: {
        color: COLORS.bg,
        fontWeight: 'bold',
        fontSize: 16,
    },
});
