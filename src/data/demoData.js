// Demo data for the educational platform

// Teacher demo account
export const teacherAccount = {
  id: "teacher1",
  email: "praveen@gmail.com",
  password: "teacher123",
  name: "Praveen",
  role: "teacher"
};

// Admin demo account
export const adminAccount = {
  id: "admin1",
  email: "admin@gmail.com",
  password: "admin123",
  name: "Admin",
  role: "admin"
};

// Student demo accounts
export const studentAccounts = [
  {
    id: "2400032113",
    email: "vikasreddy9391@gmail.com",
    password: "student123",
    name: "Sai vikas",
    role: "student"
  },
  {
    id: "2400032024",
    email: "jagadeesh@gmail.com",
    password: "student123",
    name: "jagadeesh",
    role: "student"
  },
  {
    id: "2400032027",
    email: "pranay@gmail.com",
    password: "student123",
    name: "pranay",
    role: "student"
  },
  {
    id: "student4",
    email: "shiva@gmail.com",
    password: "student123",
    name: "shiva",
    role: "student"
  },
  {
    id: "student5",
    email: "aditya@gmail.com",
    password: "student123",
    name: "aditya",
    role: "student"
  },
  {
    id: "student6",
    email: "vardhan@gmail.com",
    password: "student123",
    name: "Vardhan",
    role: "student"
  },
  {
    id: "student7",
    email: "prasad@gmail.com",
    password: "student123",
    name: "PRASAD",
    role: "student"
  }
];

// Course data
export const courses = [
  {
    id: "course1",
    title: "Introduction to Programming",
    description: "Learn the basics of programming with Python",
    progress: {
      "2400032113": 75,
      "2400032024": 60,
      "2400032027": 85,
      student4: 45,
      student5: 90,
      student6: 30,
      student7: 65
    },
    topics: [
      "Variables and Data Types",
      "Control Structures",
      "Functions",
      "Lists and Dictionaries",
      "File I/O"
    ]
  },
  {
    id: "course2",
    title: "Web Development Fundamentals",
    description: "Learn HTML, CSS, and JavaScript",
    progress: {
      "2400032113": 85,
      "2400032024": 70,
      "2400032027": 55,
      student4: 90,
      student5: 40,
      student6: 75,
      student7: 60
    },
    topics: [
      "HTML Basics",
      "CSS Styling",
      "JavaScript Fundamentals",
      "DOM Manipulation",
      "Responsive Design"
    ]
  },
  {
    id: "course3",
    title: "Data Structures and Algorithms",
    description: "Learn essential computer science concepts",
    progress: {
      "2400032113": 50,
      "2400032024": 65,
      "2400032027": 80,
      student4: 35,
      student5: 70,
      student6: 55,
      student7: 90
    },
    topics: [
      "Arrays and Linked Lists",
      "Stacks and Queues",
      "Trees and Graphs",
      "Sorting Algorithms",
      "Search Algorithms"
    ]
  },
  {
    id: "course4",
    title: "Database Management",
    description: "Learn SQL and database design",
    progress: {
      "2400032113": 60,
      "2400032024": 80,
      "2400032027": 45,
      student4: 75,
      student5: 55,
      student6: 90,
      student7: 40
    },
    topics: [
      "Database Design",
      "SQL Basics",
      "Joins and Relationships",
      "Indexing and Optimization",
      "Transactions"
    ]
  },
  {
    id: "course5",
    title: "English Literature",
    description: "Explore classic literature and improve writing skills",
    progress: {
      "2400032113": 0,
      "2400032024": 0,
      "2400032027": 0,
      student4: 0,
      student5: 0,
      student6: 0,
      student7: 0
    },
    topics: [
      "Literary Analysis",
      "Creative Writing",
      "Poetry",
      "Drama",
      "Novel Study"
    ]
  },
  {
    id: "course6",
    title: "Advanced Mathematics",
    description: "Master calculus, algebra, and geometry concepts",
    progress: {
      "2400032113": 0,
      "2400032024": 0,
      "2400032027": 0,
      student4: 0,
      student5: 0,
      student6: 0,
      student7: 0
    },
    topics: [
      "Calculus",
      "Linear Algebra",
      "Probability",
      "Statistics",
      "Geometry"
    ]
  }
];

