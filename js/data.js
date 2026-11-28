const QUIZ_DATA = [
  {
    id: "geography",
    name: "Geography",
    icon: "🌍",
    description: "Countries, capitals, and landmarks.",
    questions: [
      {
        question: "What is the capital of Australia?",
        options: ["Sydney", "Melbourne", "Canberra", "Perth"],
        answer: 2
      },
      {
        question: "Which river is the longest in Africa?",
        options: ["The Congo", "The Nile", "The Niger", "The Zambezi"],
        answer: 1
      },
      {
        question: "Which country has the largest population?",
        options: ["United States", "China", "India", "Indonesia"],
        answer: 2
      },
      {
        question: "Mount Everest is part of which mountain range?",
        options: ["The Andes", "The Alps", "The Rockies", "The Himalayas"],
        answer: 3
      },
      {
        question: "Which ocean is the largest?",
        options: ["Atlantic Ocean", "Pacific Ocean", "Indian Ocean", "Arctic Ocean"],
        answer: 1
      }
    ]
  },
  {
    id: "science",
    name: "Science",
    icon: "🔬",
    description: "Biology, chemistry, and physics basics.",
    questions: [
      {
        question: "What is the chemical symbol for gold?",
        options: ["Go", "Gd", "Au", "Ag"],
        answer: 2
      },
      {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Mercury"],
        answer: 1
      },
      {
        question: "Which organelle is known as the powerhouse of the cell?",
        options: ["Nucleus", "Ribosome", "Mitochondria", "Golgi apparatus"],
        answer: 2
      },
      {
        question: "Which gas do plants absorb from the air for photosynthesis?",
        options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"],
        answer: 2
      },
      {
        question: "What is the pH of pure water at 25°C?",
        options: ["0", "5", "7", "14"],
        answer: 2
      }
    ]
  },
  {
    id: "history",
    name: "History",
    icon: "📜",
    description: "Key events and figures from the past.",
    questions: [
      {
        question: "In what year did World War II end?",
        options: ["1918", "1939", "1945", "1950"],
        answer: 2
      },
      {
        question: "Who was the first President of the United States?",
        options: ["Thomas Jefferson", "John Adams", "Abraham Lincoln", "George Washington"],
        answer: 3
      },
      {
        question: "Who painted the Mona Lisa?",
        options: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Vincent van Gogh"],
        answer: 1
      },
      {
        question: "In what year did the Berlin Wall fall?",
        options: ["1961", "1979", "1989", "1991"],
        answer: 2
      },
      {
        question: "Who was the first person to walk on the Moon?",
        options: ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin", "John Glenn"],
        answer: 1
      }
    ]
  },
  {
    id: "computer-science",
    name: "Computer Science",
    icon: "💻",
    description: "Programming and computing fundamentals.",
    questions: [
      {
        question: "What does CPU stand for?",
        options: [
          "Central Processing Unit",
          "Computer Personal Unit",
          "Central Program Utility",
          "Core Processing Unit"
        ],
        answer: 0
      },
      {
        question: "What is the decimal number 5 in binary?",
        options: ["110", "101", "111", "100"],
        answer: 1
      },
      {
        question: "Which data structure follows Last In, First Out (LIFO)?",
        options: ["Queue", "Stack", "Linked list", "Hash table"],
        answer: 1
      },
      {
        question: "What is the time complexity of binary search on a sorted array?",
        options: ["O(1)", "O(n)", "O(log n)", "O(n log n)"],
        answer: 2
      },
      {
        question: "What does HTML stand for?",
        options: [
          "HyperText Markup Language",
          "HighText Machine Language",
          "Hyperlink and Text Markup Language",
          "Home Tool Markup Language"
        ],
        answer: 0
      }
    ]
  },
  {
    id: "math",
    name: "Math",
    icon: "➗",
    description: "Arithmetic, algebra, and logic.",
    questions: [
      {
        question: "What is 7 × 8?",
        options: ["54", "56", "63", "64"],
        answer: 1
      },
      {
        question: "What is the square root of 144?",
        options: ["11", "12", "13", "14"],
        answer: 1
      },
      {
        question: "Solve for x: 2x + 3 = 11",
        options: ["3", "4", "5", "7"],
        answer: 1
      },
      {
        question: "What is π rounded to two decimal places?",
        options: ["3.12", "3.14", "3.16", "3.41"],
        answer: 1
      },
      {
        question: "What is 15% of 200?",
        options: ["15", "20", "30", "35"],
        answer: 2
      }
    ]
  },
  {
    id: "pop-culture",
    name: "Pop Culture",
    icon: "🎬",
    description: "Movies, music, and entertainment.",
    questions: [
      {
        question: "Which band released the album Abbey Road?",
        options: ["The Rolling Stones", "The Beatles", "Queen", "Led Zeppelin"],
        answer: 1
      },
      {
        question: "Who directed the 1975 movie Jaws?",
        options: ["George Lucas", "Martin Scorsese", "Steven Spielberg", "James Cameron"],
        answer: 2
      },
      {
        question: "Which artist released the 1982 album Thriller?",
        options: ["Prince", "Michael Jackson", "Madonna", "Stevie Wonder"],
        answer: 1
      },
      {
        question: "What school does Harry Potter attend?",
        options: ["Hogwarts", "Durmstrang", "Beauxbatons", "Ilvermorny"],
        answer: 0
      },
      {
        question: "In which city is the TV show Friends set?",
        options: ["Los Angeles", "Chicago", "Boston", "New York City"],
        answer: 3
      }
    ]
  }
];
