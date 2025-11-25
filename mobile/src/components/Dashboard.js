import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Flame, Droplets, Zap } from 'lucide-react-native';
import { FONTS } from '../constants/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import { SavedMeals } from './SavedMeals';

export const Dashboard = ({ dailyCalories, calorieGoal, meals, onLogMeal }) => {
    const { theme } = useTheme();
    const progress = Math.min((dailyCalories / calorieGoal) * 100, 100);

    return (
        <ScrollView style={[styles.container, { backgroundColor: theme.bg }]} contentContainerStyle={styles.content}>
            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={[styles.greeting, { color: theme.text }]}>Hello, Alex</Text>
                    <Text style={[styles.subgreeting, { color: theme.textMuted }]}>Let's hit your goals today</Text>
                </View>
                <LinearGradient
                    colors={[theme.primary, theme.secondary]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.avatar}
                />
            </View>

            {/* Main Stats Card */}
            <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
                <View style={styles.cardHeader}>
                    <Text style={[styles.cardLabel, { color: theme.textMuted }]}>Calories</Text>
                    <Text style={[styles.cardValueHighlight, { color: theme.primary }]}>{calorieGoal - dailyCalories} left</Text>
                </View>

                <View style={styles.statsRow}>
                    <Text style={[styles.bigNumber, { color: theme.text }]}>{dailyCalories}</Text>
                    <Text style={[styles.goalText, { color: theme.textMuted }]}>/ {calorieGoal} kcal</Text>
                </View>

                {/* Progress Bar */}
                <View style={[styles.progressBarBg, { backgroundColor: theme.bg }]}>
                    <LinearGradient
                        colors={[theme.primary, theme.secondary]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={[styles.progressBarFill, { width: `${progress}%` }]}
                    />
                </View>

                {/* Macros */}
                <View style={[styles.macrosContainer, { borderTopColor: theme.cardBorder }]}>
                    <View style={styles.macroItem}>
                        <Flame size={20} color={theme.secondary} style={styles.macroIcon} />
                        <Text style={[styles.macroLabel, { color: theme.textMuted }]}>Protein</Text>
                        <Text style={[styles.macroValue, { color: theme.text }]}>124g</Text>
                    </View>
                    <View style={styles.macroItem}>
                        <Droplets size={20} color="#60A5FA" style={styles.macroIcon} />
                        <Text style={[styles.macroLabel, { color: theme.textMuted }]}>Water</Text>
                        <Text style={[styles.macroValue, { color: theme.text }]}>1.2L</Text>
                    </View>
                    <View style={styles.macroItem}>
                        <Zap size={20} color="#FACC15" style={styles.macroIcon} />
                        <Text style={[styles.macroLabel, { color: theme.textMuted }]}>Carbs</Text>
                        <Text style={[styles.macroValue, { color: theme.text }]}>85g</Text>
                    </View>
                </View>
            </View>

            {/* Saved Meals (Quick Add) */}
            <SavedMeals onLogMeal={onLogMeal} />

            {/* Recent Meals */}
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Recent Meals</Text>
            <View style={styles.mealsList}>
                {meals.map((meal, index) => (
                    <View key={index} style={[styles.mealItem, { backgroundColor: theme.surface, borderColor: theme.border }]}>
                        <View style={styles.mealLeft}>
                            <View style={[styles.mealIcon, { backgroundColor: theme.bg }]}>
                                <Text style={{ fontSize: 20 }}>🥗</Text>
                            </View>
                            <View>
                                <Text style={[styles.mealName, { color: theme.text }]}>{meal.name}</Text>
                                <Text style={[styles.mealTime, { color: theme.textMuted }]}>{meal.time}</Text>
                            </View>
                        </View>
                        <Text style={[styles.mealCalories, { color: theme.text }]}>{meal.calories} kcal</Text>
                    </View>
                ))}
                {meals.length === 0 && (
                    <Text style={[styles.emptyText, { color: theme.textMuted }]}>No meals logged yet today.</Text>
                )}
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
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
        fontFamily: FONTS.heading,
    },
    subgreeting: {
        fontSize: 14,
        fontFamily: FONTS.body,
    },
    avatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
    },
    card: {
        borderRadius: 24,
        padding: 24,
        borderWidth: 1,
        marginBottom: 32,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    cardLabel: {
        fontSize: 14,
    },
    cardValueHighlight: {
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
        marginRight: 8,
    },
    goalText: {
    },
    progressBarBg: {
        height: 12,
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
    },
    macroItem: {
        alignItems: 'center',
        flex: 1,
    },
    macroIcon: {
        marginBottom: 8,
    },
    macroLabel: {
        fontSize: 12,
        marginBottom: 4,
    },
    macroValue: {
        fontWeight: '600',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 16,
    },
    mealsList: {
        gap: 12,
    },
    mealItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
    },
    mealLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    mealIcon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    mealName: {
        fontWeight: '500',
        fontSize: 16,
    },
    mealTime: {
        fontSize: 12,
    },
    mealCalories: {
        fontWeight: '600',
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 20,
    },
});