// Assignment data
export const assignments = [
  {
    id: "assignment1",
    title: "Python Basics Exercise",
    description: "Create a simple calculator program using Python",
    courseId: "course1",
    dueDate: "2023-12-15",
    submissions: {
      "2400032113": { submitted: true, file: "calculator_alex.pdf", grade: 85 },
      "2400032024": { submitted: true, file: "calculator_jamie.pdf", grade: 78 },
      "2400032027": { submitted: true, file: "calculator_taylor.pdf", grade: 92 },
      student4: { submitted: false },
      student5: { submitted: true, file: "calculator_casey.pdf", grade: 88 },
      student6: { submitted: false },
      student7: { submitted: true, file: "calculator_morgan.pdf", grade: 75 }
    }
  },
  {
    id: "assignment2",
    title: "HTML/CSS Portfolio",
    description: "Create a personal portfolio website using HTML and CSS",
    courseId: "course2",
    dueDate: "2023-12-20",
    submissions: {
      "2400032113": { submitted: true, file: "portfolio_alex.pdf", grade: 90 },
      "2400032024": { submitted: true, file: "portfolio_jamie.pdf", grade: 82 },
      "2400032027": { submitted: false },
      student4: { submitted: true, file: "portfolio_jordan.pdf", grade: 95 },
      student5: { submitted: false },
      student6: { submitted: true, file: "portfolio_riley.pdf", grade: 88 },
      student7: { submitted: true, file: "portfolio_morgan.pdf", grade: 79 }
    }
  }
];

// Quiz data
export const quizzes = [
  {
    id: "quiz1",
    title: "Python Fundamentals",
    courseId: "course1",
    questions: [
      {
        id: "q1",
        question: "What is the correct way to declare a variable in Python?",
        options: [
          "var x = 5;",
          "x = 5",
          "int x = 5;",
          "let x = 5;"
        ],
        correctAnswer: "x = 5",
        topic: "Variables and Data Types"
      },
      {
        id: "q2",
        question: "Which of the following is a mutable data type in Python?",
        options: [
          "String",
          "Tuple",
          "List",
          "Integer"
        ],
        correctAnswer: "List",
        topic: "Variables and Data Types"
      }
    ]
  },
  {
    id: "quiz2",
    title: "HTML Basics",
    courseId: "course2",
    questions: [
      {
        id: "q1",
        question: "Which HTML tag is used to create a hyperlink?",
        options: [
          "<link>",
          "<a>",
          "<href>",
          "<url>"
        ],
        correctAnswer: "<a>",
        topic: "HTML Basics"
      },
      {
        id: "q2",
        question: "Which attribute is used to specify the URL in an anchor tag?",
        options: [
          "link",
          "src",
          "href",
          "url"
        ],
        correctAnswer: "href",
        topic: "HTML Basics"
      }
    ]
  }
];

// Student quiz results
export const quizResults = {
  "2400032113": [
    { quizId: "quiz1", score: 80, mistakes: ["q2"] },
    { quizId: "quiz2", score: 100, mistakes: [] }
  ],
  "2400032024": [
    { quizId: "quiz1", score: 100, mistakes: [] },
    { quizId: "quiz2", score: 50, mistakes: ["q1", "q2"] }
  ],
  "2400032027": [
    { quizId: "quiz1", score: 50, mistakes: ["q1", "q2"] },
    { quizId: "quiz2", score: 100, mistakes: [] }
  ],
  student4: [
    { quizId: "quiz1", score: 50, mistakes: ["q1", "q2"] },
    { quizId: "quiz2", score: 50, mistakes: ["q1", "q2"] }
  ],
  student5: [
    { quizId: "quiz1", score: 100, mistakes: [] },
    { quizId: "quiz2", score: 100, mistakes: [] }
  ],
  student6: [
    { quizId: "quiz1", score: 0, mistakes: ["q1", "q2"] },
    { quizId: "quiz2", score: 50, mistakes: ["q1"] }
  ],
  student7: [
    { quizId: "quiz1", score: 50, mistakes: ["q1"] },
    { quizId: "quiz2", score: 50, mistakes: ["q2"] }
  ]
};

// Topic resources for quiz mistakes
export const topicResources = {
  "Variables and Data Types": {
    videoUrl: "https://www.youtube.com/watch?v=khKv-8q7YmY",
    text: "Variables are containers for storing data values. In Python, you don't need to declare a variable type, and you can change the value later.",
    code: "# Example of Python variables\nx = 5           # integer\ny = 3.14        # float\nname = 'Python'  # string\nis_fun = True    # boolean"
  },
  "HTML Basics": {
    videoUrl: "https://www.youtube.com/watch?v=UB1O30fR-EE",
    text: "HTML (HyperText Markup Language) is the standard markup language for creating web pages. It describes the structure of a web page using elements.",
    code: "<!-- Basic HTML structure -->\n<!DOCTYPE html>\n<html>\n<head>\n  <title>Page Title</title>\n</head>\n<body>\n  <h1>My First Heading</h1>\n  <p>My first paragraph.</p>\n  <a href=\"https://example.com\">This is a link</a>\n</body>\n</html>"
  }
};