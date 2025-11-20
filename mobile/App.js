import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Layout } from './src/components/Layout';
import { Dashboard } from './src/components/Dashboard';
import { CameraScanner } from './src/components/CameraScanner';
import { ManualEntryForm } from './src/components/ManualEntryForm';
import { Plus } from 'lucide-react-native';
import { COLORS, SHADOWS } from './src/constants/theme';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [showScanner, setShowScanner] = useState(false);
  const [showManualEntry, setShowManualEntry] = useState(false);
  const [dailyCalories, setDailyCalories] = useState(1250);
  const [meals, setMeals] = useState([
    { name: "Oatmeal & Berries", calories: 350, time: "8:30 AM" },
    { name: "Grilled Chicken Wrap", calories: 520, time: "12:45 PM" },
    { name: "Protein Shake", calories: 180, time: "3:15 PM" },
  ]);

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
          />

          {/* Floating Action Button */}
          <TouchableOpacity
            onPress={() => setShowManualEntry(true)}
            style={styles.fab}
          >
            <Plus size={28} color={COLORS.primary} />
          </TouchableOpacity>
        </>
      )}

      {activeTab === 'profile' && (
        <View style={styles.centerContainer}>
          <Text style={styles.title}>Profile</Text>
          <View style={styles.profileCard}>
            <View style={styles.avatar}>
              <Text style={{ fontSize: 40 }}>👤</Text>
            </View>
            <Text style={styles.profileName}>Alex Doe</Text>
            <Text style={styles.profileGoal}>Goal: Maintain Weight</Text>
          </View>
        </View>
      )}

      <ManualEntryForm
        visible={showManualEntry}
        onLogMeal={handleLogMeal}
        onClose={() => setShowManualEntry(false)}
      />
    </Layout>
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
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: 'rgba(0, 255, 157, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.glow,
  },
  centerContainer: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 24,
  },
  profileCard: {
    backgroundColor: 'rgba(21, 22, 33, 0.7)',
    padding: 32,
    borderRadius: 24,
    alignItems: 'center',
    width: '100%',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.surface,
    borderWidth: 2,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 4,
  },
  profileGoal: {
    color: COLORS.textMuted,
  },
});
