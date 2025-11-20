import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView, Platform, StatusBar } from 'react-native';
import { Home, Scan, User } from 'lucide-react-native';
import { COLORS, SHADOWS } from '../constants/theme';

export const Layout = ({ children, activeTab, onTabChange }) => {
    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={COLORS.bg} />
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.content}>
                    {children}
                </View>

                {/* Bottom Navigation */}
                <View style={styles.bottomNav}>
                    <TouchableOpacity
                        onPress={() => onTabChange('home')}
                        style={styles.navItem}
                    >
                        <Home size={24} color={activeTab === 'home' ? COLORS.primary : COLORS.textMuted} />
                        <Text style={[styles.navText, activeTab === 'home' && styles.navTextActive]}>Home</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => onTabChange('scan')}
                        style={styles.scanButtonWrapper}
                    >
                        <View style={styles.scanButton}>
                            <Scan size={28} color={COLORS.bg} strokeWidth={2.5} />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={() => onTabChange('profile')}
                        style={styles.navItem}
                    >
                        <User size={24} color={activeTab === 'profile' ? COLORS.primary : COLORS.textMuted} />
                        <Text style={[styles.navText, activeTab === 'profile' && styles.navTextActive]}>Profile</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.bg,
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
        backgroundColor: 'rgba(21, 22, 33, 0.95)',
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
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
        color: COLORS.textMuted,
        fontWeight: '500',
    },
    navTextActive: {
        color: COLORS.primary,
    },
    scanButtonWrapper: {
        top: -20,
    },
    scanButton: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: COLORS.primary,
        alignItems: 'center',
        justifyContent: 'center',
        ...SHADOWS.glow,
    },
});
