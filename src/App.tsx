import { useState } from 'react';
import { BookOpen, Settings, Plus, Home, Menu, X } from 'lucide-react';
import FlashcardApp from './components/FlashcardApp';
import SettingsPanel from './components/SettingsPanel';
import AddYourOwnSheet from './components/AddYourOwnSheet';
import HomePage from './components/HomePage';
import { steveDuoWords } from './data/steveDuoWords';

type Tab = 'home' | 'steves-words' | 'steves-duo-words' | 'nouns' | 'verbs' | 'adjectives' | 'adverbs' | 'articles' | 'plural-nouns' | 'add-your-own' | 'settings';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [menuOpen, setMenuOpen] = useState(false);

  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'steves-words', label: "Steve's Words", icon: BookOpen },
    { id: 'steves-duo-words', label: "Steve's Duo Words", icon: BookOpen },
    { id: 'nouns', label: 'Nouns', icon: BookOpen },
    { id: 'verbs', label: 'Verbs', icon: BookOpen },
    { id: 'adjectives', label: 'Adjectives', icon: BookOpen },
    { id: 'adverbs', label: 'Adverbs', icon: BookOpen },
    { id: 'articles', label: 'Articles', icon: BookOpen },
    { id: 'plural-nouns', label: 'Plural Nouns', icon: BookOpen },
    { id: 'add-your-own', label: 'Add Your Own Sheet', icon: Plus },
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

        {/* Hamburger Menu - Only show on non-home pages */}
        {activeTab !== 'home' && (
          <div className="mb-4 relative">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="fixed top-4 right-4 z-50 p-3 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition-colors"
              aria-label="Menu"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            
            {menuOpen && (
              <>
                <div 
                  className="fixed inset-0 bg-black bg-opacity-50 z-40"
                  onClick={() => setMenuOpen(false)}
                ></div>
                <div className="fixed top-16 right-4 z-50 bg-white rounded-lg shadow-2xl p-4 min-w-[250px] max-h-[80vh] overflow-y-auto">
                  <h3 className="font-semibold text-gray-900 mb-3 px-2">Navigation</h3>
                  <div className="space-y-1">
                    {tabs.map(({ id, label, icon: Icon }) => (
                      <button
                        key={id}
                        onClick={() => {
                          setActiveTab(id as Tab);
                          setMenuOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                          activeTab === id
                            ? 'bg-blue-600 text-white'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        <Icon size={18} />
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* Full Navigation - Only show on home page */}
        {activeTab === 'home' && (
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
        )}

        <main className="max-w-4xl mx-auto">
          {activeTab === 'home' && (
            <HomePage onNavigate={(tab) => setActiveTab(tab as Tab)} />
          )}
          {activeTab === 'steves-words' && (
            <FlashcardApp 
              deckId="steves-words" 
              googleSheetUrl="https://docs.google.com/spreadsheets/d/e/2PACX-1vRa3k9eFOlMbkJEE4SZqhFvaqtbAzR3-ecP8tBrvXJINQmr4XfWYkzZkBGvbMINOpjCi7JqU75NRNrA/pubhtml"
              deckName="Steve's Words"
            />
          )}
          {activeTab === 'steves-duo-words' && (
            <FlashcardApp
              deckId="steves-duo-words"
              deckName="Steve's Duo Words"
              staticCards={steveDuoWords}
            />
          )}
          {activeTab === 'nouns' && (
            <FlashcardApp 
              deckId="nouns" 
              googleSheetUrl="https://docs.google.com/spreadsheets/d/e/2PACX-1vQrmiCIbssbOaWrEkF5tBH1TZXRN3RoVEBypO6jzOXDTu8d5nQM0FR2Y9TldVunwZowKA81jJMEZuJg/pubhtml"
              sheetTab="Nouns"
              deckName="Nouns"
            />
          )}
          {activeTab === 'verbs' && (
            <FlashcardApp 
              deckId="verbs" 
              googleSheetUrl="https://docs.google.com/spreadsheets/d/e/2PACX-1vQrmiCIbssbOaWrEkF5tBH1TZXRN3RoVEBypO6jzOXDTu8d5nQM0FR2Y9TldVunwZowKA81jJMEZuJg/pubhtml"
              sheetTab="Verbs"
              deckName="Verbs"
            />
          )}
          {activeTab === 'adjectives' && (
            <FlashcardApp 
              deckId="adjectives" 
              googleSheetUrl="https://docs.google.com/spreadsheets/d/e/2PACX-1vQrmiCIbssbOaWrEkF5tBH1TZXRN3RoVEBypO6jzOXDTu8d5nQM0FR2Y9TldVunwZowKA81jJMEZuJg/pubhtml"
              sheetTab="Adjectives"
              deckName="Adjectives"
            />
          )}
          {activeTab === 'adverbs' && (
            <FlashcardApp 
              deckId="adverbs" 
              googleSheetUrl="https://docs.google.com/spreadsheets/d/e/2PACX-1vQrmiCIbssbOaWrEkF5tBH1TZXRN3RoVEBypO6jzOXDTu8d5nQM0FR2Y9TldVunwZowKA81jJMEZuJg/pubhtml"
              sheetTab="Adverbs"
              deckName="Adverbs"
            />
          )}
          {activeTab === 'articles' && (
            <FlashcardApp 
              deckId="articles" 
              googleSheetUrl="https://docs.google.com/spreadsheets/d/e/2PACX-1vQrmiCIbssbOaWrEkF5tBH1TZXRN3RoVEBypO6jzOXDTu8d5nQM0FR2Y9TldVunwZowKA81jJMEZuJg/pubhtml"
              sheetTab="Articles"
              deckName="Articles"
              isArticlesMode={true}
            />
          )}
          {activeTab === 'plural-nouns' && (
            <FlashcardApp 
              deckId="plural-nouns" 
              googleSheetUrl="https://docs.google.com/spreadsheets/d/e/2PACX-1vQrmiCIbssbOaWrEkF5tBH1TZXRN3RoVEBypO6jzOXDTu8d5nQM0FR2Y9TldVunwZowKA81jJMEZuJg/pubhtml"
              sheetTab="Plural Nouns"
              deckName="Plural Nouns"
              isPluralNounsMode={true}
            />
          )}
          {activeTab === 'add-your-own' && <AddYourOwnSheet />}
          {activeTab === 'settings' && <SettingsPanel />}
        </main>
      </div>
    </div>
  );
}

export default App; 