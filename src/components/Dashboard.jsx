import React, { useEffect, useState } from 'react';
import { dsaTopics } from '../data/dsaTopics';
import { calculateProgress, getRecommendations, loadProgress } from '../utils/helpers';

const Dashboard = ({ progress, onRefresh }) => {
  const [recommendations, setRecommendations] = useState([]);
  const [stats, setStats] = useState({
    totalTopics: 0,
    completedTopics: 0,
    overallProgress: 0,
    quizzesAttempted: 0,
    avgQuizScore: 0
  });

  useEffect(() => {
    if (progress) {
      const totalTopics = dsaTopics.reduce((sum, cat) => sum + cat.topics.length, 0);
      const completedTopics = progress.completedTopics?.length || 0;
      const overallProgress = calculateProgress(completedTopics, totalTopics);
      
      let quizzesAttempted = 0;
      let totalScore = 0;
      let totalQuestions = 0;
      
      if (progress.quizScores) {
        Object.values(progress.quizScores).forEach(scores => {
          scores.forEach(s => {
            quizzesAttempted++;
            totalScore += s.score;
            totalQuestions += s.total;
          });
        });
      }
      
      const avgQuizScore = totalQuestions > 0 
        ? Math.round((totalScore / totalQuestions) * 100) 
        : 0;

      setStats({
        totalTopics,
        completedTopics,
        overallProgress,
        quizzesAttempted,
        avgQuizScore
      });

      const recs = getRecommendations(progress, dsaTopics);
      setRecommendations(recs);
    }
  }, [progress]);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 border-red-300 text-red-800';
      case 'medium': return 'bg-yellow-100 border-yellow-300 text-yellow-800';
      case 'low': return 'bg-green-100 border-green-300 text-green-800';
      default: return 'bg-gray-100 border-gray-300 text-gray-800';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'review': return '🔄';
      case 'continue': return '➡️';
      case 'start': return '🆕';
      default: return '📌';
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Overall Progress</p>
              <p className="text-3xl font-bold text-indigo-600 mt-2">
                {stats.overallProgress}%
              </p>
            </div>
            <div className="text-4xl">📈</div>
          </div>
          <div className="mt-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-indigo-600 h-2 rounded-full transition-all"
                style={{ width: `${stats.overallProgress}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Topics Completed</p>
              <p className="text-3xl font-bold text-green-600 mt-2">
                {stats.completedTopics}/{stats.totalTopics}
              </p>
            </div>
            <div className="text-4xl">✅</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Quizzes Attempted</p>
              <p className="text-3xl font-bold text-blue-600 mt-2">
                {stats.quizzesAttempted}
              </p>
            </div>
            <div className="text-4xl">🎯</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Avg Quiz Score</p>
              <p className="text-3xl font-bold text-purple-600 mt-2">
                {stats.avgQuizScore}%
              </p>
            </div>
            <div className="text-4xl">⭐</div>
          </div>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-800">
            🤖 AI Recommendations
          </h2>
          <button
            onClick={onRefresh}
            className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition-colors font-medium"
          >
            Refresh
          </button>
        </div>
        
        {recommendations.length > 0 ? (
          <div className="space-y-3">
            {recommendations.map((rec, index) => (
              <div
                key={index}
                className={`border-l-4 p-4 rounded-r-lg ${getPriorityColor(rec.priority)}`}
              >
                <div className="flex items-start">
                  <span className="text-2xl mr-3">{getTypeIcon(rec.type)}</span>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">{rec.category}</h3>
                    <p className="mt-1">{rec.reason}</p>
                    <span className="inline-block mt-2 text-xs font-semibold uppercase">
                      {rec.priority} Priority
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <p className="text-lg">🎉 Great job! Keep tracking your progress and taking quizzes.</p>
          </div>
        )}
      </div>

      {/* Category Overview */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          📊 Category Overview
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {dsaTopics.map((category) => {
            const completed = progress?.completedTopics?.filter(t => 
              category.topics.includes(t)
            ).length || 0;
            const total = category.topics.length;
            const percentage = Math.round((completed / total) * 100);
            
            return (
              <div key={category.id} className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-bold text-lg text-gray-800 mb-2">
                  {category.category}
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  {completed}/{total} topics completed
                </p>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-indigo-600 h-2 rounded-full transition-all"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
                <p className="text-right text-sm text-gray-600 mt-1">
                  {percentage}%
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
