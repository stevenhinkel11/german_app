import { BookOpen, Plus } from 'lucide-react';

interface HomePageProps {
  onNavigate: (tab: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const decks = [
    { id: 'steves-words', label: "Steve's Words", icon: BookOpen, description: 'Your personal vocabulary list' },
    { id: 'steves-duo-words', label: "Steve's Duo Words", icon: BookOpen, description: '5,800 words from Duolingo, with articles' },
    { id: 'nouns', label: 'Nouns', icon: BookOpen, description: 'Practice German nouns' },
    { id: 'verbs', label: 'Verbs', icon: BookOpen, description: 'Learn German verbs' },
    { id: 'adjectives', label: 'Adjectives', icon: BookOpen, description: 'Master German adjectives' },
    { id: 'adverbs', label: 'Adverbs', icon: BookOpen, description: 'Study German adverbs' },
    { id: 'articles', label: 'Articles', icon: BookOpen, description: 'Practice der, die, das' },
    { id: 'plural-nouns', label: 'Plural Nouns', icon: BookOpen, description: 'Learn noun plurals' },
    { id: 'add-your-own', label: 'Add Your Own Sheet', icon: Plus, description: 'Import your own vocabulary' },
  ];

  return (
    <div className="space-y-8">
      <div className="card p-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Welcome to German Language Learning! 🇩🇪
        </h2>
        <p className="text-lg text-gray-600 mb-6">
          Choose a deck to start practicing your German vocabulary
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {decks.map(({ id, label, icon: Icon, description }) => (
          <button
            key={id}
            onClick={() => onNavigate(id)}
            className="card p-6 text-left hover:shadow-xl transition-all duration-200 hover:scale-105 group"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                <Icon size={24} className="text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">{label}</h3>
            </div>
            <p className="text-gray-600 text-sm">{description}</p>
          </button>
        ))}
      </div>

      <div className="card p-6 bg-gradient-to-r from-blue-50 to-indigo-50">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">💡 Tips for Learning</h3>
        <ul className="space-y-2 text-gray-700">
          <li>• Practice daily for best results</li>
          <li>• Use spaced repetition to retain vocabulary</li>
          <li>• Mark cards as "Got it!" when you know them well</li>
          <li>• Use "Repeat" for words that need more practice</li>
        </ul>
      </div>
    </div>
  );
};

export default HomePage;
