import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Platform, StatusBar } from 'react-native';
import { Home, Scan, User } from 'lucide-react-native';
import { SHADOWS } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

export const Layout = ({ children, activeTab, onTabChange }) => {
    const { theme } = useTheme();

    return (
        <View style={[styles.container, { backgroundColor: theme.bg }]}>
            <StatusBar barStyle={theme.statusBarStyle} backgroundColor={theme.bg} />
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.content}>
                    {children}
                </View>

                {/* Bottom Navigation */}
                <View style={[styles.bottomNav, { backgroundColor: theme.surface, borderTopColor: theme.border }]}>
                    <TouchableOpacity
                        onPress={() => onTabChange('home')}
                        style={styles.navItem}
                    >
                        <Home size={24} color={activeTab === 'home' ? theme.primary : theme.textMuted} />
                        <Text style={[styles.navText, { color: activeTab === 'home' ? theme.primary : theme.textMuted }]}>Home</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => onTabChange('scan')}
                        style={styles.scanButtonWrapper}
                    >
                        <View style={[styles.scanButton, { backgroundColor: theme.primary }]}>
                            <Scan size={28} color={theme.bg} strokeWidth={2.5} />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => onTabChange('profile')}
                        style={styles.navItem}
                    >
                        <User size={24} color={activeTab === 'profile' ? theme.primary : theme.textMuted} />
                        <Text style={[styles.navText, { color: activeTab === 'profile' ? theme.primary : theme.textMuted }]}>Profile</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
    },
    content: {
        flex: 1,
    },
    bottomNav: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        borderTopWidth: 1,
        paddingBottom: Platform.OS === 'ios' ? 0 : 16,
        paddingTop: 12,
        height: Platform.OS === 'ios' ? 85 : 70,
    },
    navItem: {
        alignItems: 'center',
        gap: 4,
    },
    navText: {
        fontSize: 10,
        fontWeight: '500',
    },
    scanButtonWrapper: {
        top: -20,
    },
    scanButton: {
        width: 64,
        height: 64,
        borderRadius: 32,
        alignItems: 'center',
        justifyContent: 'center',
        ...SHADOWS.glow,
    },
});
