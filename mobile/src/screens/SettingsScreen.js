import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch, ScrollView } from 'react-native';
import { Moon, Sun, ChevronRight, LogOut, User } from 'lucide-react-native';
import { useTheme } from '../context/ThemeContext';
import { FONTS } from '../constants/theme';

export const SettingsScreen = ({ onBack }) => {
    const { theme, mode, toggleTheme } = useTheme();

    const SettingItem = ({ icon: Icon, label, value, onPress, showChevron = true, isDestructive = false }) => (
        <TouchableOpacity
            style={[styles.item, { borderBottomColor: theme.border }]}
            onPress={onPress}
        >
            <View style={styles.itemLeft}>
                <View style={[styles.iconContainer, { backgroundColor: theme.surface }]}>
                    <Icon size={20} color={isDestructive ? theme.secondary : theme.primary} />
                </View>
                <Text style={[styles.itemLabel, { color: isDestructive ? theme.secondary : theme.text }]}>
                    {label}
                </Text>
            </View>
            <View style={styles.itemRight}>
                {value}
                {showChevron && <ChevronRight size={20} color={theme.textMuted} />}
            </View>
        </TouchableOpacity>
    );

    return (
        <ScrollView style={[styles.container, { backgroundColor: theme.bg }]}>
            <View style={styles.header}>
                <Text style={[styles.title, { color: theme.text }]}>Settings</Text>
            </View>

            <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.textMuted }]}>Appearance</Text>
                <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
                    <View style={[styles.item, { borderBottomColor: theme.border }]}>
                        <View style={styles.itemLeft}>
                            <View style={[styles.iconContainer, { backgroundColor: theme.surface }]}>
                                {mode === 'dark' ? (
                                    <Moon size={20} color={theme.primary} />
                                ) : (
                                    <Sun size={20} color={theme.primary} />
                                )}
                            </View>
                            <Text style={[styles.itemLabel, { color: theme.text }]}>Dark Mode</Text>
                        </View>
                        <Switch
                            value={mode === 'dark'}
                            onValueChange={toggleTheme}
                            trackColor={{ false: theme.border, true: theme.primary }}
                            thumbColor={'#fff'}
                        />
                    </View>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: theme.textMuted }]}>Account</Text>
                <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
                    <SettingItem
                        icon={User}
                        label="Edit Profile"
                        onPress={() => { }}
                    />
                    <SettingItem
                        icon={LogOut}
                        label="Sign Out"
                        isDestructive
                        showChevron={false}
                        onPress={() => { }}
                    />
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        paddingTop: 60,
    },
    header: {
        marginBottom: 32,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        fontFamily: FONTS.heading,
    },
    section: {
        marginBottom: 32,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 12,
        marginLeft: 4,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    card: {
        borderRadius: 16,
        borderWidth: 1,
        overflow: 'hidden',
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderBottomWidth: 1,
    },
    itemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    iconContainer: {
        width: 36,
        height: 36,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    itemLabel: {
        fontSize: 16,
        fontWeight: '500',
    },
    itemRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
});
