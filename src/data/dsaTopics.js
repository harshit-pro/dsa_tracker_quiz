export const dsaTopics = [
  {
    id: 1,
    category: "Arrays",
    topics: [
      "Array Basics",
      "Two Pointers",
      "Sliding Window",
      "Kadane's Algorithm",
      "Matrix Operations",
    ],
    description: "Linear data structure storing elements in contiguous memory locations"
  },
  {
    id: 2,
    category: "Strings",
    topics: [
      "String Manipulation",
      "Pattern Matching",
      "String Parsing",
      "Regular Expressions",
      "String Algorithms",
    ],
    description: "Sequence of characters used for text processing"
  },
  {
    id: 3,
    category: "Linked Lists",
    topics: [
      "Singly Linked List",
      "Doubly Linked List",
      "Circular Linked List",
      "Fast & Slow Pointers",
      "Reversal Techniques",
    ],
    description: "Linear data structure with nodes connected via pointers"
  },
  {
    id: 4,
    category: "Stacks",
    topics: [
      "Stack Implementation",
      "Monotonic Stack",
      "Expression Evaluation",
      "Next Greater Element",
      "Balanced Parentheses",
    ],
    description: "LIFO (Last In First Out) data structure"
  },
  {
    id: 5,
    category: "Queues",
    topics: [
      "Queue Implementation",
      "Circular Queue",
      "Priority Queue",
      "Deque",
      "Queue Applications",
    ],
    description: "FIFO (First In First Out) data structure"
  },
  {
    id: 6,
    category: "Trees",
    topics: [
      "Binary Tree",
      "Binary Search Tree",
      "Tree Traversals",
      "AVL Trees",
      "Segment Trees",
    ],
    description: "Hierarchical data structure with parent-child relationships"
  },
  {
    id: 7,
    category: "Graphs",
    topics: [
      "Graph Representation",
      "BFS & DFS",
      "Shortest Path (Dijkstra)",
      "Minimum Spanning Tree",
      "Topological Sort",
    ],
    description: "Non-linear data structure with nodes and edges"
  },
  {
    id: 8,
    category: "Hashing",
    topics: [
      "Hash Tables",
      "Hash Functions",
      "Collision Handling",
      "Hash Maps",
      "Hash Sets",
    ],
    description: "Data structure for fast lookups using key-value pairs"
  },
  {
    id: 9,
    category: "Heaps",
    topics: [
      "Min Heap",
      "Max Heap",
      "Heap Sort",
      "K-way Merge",
      "Top K Elements",
    ],
    description: "Complete binary tree satisfying heap property"
  },
  {
    id: 10,
    category: "Dynamic Programming",
    topics: [
      "1D DP",
      "2D DP",
      "Knapsack Problems",
      "LCS & LIS",
      "DP on Trees",
    ],
    description: "Optimization technique using overlapping subproblems"
  },
  {
    id: 11,
    category: "Greedy Algorithms",
    topics: [
      "Activity Selection",
      "Huffman Coding",
      "Job Sequencing",
      "Fractional Knapsack",
      "Greedy Choice Property",
    ],
    description: "Making locally optimal choices for global optimization"
  },
  {
    id: 12,
    category: "Backtracking",
    topics: [
      "N-Queens Problem",
      "Sudoku Solver",
      "Permutations",
      "Combinations",
      "Subset Sum",
    ],
    description: "Algorithmic technique for recursive problem solving"
  },
  {
    id: 13,
    category: "Sorting",
    topics: [
      "Bubble Sort",
      "Selection Sort",
      "Insertion Sort",
      "Merge Sort",
      "Quick Sort",
    ],
    description: "Algorithms for arranging elements in order"
  },
  {
    id: 14,
    category: "Searching",
    topics: [
      "Linear Search",
      "Binary Search",
      "Ternary Search",
      "Exponential Search",
      "Interpolation Search",
    ],
    description: "Algorithms for finding elements in data structures"
  },
];

