// AI-powered quiz question generator
export const generateAIQuiz = (category, difficulty = 'medium', count = 5) => {
  const difficulties = {
    easy: {
      questionTypes: ['definition', 'basic concept', 'time complexity'],
      complexityRange: ['O(1)', 'O(n)', 'O(log n)']
    },
    medium: {
      questionTypes: ['implementation', 'analysis', 'comparison'],
      complexityRange: ['O(n)', 'O(n log n)', 'O(n²)']
    },
    hard: {
      questionTypes: ['optimization', 'advanced concept', 'edge cases'],
      complexityRange: ['O(n log n)', 'O(n²)', 'O(2^n)']
    }
  };

  const templates = {
    'Arrays': {
      easy: [
        "What is the time complexity of accessing an element in an array?",
        "How are array elements stored in memory?",
        "What is the space complexity of an array of size n?"
      ],
      medium: [
        "Explain the sliding window technique and its applications.",
        "How would you find the maximum sum subarray?",
        "What is the difference between static and dynamic arrays?"
      ],
      hard: [
        "Design an algorithm to find all triplets that sum to zero in O(n²) time.",
        "How would you rotate an n×n matrix in-place?",
        "Explain how to find the median of two sorted arrays in O(log(m+n)) time."
      ]
    },
    'Strings': {
      easy: [
        "What is a string in programming?",
        "How do you check if a string is a palindrome?",
        "What is the difference between mutable and immutable strings?"
      ],
      medium: [
        "Explain the KMP pattern matching algorithm.",
        "How would you find the longest substring without repeating characters?",
        "What is the Rabin-Karp algorithm used for?"
      ],
      hard: [
        "Design an algorithm for regular expression matching.",
        "How would you find all anagrams in a string efficiently?",
        "Explain the suffix array data structure and its applications."
      ]
    },
    'Linked Lists': {
      easy: [
        "What is a linked list?",
        "What are the advantages of linked lists over arrays?",
        "How do you traverse a singly linked list?"
      ],
      medium: [
        "How do you detect a cycle in a linked list?",
        "Explain how to reverse a linked list.",
        "What is the difference between singly and doubly linked lists?"
      ],
      hard: [
        "How would you clone a linked list with random pointers?",
        "Design an algorithm to merge k sorted linked lists.",
        "Explain how to implement LRU cache using linked lists."
      ]
    }
  };

  // Generate questions based on category and difficulty
  const categoryTemplates = templates[category] || templates['Arrays'];
  const difficultyQuestions = categoryTemplates[difficulty] || categoryTemplates['medium'];
  
  return difficultyQuestions.slice(0, count).map((question, index) => ({
    id: `${category}-${difficulty}-${index}`,
    question,
    type: 'open-ended',
    difficulty,
    category,
    points: difficulty === 'easy' ? 10 : difficulty === 'medium' ? 20 : 30
  }));
};

// Progress calculation utilities
export const calculateProgress = (completedTopics, totalTopics) => {
  return Math.round((completedTopics / totalTopics) * 100);
};

export const calculateCategoryProgress = (category, completedTopics) => {
  const categoryTotal = category.topics.length;
  const completed = completedTopics.filter(t => 
    category.topics.includes(t)
  ).length;
  return Math.round((completed / categoryTotal) * 100);
};

// Storage utilities
export const saveProgress = (progress) => {
  localStorage.setItem('dsaProgress', JSON.stringify(progress));
};

export const loadProgress = () => {
  const saved = localStorage.getItem('dsaProgress');
  return saved ? JSON.parse(saved) : {
    completedTopics: [],
    quizScores: {},
    lastUpdated: new Date().toISOString()
  };
};

export const saveQuizScore = (category, score, total) => {
  const progress = loadProgress();
  if (!progress.quizScores) {
    progress.quizScores = {};
  }
  if (!progress.quizScores[category]) {
    progress.quizScores[category] = [];
  }
  progress.quizScores[category].push({
    score,
    total,
    percentage: Math.round((score / total) * 100),
    date: new Date().toISOString()
  });
  progress.lastUpdated = new Date().toISOString();
  saveProgress(progress);
};

// AI recommendation system
export const getRecommendations = (progress, dsaTopics) => {
  const { completedTopics, quizScores } = progress;
  const recommendations = [];

  // Recommend categories with low quiz scores
  Object.entries(quizScores || {}).forEach(([category, scores]) => {
    const avgScore = scores.reduce((sum, s) => sum + s.percentage, 0) / scores.length;
    if (avgScore < 70) {
      recommendations.push({
        type: 'review',
        category,
        reason: `Your average score is ${avgScore.toFixed(1)}%. Consider reviewing this topic.`,
        priority: 'high'
      });
    }
  });

  // Recommend next topics based on prerequisites
  const categoryOrder = ['Arrays', 'Strings', 'Linked Lists', 'Stacks', 'Queues', 
                        'Trees', 'Graphs', 'Hashing', 'Heaps', 'Dynamic Programming',
                        'Greedy Algorithms', 'Backtracking', 'Sorting', 'Searching'];
  
  for (const categoryName of categoryOrder) {
    const category = dsaTopics.find(c => c.category === categoryName);
    if (category) {
      const completed = completedTopics.filter(t => 
        category.topics.includes(t)
      ).length;
      const progress = (completed / category.topics.length) * 100;
      
      if (progress < 100 && progress > 0) {
        recommendations.push({
          type: 'continue',
          category: categoryName,
          reason: `You're ${progress.toFixed(0)}% done. Keep going!`,
          priority: 'medium'
        });
        break;
      } else if (progress === 0 && recommendations.length < 3) {
        recommendations.push({
          type: 'start',
          category: categoryName,
          reason: 'This is a fundamental topic to master.',
          priority: 'low'
        });
      }
    }
  }

  return recommendations.slice(0, 5);
};
