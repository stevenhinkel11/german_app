import { useState, useEffect } from 'react';
import { BookOpen, Settings } from 'lucide-react';
import FlashcardApp from './components/FlashcardApp';
import SettingsPanel from './components/SettingsPanel';

type Tab = 'deck-1' | 'deck-2' | 'deck-3' | 'deck-4' | 'settings';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('deck-1');
  const [deckNames, setDeckNames] = useState<Record<string, string>>({
    'deck-1': 'Deck 1',
    'deck-2': 'Deck 2',
    'deck-3': 'Deck 3',
    'deck-4': 'Deck 4',
  });

  // Load deck names from localStorage
  useEffect(() => {
    const names: Record<string, string> = {};
    ['deck-1', 'deck-2', 'deck-3', 'deck-4'].forEach((deckId) => {
      const savedName = localStorage.getItem(`deck-name-${deckId}`);
      names[deckId] = savedName || deckId.replace('deck-', 'Deck ');
    });
    setDeckNames(names);

    // Listen for storage changes to update deck names dynamically
    const handleStorageChange = () => {
      const updatedNames: Record<string, string> = {};
      ['deck-1', 'deck-2', 'deck-3', 'deck-4'].forEach((deckId) => {
        const savedName = localStorage.getItem(`deck-name-${deckId}`);
        updatedNames[deckId] = savedName || deckId.replace('deck-', 'Deck ');
      });
      setDeckNames(updatedNames);
    };

    window.addEventListener('storage', handleStorageChange);
    // Also check periodically for localStorage changes (same window)
    const interval = setInterval(handleStorageChange, 1000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const tabs = [
    { id: 'deck-1', label: deckNames['deck-1'], icon: BookOpen },
    { id: 'deck-2', label: deckNames['deck-2'], icon: BookOpen },
    { id: 'deck-3', label: deckNames['deck-3'], icon: BookOpen },
    { id: 'deck-4', label: deckNames['deck-4'], icon: BookOpen },
    { id: 'settings', label: 'Settings', icon: Settings },
  ] as const;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            🇩🇪 German Language Learning
          </h1>
          <p className="text-gray-600">Master German with flashcards</p>
        </header>

        <nav className="mb-8">
          <div className="flex flex-wrap justify-center gap-2">
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id as Tab)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  activeTab === id
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-50 shadow-sm'
                }`}
              >
                <Icon size={18} />
                {label}
              </button>
            ))}
          </div>
        </nav>

        <main className="max-w-4xl mx-auto">
          {activeTab === 'deck-1' && <FlashcardApp deckId="deck-1" />}
          {activeTab === 'deck-2' && <FlashcardApp deckId="deck-2" />}
          {activeTab === 'deck-3' && <FlashcardApp deckId="deck-3" />}
          {activeTab === 'deck-4' && <FlashcardApp deckId="deck-4" />}
          {activeTab === 'settings' && <SettingsPanel />}
        </main>
      </div>
    </div>
  );
}

export default App; 