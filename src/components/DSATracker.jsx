import React, { useState, useEffect } from 'react';
import { dsaTopics } from '../data/dsaTopics';
import { loadProgress, saveProgress } from '../utils/helpers';

const DSATracker = ({ onProgressUpdate }) => {
  const [progress, setProgress] = useState({ completedTopics: [] });
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const savedProgress = loadProgress();
    setProgress(savedProgress);
  }, []);

  const toggleTopic = (topic) => {
    const newCompletedTopics = progress.completedTopics.includes(topic)
      ? progress.completedTopics.filter(t => t !== topic)
      : [...progress.completedTopics, topic];
    
    const newProgress = {
      ...progress,
      completedTopics: newCompletedTopics,
      lastUpdated: new Date().toISOString()
    };
    
    setProgress(newProgress);
    saveProgress(newProgress);
    onProgressUpdate();
  };

  const filteredTopics = selectedCategory
    ? dsaTopics.filter(cat => cat.id === selectedCategory)
    : searchTerm
    ? dsaTopics.filter(cat => 
        cat.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cat.topics.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    : dsaTopics;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          📚 DSA Topic Tracker
        </h2>
        <p className="text-gray-600 mb-4">
          Track your progress across different Data Structures and Algorithms topics.
          Check off topics as you master them!
        </p>
        
        {/* Search */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="🔍 Search topics..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => {
              setSelectedCategory(null);
              setSearchTerm('');
            }}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              !selectedCategory
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            All Categories
          </button>
          {dsaTopics.map(cat => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                setSearchTerm('');
              }}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {cat.category}
            </button>
          ))}
        </div>
      </div>

      {/* Topics List */}
      <div className="space-y-4">
        {filteredTopics.map(category => {
          const completedCount = category.topics.filter(t => 
            progress.completedTopics.includes(t)
          ).length;
          const progressPercentage = Math.round((completedCount / category.topics.length) * 100);

          return (
            <div key={category.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-800">
                    {category.category}
                  </h3>
                  <p className="text-gray-600 text-sm mt-1">
                    {category.description}
                  </p>
                </div>
                <div className="text-right ml-4">
                  <div className="text-2xl font-bold text-indigo-600">
                    {completedCount}/{category.topics.length}
                  </div>
                  <div className="text-sm text-gray-600">
                    {progressPercentage}% Complete
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                <div
                  className="bg-indigo-600 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${progressPercentage}%` }}
                ></div>
              </div>

              {/* Topics Checkboxes */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {category.topics.map((topic, index) => {
                  const isCompleted = progress.completedTopics.includes(topic);
                  return (
                    <label
                      key={index}
                      className={`flex items-center p-3 rounded-lg border-2 cursor-pointer transition-all ${
                        isCompleted
                          ? 'border-green-500 bg-green-50'
                          : 'border-gray-300 bg-white hover:border-indigo-400'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isCompleted}
                        onChange={() => toggleTopic(topic)}
                        className="w-5 h-5 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500"
                      />
                      <span className={`ml-3 font-medium ${
                        isCompleted ? 'text-green-700 line-through' : 'text-gray-700'
                      }`}>
                        {topic}
                      </span>
                      {isCompleted && <span className="ml-auto">✅</span>}
                    </label>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {filteredTopics.length === 0 && (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <div className="text-6xl mb-4">🔍</div>
          <p className="text-xl text-gray-600">No topics found matching your search.</p>
        </div>
      )}
    </div>
  );
};

export default DSATracker;
