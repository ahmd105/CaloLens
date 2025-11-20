import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Flame, Droplets, Zap } from 'lucide-react-native';
import { COLORS, FONTS, SHADOWS } from '../constants/theme';
import { LinearGradient } from 'expo-linear-gradient';

export const Dashboard = ({ dailyCalories, calorieGoal, meals }) => {
    const progress = Math.min((dailyCalories / calorieGoal) * 100, 100);

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>Hello, Alex</Text>
                    <Text style={styles.subgreeting}>Let's hit your goals today</Text>
                </View>
                <LinearGradient
                    colors={[COLORS.primary, COLORS.secondary]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.avatar}
                />
            </View>

            {/* Main Stats Card */}
            <View style={styles.card}>
                <View style={styles.cardHeader}>
                    <Text style={styles.cardLabel}>Calories</Text>
                    <Text style={styles.cardValueHighlight}>{calorieGoal - dailyCalories} left</Text>
                </View>

                <View style={styles.statsRow}>
                    <Text style={styles.bigNumber}>{dailyCalories}</Text>
                    <Text style={styles.goalText}>/ {calorieGoal} kcal</Text>
                </View>

                {/* Progress Bar */}
                <View style={styles.progressBarBg}>
                    <LinearGradient
                        colors={[COLORS.primary, COLORS.secondary]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={[styles.progressBarFill, { width: `${progress}%` }]}
                    />
                </View>

                {/* Macros */}
                <View style={styles.macrosContainer}>
                    <View style={styles.macroItem}>
                        <Flame size={20} color={COLORS.secondary} style={styles.macroIcon} />
                        <Text style={styles.macroLabel}>Protein</Text>
                        <Text style={styles.macroValue}>124g</Text>
                    </View>
                    <View style={styles.macroItem}>
                        <Droplets size={20} color="#60A5FA" style={styles.macroIcon} />
                        <Text style={styles.macroLabel}>Water</Text>
                        <Text style={styles.macroValue}>1.2L</Text>
                    </View>
                    <View style={styles.macroItem}>
                        <Zap size={20} color="#FACC15" style={styles.macroIcon} />
                        <Text style={styles.macroLabel}>Carbs</Text>
                        <Text style={styles.macroValue}>85g</Text>
                    </View>
                </View>
            </View>

            {/* Recent Meals */}
            <Text style={styles.sectionTitle}>Recent Meals</Text>
            <View style={styles.mealsList}>
                {meals.map((meal, index) => (
                    <View key={index} style={styles.mealItem}>
                        <View style={styles.mealLeft}>
                            <View style={styles.mealIcon}>
                                <Text style={{ fontSize: 20 }}>🥗</Text>
                            </View>
                            <View>
                                <Text style={styles.mealName}>{meal.name}</Text>
                                <Text style={styles.mealTime}>{meal.time}</Text>
                            </View>
                        </View>
                        <Text style={styles.mealCalories}>{meal.calories} kcal</Text>
                    </View>
                ))}
                {meals.length === 0 && (
                    <Text style={styles.emptyText}>No meals logged yet today.</Text>
                )}
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.bg,
    },
    content: {
        padding: 24,
        paddingTop: 60,
        paddingBottom: 100,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 32,
    },
    greeting: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.text,
        fontFamily: FONTS.heading,
    },
    subgreeting: {
        fontSize: 14,
        color: COLORS.textMuted,
        fontFamily: FONTS.body,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
    },
    card: {
        backgroundColor: 'rgba(21, 22, 33, 0.7)',
        borderRadius: 24,
        padding: 24,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
        marginBottom: 32,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    cardLabel: {
        color: COLORS.textMuted,
        fontSize: 14,
    },
    cardValueHighlight: {
        color: COLORS.primary,
        fontWeight: 'bold',
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        marginBottom: 24,
    },
    bigNumber: {
        fontSize: 36,
        fontWeight: 'bold',
        color: COLORS.text,
        marginRight: 8,
    },
    goalText: {
        color: COLORS.textMuted,
    },
    progressBarBg: {
        height: 12,
        backgroundColor: COLORS.bg,
        borderRadius: 6,
        overflow: 'hidden',
        marginBottom: 24,
    },
    progressBarFill: {
        height: '100%',
        borderRadius: 6,
    },
    macrosContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingTop: 24,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255, 255, 255, 0.05)',
    },
    macroItem: {
        alignItems: 'center',
        flex: 1,
    },
    macroIcon: {
        marginBottom: 8,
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
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: COLORS.text,
        marginBottom: 16,
    },
    mealsList: {
        gap: 12,
    },
    mealItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    mealLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    mealIcon: {
        width: 40,
        height: 40,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    mealName: {
        color: COLORS.text,
        fontWeight: '500',
        fontSize: 16,
    },
    mealTime: {
        color: COLORS.textMuted,
        fontSize: 12,
    },
    mealCalories: {
        color: COLORS.text,
        fontWeight: '600',
    },
    emptyText: {
        color: COLORS.textMuted,
        textAlign: 'center',
        marginTop: 20,
    },
});
