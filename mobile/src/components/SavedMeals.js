import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { Star, Plus } from 'lucide-react-native';
import { useTheme } from '../context/ThemeContext';

export const SavedMeals = ({ onLogMeal }) => {
    const { theme } = useTheme();

    const savedMeals = [
        { name: "Oatmeal & Berries", calories: 350, protein: 12, carbs: 45, fat: 6 },
        { name: "Grilled Chicken", calories: 450, protein: 45, carbs: 0, fat: 10 },
        { name: "Protein Shake", calories: 180, protein: 30, carbs: 5, fat: 2 },
        { name: "Avocado Toast", calories: 320, protein: 8, carbs: 25, fat: 18 },
    ];

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={[styles.title, { color: theme.text }]}>Quick Add</Text>
                <TouchableOpacity>
                    <Text style={[styles.seeAll, { color: theme.primary }]}>See All</Text>
                </TouchableOpacity>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.list}>
                {savedMeals.map((meal, index) => (
                    <TouchableOpacity
                        key={index}
                        style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}
                        onPress={() => onLogMeal(meal)}
                    >
                        <View style={[styles.iconContainer, { backgroundColor: theme.bg }]}>
                            <Star size={16} color={theme.secondary} fill={theme.secondary} />
                        </View>
                        <Text style={[styles.mealName, { color: theme.text }]} numberOfLines={1}>{meal.name}</Text>
                        <Text style={[styles.mealCalories, { color: theme.textMuted }]}>{meal.calories} kcal</Text>

                        <View style={[styles.addButton, { backgroundColor: theme.primary }]}>
                            <Plus size={16} color={theme.bg} />
                        </View>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 24,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
    },
    seeAll: {
        fontSize: 14,
        fontWeight: '500',
    },
    list: {
        gap: 12,
    },
    card: {
        width: 140,
        padding: 12,
        borderRadius: 16,
        borderWidth: 1,
        marginRight: 4,
    },
    iconContainer: {
        width: 32,
        height: 32,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    mealName: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 4,
    },
    mealCalories: {
        fontSize: 12,
        marginBottom: 12,
    },
    addButton: {
        width: 28,
        height: 28,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'flex-end',
    },
});
