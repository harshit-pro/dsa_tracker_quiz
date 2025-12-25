# 🚀 AI DSA Tracker & Quiz Generator

A modern, AI-powered web application to help you master Data Structures and Algorithms (DSA). Track your learning progress, generate custom quizzes, and get intelligent recommendations for your DSA journey.

## ✨ Features

### 📊 Interactive Dashboard
- **Real-time Progress Tracking**: Monitor your overall progress across all DSA topics
- **Statistics Overview**: View completed topics, quiz scores, and performance metrics
- **AI-Powered Recommendations**: Get personalized suggestions on what to study next
- **Category Analytics**: See detailed progress breakdown for each DSA category

### 📚 DSA Topic Tracker
- **14 Major Categories**: Arrays, Strings, Linked Lists, Stacks, Queues, Trees, Graphs, Hashing, Heaps, Dynamic Programming, Greedy Algorithms, Backtracking, Sorting, and Searching
- **70+ Topics**: Comprehensive coverage of essential DSA concepts
- **Interactive Checkboxes**: Mark topics as completed and track your progress
- **Smart Search & Filtering**: Quickly find specific topics or categories
- **Visual Progress Bars**: See completion percentage for each category
- **Persistent Storage**: Your progress is automatically saved in browser storage

### 🎯 Quiz Generator
- **Dual Quiz Modes**:
  - **Predefined Quizzes**: MCQ questions with instant feedback and explanations
  - **AI-Generated Quizzes**: Open-ended questions for deeper understanding
- **Multiple Categories**: Generate quizzes for any DSA topic
- **Difficulty Levels**: Choose from Easy, Medium, or Hard difficulty
- **Instant Feedback**: Get explanations for each answer
- **Score Tracking**: Monitor your quiz performance over time
- **Answer Review**: See which questions you got right or wrong

### 🤖 AI Features
- **Intelligent Recommendations**: AI analyzes your progress and suggests what to study
- **Performance Analysis**: Identifies weak areas that need more practice
- **Priority-Based Learning**: Get high/medium/low priority recommendations
- **Adaptive Difficulty**: AI adjusts quiz difficulty based on your performance

## 🛠️ Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite 7
- **Styling**: TailwindCSS 4
- **State Management**: React Hooks
- **Data Persistence**: LocalStorage API
- **Icons**: Emoji-based UI

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/harshit-pro/dsa_tracker_quiz.git
   cd dsa_tracker_quiz
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   Navigate to http://localhost:5173
   ```

## 🚀 Usage

### Getting Started

1. **Dashboard**: Start by viewing your overall progress and AI recommendations
2. **DSA Tracker**: Browse through categories and mark topics you've mastered
3. **Quiz Generator**: Test your knowledge with quizzes on specific topics

### Tips for Best Results

- **Regular Practice**: Mark topics as completed only after thorough understanding
- **Take Quizzes**: Test yourself regularly to identify weak areas
- **Follow AI Recommendations**: The AI learns from your progress and quiz scores
- **Review Explanations**: Read the explanations for quiz answers to reinforce learning
- **Track Progress**: Check the dashboard regularly to see your improvement

## 📖 DSA Categories Covered

1. **Arrays** - Linear data structure fundamentals
2. **Strings** - Text processing and manipulation
3. **Linked Lists** - Dynamic data structures with pointers
4. **Stacks** - LIFO principle and applications
5. **Queues** - FIFO principle and variants
6. **Trees** - Hierarchical data structures
7. **Graphs** - Networks and relationships
8. **Hashing** - Fast lookups and collision handling
9. **Heaps** - Priority queues and heap sort
10. **Dynamic Programming** - Optimization problems
11. **Greedy Algorithms** - Locally optimal solutions
12. **Backtracking** - Exhaustive search techniques
13. **Sorting** - Ordering algorithms
14. **Searching** - Finding elements efficiently

## 🏗️ Project Structure

```
dsa_tracker_quiz/
├── src/
│   ├── components/          # React components
│   │   ├── Dashboard.jsx    # Main dashboard view
│   │   ├── DSATracker.jsx   # Topic tracker component
│   │   └── QuizGenerator.jsx # Quiz interface
│   ├── data/
│   │   └── dsaTopics.js     # DSA topics and quiz data
│   ├── utils/
│   │   └── helpers.js       # Utility functions and AI logic
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── index.html               # HTML template
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # TailwindCSS config
├── postcss.config.js        # PostCSS config
└── package.json             # Dependencies

```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 🎨 Features in Detail

### Progress Tracking
- Automatically saves your progress in browser's local storage
- Tracks completed topics across all categories
- Maintains history of quiz attempts and scores
- Calculates completion percentages for each category

### Quiz System
- **Predefined Quizzes**: Hand-crafted MCQ questions with detailed explanations
- **AI-Generated Quizzes**: Template-based questions for practice
- Real-time score calculation
- Detailed answer review after completion
- Performance history tracking

### AI Recommendations
The AI system analyzes:
- Topics you've completed
- Quiz performance in each category
- Time since last activity
- Category dependencies and prerequisites

Based on this analysis, it provides:
- What to review (low scores)
- What to continue (partial completion)
- What to start next (following logical progression)

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 📄 License

ISC License

## 👤 Author

**Harshit**

## 🙏 Acknowledgments

- Built with modern web technologies
- Inspired by the need for better DSA learning tools
- Designed to help students and professionals master algorithms

---

**Happy Learning! 🎓**
