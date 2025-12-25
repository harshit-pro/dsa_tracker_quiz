import React, { useState, useEffect } from 'react';
import DSATracker from './components/DSATracker';
import QuizGenerator from './components/QuizGenerator';
import Dashboard from './components/Dashboard';
import { loadProgress } from './utils/helpers';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [progress, setProgress] = useState(null);

  useEffect(() => {
    const savedProgress = loadProgress();
    setProgress(savedProgress);
  }, []);

  const refreshProgress = () => {
    const savedProgress = loadProgress();
    setProgress(savedProgress);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-indigo-600 text-center">
            🚀 AI DSA Tracker & Quiz Generator
          </h1>
          <p className="text-center text-gray-600 mt-2">
            Master Data Structures & Algorithms with AI-powered learning
          </p>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white shadow-sm mt-4">
        <div className="container mx-auto px-4">
          <div className="flex justify-center space-x-8 py-4">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
                activeTab === 'dashboard'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              📊 Dashboard
            </button>
            <button
              onClick={() => setActiveTab('tracker')}
              className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
                activeTab === 'tracker'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              📚 DSA Tracker
            </button>
            <button
              onClick={() => setActiveTab('quiz')}
              className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
                activeTab === 'quiz'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              🎯 Quiz Generator
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {activeTab === 'dashboard' && (
          <Dashboard progress={progress} onRefresh={refreshProgress} />
        )}
        {activeTab === 'tracker' && (
          <DSATracker onProgressUpdate={refreshProgress} />
        )}
        {activeTab === 'quiz' && (
          <QuizGenerator onQuizComplete={refreshProgress} />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white mt-12 py-6">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>© 2024 AI DSA Tracker & Quiz Generator</p>
          <p className="mt-2 text-sm">
            Built with React, Vite, and TailwindCSS
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
