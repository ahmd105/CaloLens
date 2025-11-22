import { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { CameraScanner } from './components/CameraScanner';
import { ManualEntryForm } from './components/ManualEntryForm';
import { Plus } from 'lucide-react';

let mealIdCounter = 0;

function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'scan' | 'profile'>('home');
  const [showScanner, setShowScanner] = useState(false);
  const [showManualEntry, setShowManualEntry] = useState(false);
  const [meals, setMeals] = useState<Array<{ id: number; name: string; calories: number; time: string }>>([
    { id: mealIdCounter++, name: "Oatmeal & Berries", calories: 350, time: "8:30 AM" },
    { id: mealIdCounter++, name: "Grilled Chicken Wrap", calories: 520, time: "12:45 PM" },
    { id: mealIdCounter++, name: "Protein Shake", calories: 180, time: "3:15 PM" },
  ]);
  const [dailyCalories, setDailyCalories] = useState(() =>
    meals.reduce((total, meal) => total + meal.calories, 0)
  );

  const handleTabChange = (tab: 'home' | 'scan' | 'profile') => {
    if (tab === 'scan') {
      setShowScanner(true);
    } else {
      setActiveTab(tab);
    }
  };

  const handleLogMeal = (meal: { name: string; calories: number }) => {
    setMeals(prev => [{
      id: mealIdCounter++,
      name: meal.name,
      calories: meal.calories,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }, ...prev]);
    setDailyCalories(prev => prev + meal.calories);
    setShowScanner(false);
    setShowManualEntry(false);
    setActiveTab('home');
  };

  return (
    <>
      <Layout activeTab={activeTab} onTabChange={handleTabChange}>
        {activeTab === 'home' && (
          <>
            <Dashboard
              dailyCalories={dailyCalories}
              calorieGoal={2200}
              meals={meals}
            />
            {/* Floating Action Button for Manual Entry */}
            <button
              onClick={() => setShowManualEntry(true)}
              className="fixed bottom-24 right-6 w-14 h-14 bg-surface border border-primary/30 rounded-full shadow-lg shadow-primary/20 flex items-center justify-center text-primary hover:scale-105 transition-transform z-40"
            >
              <Plus size={28} />
            </button>
          </>
        )}

        {activeTab === 'profile' && (
          <div className="p-6 pt-12 text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Profile</h2>
            <div className="glass-panel p-6 rounded-2xl">
              <div className="w-24 h-24 bg-surface rounded-full mx-auto mb-4 border-2 border-primary flex items-center justify-center text-3xl">
                👤
              </div>
              <h3 className="text-xl font-semibold text-white">Alex Doe</h3>
              <p className="text-text-muted">Goal: Maintain Weight</p>
            </div>
          </div>
        )}
      </Layout>

      {showScanner && (
        <CameraScanner
          onScanComplete={handleLogMeal}
          onClose={() => setShowScanner(false)}
        />
      )}

      {showManualEntry && (
        <ManualEntryForm
          onLogMeal={handleLogMeal}
          onClose={() => setShowManualEntry(false)}
        />
      )}
    </>
  );
}

export default App;
