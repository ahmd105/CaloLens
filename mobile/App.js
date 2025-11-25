import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Layout } from './src/components/Layout';
import { Dashboard } from './src/components/Dashboard';
import { CameraScanner } from './src/components/CameraScanner';
import { ManualEntryForm } from './src/components/ManualEntryForm';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { AuthScreen } from './src/screens/AuthScreen';
import { Plus, Settings } from 'lucide-react-native';
import { SHADOWS } from './src/constants/theme';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';

const MainApp = () => {
  const { theme } = useTheme();
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('home');
  const [showScanner, setShowScanner] = useState(false);
  const [showManualEntry, setShowManualEntry] = useState(false);
  const [dailyCalories, setDailyCalories] = useState(1250);
  const [meals, setMeals] = useState([
    { name: "Oatmeal & Berries", calories: 350, time: "8:30 AM" },
    { name: "Grilled Chicken Wrap", calories: 520, time: "12:45 PM" },
    { name: "Protein Shake", calories: 180, time: "3:15 PM" },
  ]);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleTabChange = (tab) => {
    if (tab === 'scan') {
      setShowScanner(true);
    } else {
      setActiveTab(tab);
    }
  };

  const handleLogMeal = (meal) => {
    setMeals(prev => [{
      name: meal.name,
      calories: meal.calories,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }, ...prev]);
    setDailyCalories(prev => prev + meal.calories);
    setShowScanner(false);
    setShowManualEntry(false);
    setActiveTab('home');
  };

  if (!user) {
    return <AuthScreen onLogin={handleLogin} />;
  }

  if (showScanner) {
    return (
      <CameraScanner
        onScanComplete={handleLogMeal}
        onClose={() => setShowScanner(false)}
      />
    );
  }

  return (
    <Layout activeTab={activeTab} onTabChange={handleTabChange}>
      {activeTab === 'home' && (
        <>
          <Dashboard
            dailyCalories={dailyCalories}
            calorieGoal={2200}
            meals={meals}
            onLogMeal={handleLogMeal}
          />

          {/* Floating Action Button */}
          <TouchableOpacity
            onPress={() => setShowManualEntry(true)}
            style={[styles.fab, { backgroundColor: theme.surface, borderColor: theme.primary }]}
          >
            <Plus size={28} color={theme.primary} />
          </TouchableOpacity>
        </>
      )}

      {activeTab === 'profile' && (
        <View style={[styles.centerContainer, { backgroundColor: theme.bg }]}>
          <View style={styles.profileHeader}>
            <Text style={[styles.title, { color: theme.text }]}>Profile</Text>
            <TouchableOpacity
              onPress={() => setActiveTab('settings')}
              style={[styles.settingsButton, { backgroundColor: theme.surface }]}
            >
              <Settings size={24} color={theme.text} />
            </TouchableOpacity>
          </View>

          <View style={[styles.profileCard, { backgroundColor: theme.card, borderColor: theme.cardBorder }]}>
            <View style={[styles.avatar, { backgroundColor: theme.surface, borderColor: theme.primary }]}>
              <Text style={{ fontSize: 40 }}>👤</Text>
            </View>
            <Text style={[styles.profileName, { color: theme.text }]}>{user.name}</Text>
            <Text style={[styles.profileGoal, { color: theme.textMuted }]}>Goal: Maintain Weight</Text>
          </View>
        </View>
      )}

      {activeTab === 'settings' && (
        <SettingsScreen onBack={() => setActiveTab('profile')} />
      )}

      <ManualEntryForm
        visible={showManualEntry}
        onLogMeal={handleLogMeal}
        onClose={() => setShowManualEntry(false)}
      />
    </Layout>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <MainApp />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.glow,
  },
  centerContainer: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 24,
  },
  profileHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  settingsButton: {
    padding: 10,
    borderRadius: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  profileCard: {
    padding: 32,
    borderRadius: 24,
    alignItems: 'center',
    width: '100%',
    borderWidth: 1,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  profileGoal: {
  },
});