export const quizQuestions = {
  "Arrays": [
    {
      question: "What is the time complexity of accessing an element in an array by index?",
      options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
      correct: 0,
      explanation: "Array elements can be accessed in constant time O(1) because arrays store elements in contiguous memory locations."
    },
    {
      question: "Which technique is used to find the maximum sum subarray?",
      options: ["Two Pointers", "Kadane's Algorithm", "Sliding Window", "Binary Search"],
      correct: 1,
      explanation: "Kadane's Algorithm is specifically designed to find the maximum sum contiguous subarray in O(n) time."
    },
    {
      question: "What is the space complexity of creating a 2D array of size m×n?",
      options: ["O(1)", "O(m)", "O(n)", "O(m×n)"],
      correct: 3,
      explanation: "A 2D array of size m×n requires O(m×n) space to store all elements."
    }
  ],
  "Strings": [
    {
      question: "What is the time complexity of string concatenation in most languages?",
      options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
      correct: 1,
      explanation: "String concatenation typically requires O(n) time where n is the length of the strings being concatenated."
    },
    {
      question: "Which algorithm is commonly used for pattern matching in strings?",
      options: ["Dijkstra's Algorithm", "KMP Algorithm", "Prim's Algorithm", "Floyd-Warshall"],
      correct: 1,
      explanation: "KMP (Knuth-Morris-Pratt) Algorithm is an efficient pattern matching algorithm that works in O(n+m) time."
    }
  ],
  "Linked Lists": [
    {
      question: "What is the time complexity of inserting at the beginning of a singly linked list?",
      options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
      correct: 0,
      explanation: "Inserting at the beginning of a singly linked list is O(1) as we only need to adjust the head pointer."
    },
    {
      question: "How do you detect a cycle in a linked list efficiently?",
      options: ["Using a hash table", "Using Floyd's cycle detection (fast & slow pointers)", "Using recursion", "Both A and B"],
      correct: 3,
      explanation: "Both hash table O(n) space and Floyd's cycle detection O(1) space can detect cycles, but Floyd's is more space-efficient."
    }
  ],
  "Stacks": [
    {
      question: "What is the time complexity of push and pop operations in a stack?",
      options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
      correct: 0,
      explanation: "Both push and pop operations in a stack are O(1) as they only modify the top element."
    },
    {
      question: "Which data structure is best for checking balanced parentheses?",
      options: ["Queue", "Stack", "Array", "Linked List"],
      correct: 1,
      explanation: "Stack is ideal for checking balanced parentheses due to its LIFO property matching the nesting structure."
    }
  ],
  "Queues": [
    {
      question: "What principle does a queue follow?",
      options: ["LIFO", "FIFO", "Random Access", "Priority Based"],
      correct: 1,
      explanation: "Queue follows FIFO (First In First Out) principle where the first element added is the first to be removed."
    },
    {
      question: "What is the advantage of a circular queue over a linear queue?",
      options: ["Faster operations", "Better space utilization", "Easier implementation", "More capacity"],
      correct: 1,
      explanation: "Circular queue reuses freed space, providing better space utilization compared to linear queues."
    }
  ],
  "Trees": [
    {
      question: "What is the time complexity of searching in a balanced BST?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
      correct: 1,
      explanation: "In a balanced BST, search operation takes O(log n) time due to the binary search property."
    },
    {
      question: "Which tree traversal visits nodes in ascending order in a BST?",
      options: ["Preorder", "Inorder", "Postorder", "Level Order"],
      correct: 1,
      explanation: "Inorder traversal (Left-Root-Right) of a BST visits nodes in ascending order."
    }
  ],
  "Graphs": [
    {
      question: "Which algorithm is used to find the shortest path in a weighted graph?",
      options: ["BFS", "DFS", "Dijkstra's Algorithm", "Binary Search"],
      correct: 2,
      explanation: "Dijkstra's Algorithm finds the shortest path in weighted graphs with non-negative weights."
    },
    {
      question: "What is the time complexity of DFS using adjacency list?",
      options: ["O(V)", "O(E)", "O(V+E)", "O(V×E)"],
      correct: 2,
      explanation: "DFS visits all vertices and edges once, resulting in O(V+E) time complexity."
    }
  ],
  "Hashing": [
    {
      question: "What is the average time complexity of search in a hash table?",
      options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
      correct: 0,
      explanation: "Hash tables provide average O(1) time complexity for search, insert, and delete operations."
    },
    {
      question: "Which technique is used to handle collisions in hashing?",
      options: ["Chaining", "Open Addressing", "Both A and B", "None"],
      correct: 2,
      explanation: "Both chaining (using linked lists) and open addressing (probing) are common collision resolution techniques."
    }
  ],
  "Heaps": [
    {
      question: "What is the time complexity of inserting an element in a binary heap?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
      correct: 1,
      explanation: "Insertion in a binary heap requires O(log n) time for the heapify-up operation."
    },
    {
      question: "Which heap property does a min heap satisfy?",
      options: ["Parent ≥ Children", "Parent ≤ Children", "Parent = Children", "No specific order"],
      correct: 1,
      explanation: "In a min heap, every parent node has a value less than or equal to its children."
    }
  ],
  "Dynamic Programming": [
    {
      question: "What are the two main properties required for DP?",
      options: ["Sorting and Searching", "Optimal Substructure and Overlapping Subproblems", "Greedy Choice and Recursion", "Iteration and Memory"],
      correct: 1,
      explanation: "DP requires Optimal Substructure (optimal solution from subproblem solutions) and Overlapping Subproblems (repeated subproblems)."
    },
    {
      question: "What is memoization in DP?",
      options: ["Top-down approach with caching", "Bottom-up approach", "Recursive solution", "Iterative solution"],
      correct: 0,
      explanation: "Memoization is a top-down DP approach that stores results of subproblems to avoid recomputation."
    }
  ],
  "Greedy Algorithms": [
    {
      question: "What is the key principle of greedy algorithms?",
      options: ["Divide and Conquer", "Making locally optimal choices", "Backtracking", "Dynamic Programming"],
      correct: 1,
      explanation: "Greedy algorithms make locally optimal choices at each step hoping to find a global optimum."
    },
    {
      question: "Which problem is best solved using a greedy approach?",
      options: ["0/1 Knapsack", "Fractional Knapsack", "Sudoku", "N-Queens"],
      correct: 1,
      explanation: "Fractional Knapsack can be optimally solved using a greedy approach by selecting items with highest value/weight ratio."
    }
  ],
  "Backtracking": [
    {
      question: "What is the main idea behind backtracking?",
      options: ["Always moving forward", "Trying all possibilities and undoing bad choices", "Using loops", "Using recursion only"],
      correct: 1,
      explanation: "Backtracking tries all possibilities and backtracks (undoes) when a solution path doesn't work."
    },
    {
      question: "Which problem is typically solved using backtracking?",
      options: ["Sorting an array", "Finding shortest path", "N-Queens problem", "Binary search"],
      correct: 2,
      explanation: "N-Queens problem is a classic backtracking problem where we place queens and backtrack on conflicts."
    }
  ],
  "Sorting": [
    {
      question: "What is the best-case time complexity of Quick Sort?",
      options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
      correct: 1,
      explanation: "Quick Sort has O(n log n) time complexity in the best and average cases when the pivot divides the array well."
    },
    {
      question: "Which sorting algorithm is stable and has O(n log n) guaranteed worst-case complexity?",
      options: ["Quick Sort", "Heap Sort", "Merge Sort", "Bubble Sort"],
      correct: 2,
      explanation: "Merge Sort is stable and guarantees O(n log n) time complexity in all cases (best, average, and worst)."
    }
  ],
  "Searching": [
    {
      question: "What is the prerequisite for binary search?",
      options: ["Sorted array", "Unsorted array", "Linked list", "Hash table"],
      correct: 0,
      explanation: "Binary search requires the array to be sorted to work correctly by repeatedly dividing the search space."
    },
    {
      question: "What is the time complexity of binary search?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
      correct: 1,
      explanation: "Binary search has O(log n) time complexity as it divides the search space in half at each step."
    }
  ]
};
