import { useState } from 'react';
import FlashcardApp from './FlashcardApp';

const AddYourOwnSheet: React.FC = () => {
  const [googleSheetUrl, setGoogleSheetUrl] = useState('');
  const [deckName, setDeckName] = useState('');
  const [isReady, setIsReady] = useState(false);

  const handleLoad = () => {
    if (googleSheetUrl.trim() && deckName.trim()) {
      setIsReady(true);
    } else {
      alert('Please enter both a Google Sheets URL and a deck name.');
    }
  };

  if (isReady) {
    return (
      <FlashcardApp
        deckId={`custom-${deckName.toLowerCase().replace(/\s+/g, '-')}`}
        googleSheetUrl={googleSheetUrl}
        deckName={deckName}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <h2 className="text-xl font-semibold mb-4">Add Your Own Google Sheet</h2>
        <p className="text-gray-600 mb-6">
          Enter a Google Sheets URL that contains your vocabulary list. Make sure the sheet is published to the web.
        </p>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Deck Name</label>
            <input
              type="text"
              value={deckName}
              onChange={(e) => setDeckName(e.target.value)}
              placeholder="e.g., My Vocabulary, Chapter 5, etc."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Google Sheets URL</label>
            <input
              type="url"
              value={googleSheetUrl}
              onChange={(e) => setGoogleSheetUrl(e.target.value)}
              placeholder="https://docs.google.com/spreadsheets/d/..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <p className="text-sm text-gray-500 mt-2">
              💡 <strong>Tip:</strong> Make sure your Google Sheet is published to the web. 
              Go to File → Share → Publish to web, then copy the published URL.
            </p>
          </div>

          <button
            onClick={handleLoad}
            disabled={!googleSheetUrl.trim() || !deckName.trim()}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Load Deck
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddYourOwnSheet;
