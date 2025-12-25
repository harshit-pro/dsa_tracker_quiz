import React, { useState, useEffect } from 'react';
import { dsaTopics, quizQuestions } from '../data/dsaTopics';
import { generateAIQuiz, saveQuizScore } from '../utils/helpers';

const QuizGenerator = ({ onQuizComplete }) => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [difficulty, setDifficulty] = useState('medium');
  const [quizMode, setQuizMode] = useState('predefined'); // 'predefined' or 'ai-generated'
  const [quiz, setQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const startQuiz = () => {
    if (!selectedCategory) {
      alert('Please select a category!');
      return;
    }

    if (quizMode === 'predefined') {
      const questions = quizQuestions[selectedCategory];
      if (!questions || questions.length === 0) {
        alert('No questions available for this category. Try AI-generated quiz!');
        return;
      }
      setQuiz(questions);
    } else {
      const aiQuestions = generateAIQuiz(selectedCategory, difficulty, 5);
      setQuiz(aiQuestions);
    }

    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setAnswers([]);
    setQuizCompleted(false);
  };

  const handleAnswerSelect = (answerIndex) => {
    if (showExplanation) return;
    setSelectedAnswer(answerIndex);
  };

  const handleNext = () => {
    if (selectedAnswer === null && quizMode === 'predefined') {
      alert('Please select an answer!');
      return;
    }

    if (!showExplanation && quizMode === 'predefined') {
      setShowExplanation(true);
      const isCorrect = selectedAnswer === quiz[currentQuestion].correct;
      const newScore = isCorrect ? score + 1 : score;
      if (isCorrect) {
        setScore(newScore);
      }
      setAnswers([...answers, { question: currentQuestion, selected: selectedAnswer, correct: isCorrect }]);
    } else {
      if (currentQuestion < quiz.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowExplanation(false);
      } else {
        // Calculate final score from answers array to ensure accuracy
        const finalScore = answers.reduce((sum, ans) => sum + (ans.correct ? 1 : 0), 0);
        // Add the last question's score
        const lastQuestionCorrect = selectedAnswer === quiz[currentQuestion].correct;
        const totalScore = finalScore + (lastQuestionCorrect ? 1 : 0);
        
        setQuizCompleted(true);
        saveQuizScore(selectedCategory, totalScore, quiz.length);
        onQuizComplete();
      }
    }
  };

  const handleAIQuizNext = () => {
    if (currentQuestion < quiz.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setQuizCompleted(true);
      // For AI quiz, we don't auto-score, just mark as attempted
      saveQuizScore(selectedCategory, quiz.length, quiz.length);
      onQuizComplete();
    }
  };

  const resetQuiz = () => {
    setQuiz(null);
    setSelectedCategory('');
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setAnswers([]);
    setQuizCompleted(false);
  };

  if (quizCompleted) {
    const percentage = Math.round((score / quiz.length) * 100);
    const passed = percentage >= 70;

    return (
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="text-center">
            <div className="text-6xl mb-4">
              {passed ? '🎉' : '📚'}
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Quiz Completed!
            </h2>
            {quizMode === 'predefined' ? (
              <>
                <div className="text-5xl font-bold mb-4" style={{
                  color: passed ? '#10b981' : '#f59e0b'
                }}>
                  {score}/{quiz.length}
                </div>
                <p className="text-2xl text-gray-600 mb-6">
                  {percentage}% Score
                </p>
                <p className="text-lg text-gray-600 mb-8">
                  {passed
                    ? '🌟 Excellent work! You have a solid understanding of this topic.'
                    : '💪 Keep practicing! Review the concepts and try again.'}
                </p>
              </>
            ) : (
              <p className="text-lg text-gray-600 mb-8">
                Great job completing the AI-generated quiz! Review your understanding of these concepts.
              </p>
            )}

            {/* Answer Review */}
            {quizMode === 'predefined' && (
              <div className="bg-gray-50 rounded-lg p-6 mb-6 text-left">
                <h3 className="text-xl font-bold text-gray-800 mb-4">Answer Review</h3>
                {answers.map((ans, idx) => (
                  <div key={idx} className="mb-3 p-3 bg-white rounded border-l-4" style={{
                    borderColor: ans.correct ? '#10b981' : '#ef4444'
                  }}>
                    <p className="font-medium">
                      Question {idx + 1}: {ans.correct ? '✅ Correct' : '❌ Incorrect'}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="flex gap-4 justify-center">
              <button
                onClick={startQuiz}
                className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
              >
                Try Again
              </button>
              <button
                onClick={resetQuiz}
                className="px-6 py-3 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition-colors"
              >
                New Quiz
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!quiz) {
    return (
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            🎯 Generate Your Quiz
          </h2>

          {/* Quiz Mode Selection */}
          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">
              Quiz Mode
            </label>
            <div className="flex gap-4">
              <button
                onClick={() => setQuizMode('predefined')}
                className={`flex-1 p-4 rounded-lg border-2 transition-all ${
                  quizMode === 'predefined'
                    ? 'border-indigo-600 bg-indigo-50'
                    : 'border-gray-300 hover:border-indigo-400'
                }`}
              >
                <div className="text-3xl mb-2">📝</div>
                <div className="font-bold">Predefined Quiz</div>
                <div className="text-sm text-gray-600 mt-1">
                  MCQ questions with instant feedback
                </div>
              </button>
              <button
                onClick={() => setQuizMode('ai-generated')}
                className={`flex-1 p-4 rounded-lg border-2 transition-all ${
                  quizMode === 'ai-generated'
                    ? 'border-indigo-600 bg-indigo-50'
                    : 'border-gray-300 hover:border-indigo-400'
                }`}
              >
                <div className="text-3xl mb-2">🤖</div>
                <div className="font-bold">AI Generated</div>
                <div className="text-sm text-gray-600 mt-1">
                  Open-ended questions for practice
                </div>
              </button>
            </div>
          </div>

          {/* Category Selection */}
          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">
              Select Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">-- Choose a category --</option>
              {dsaTopics.map(cat => (
                <option key={cat.id} value={cat.category}>
                  {cat.category}
                </option>
              ))}
            </select>
          </div>

          {/* Difficulty Selection (for AI mode) */}
          {quizMode === 'ai-generated' && (
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                Difficulty Level
              </label>
              <div className="flex gap-3">
                {['easy', 'medium', 'hard'].map(level => (
                  <button
                    key={level}
                    onClick={() => setDifficulty(level)}
                    className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                      difficulty === level
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={startQuiz}
            className="w-full px-6 py-4 bg-indigo-600 text-white rounded-lg font-bold text-lg hover:bg-indigo-700 transition-colors"
          >
            Start Quiz 🚀
          </button>
        </div>
      </div>
    );
  }

  const question = quiz[currentQuestion];

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-600">
              Question {currentQuestion + 1} of {quiz.length}
            </span>
            <span className="text-sm font-medium text-indigo-600">
              Score: {score}/{currentQuestion + (showExplanation ? 1 : 0)}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all"
              style={{ width: `${((currentQuestion + 1) / quiz.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            {question.question}
          </h3>

          {quizMode === 'predefined' ? (
            <div className="space-y-3">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === question.correct;
                const showResult = showExplanation;

                let buttonClass = 'w-full text-left p-4 rounded-lg border-2 transition-all ';
                if (!showResult) {
                  buttonClass += isSelected
                    ? 'border-indigo-600 bg-indigo-50'
                    : 'border-gray-300 hover:border-indigo-400';
                } else {
                  if (isCorrect) {
                    buttonClass += 'border-green-500 bg-green-50';
                  } else if (isSelected) {
                    buttonClass += 'border-red-500 bg-red-50';
                  } else {
                    buttonClass += 'border-gray-300 bg-gray-50';
                  }
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={showResult}
                    className={buttonClass}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{option}</span>
                      {showResult && isCorrect && <span>✅</span>}
                      {showResult && isSelected && !isCorrect && <span>❌</span>}
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-700 mb-4">
                This is an open-ended question. Take your time to think about the answer.
              </p>
              <textarea
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                rows="6"
                placeholder="Type your answer here..."
              ></textarea>
            </div>
          )}
        </div>

        {/* Explanation */}
        {showExplanation && quizMode === 'predefined' && (
          <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
            <h4 className="font-bold text-blue-900 mb-2">💡 Explanation</h4>
            <p className="text-blue-800">{question.explanation}</p>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={resetQuiz}
            className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-400 transition-colors"
          >
            Exit Quiz
          </button>
          <button
            onClick={quizMode === 'predefined' ? handleNext : handleAIQuizNext}
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
          >
            {currentQuestion < quiz.length - 1 
              ? (showExplanation || quizMode === 'ai-generated' ? 'Next Question' : 'Submit Answer')
              : (showExplanation || quizMode === 'ai-generated' ? 'Finish Quiz' : 'Submit Answer')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuizGenerator;
