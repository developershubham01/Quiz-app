import React, { useState, useEffect } from "react";
import "./QuizApp.css"; // Import CSS file

const QuizApp = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
 // ✅ fixed
  const [showResult, setShowResult] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [fadeIn, setFadeIn] = useState(true);

 const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Hyper Transfer Markup Language",
      "Home Tool Markup Language",
    ],
    correctAnswer: 0,
  },
  {
    question: "Which of these is a JavaScript framework?",
    options: ["Python", "React", "Java", "CSS"],
    correctAnswer: 1,
  },
  {
    question: "What is the output of console.log(typeof [])?",
    options: ["array", "object", "undefined", "null"],
    correctAnswer: 1,
  },
  {
    question: "Which CSS property controls text size?",
    options: ["font-style", "text-size", "font-size", "text-style"],
    correctAnswer: 2,
  },
  {
    question: "What does API stand for?",
    options: [
      "Application Programming Interface",
      "Advanced Programming Interface",
      "Application Process Integration",
      "Automated Programming Interface",
    ],
    correctAnswer: 0,
  },
  {
    question: "Which method adds an element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    correctAnswer: 0,
  },
  {
    question: "What is React used for?",
    options: [
      "Backend development",
      "Database management",
      "Building user interfaces",
      "Server configuration",
    ],
    correctAnswer: 2,
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    options: ["//", "/* */", "#", "--"],
    correctAnswer: 0,
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Computer Style Sheets",
      "Creative Style System",
      "Cascading Style Sheets",
      "Colorful Style Sheets",
    ],
    correctAnswer: 2,
  },
  {
    question: "Which operator returns true if both values are equal in value and type?",
    options: ["==", "===", "=", "!="],
    correctAnswer: 1,
  },
  {
    question: "What is the purpose of the useEffect hook in React?",
    options: [
      "To manage state",
      "To handle side effects",
      "To create components",
      "To style elements",
    ],
    correctAnswer: 1,
  },
  {
    question: "Which data type is immutable in JavaScript?",
    options: ["Object", "Array", "String", "All of the above"],
    correctAnswer: 2,
  },
  {
    question: "What does DOM stand for?",
    options: [
      "Document Object Model",
      "Data Object Management",
      "Digital Object Model",
      "Display Object Model",
    ],
    correctAnswer: 0,
  },
  {
    question: "Which method converts JSON string to JavaScript object?",
    options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.toObject()"],
    correctAnswer: 0,
  },
  {
    question: "What is a closure in JavaScript?",
    options: [
      "A function that returns another function",
      "A function with access to its outer scope",
      "A way to close a program",
      "A method to hide variables",
    ],
    correctAnswer: 1,
  },
  {
    question: "Which CSS property is used to change text color?",
    options: ["font-color", "text-color", "color", "text-style"],
    correctAnswer: 2,
  },
  {
    question: "What is npm?",
    options: [
      "Node Package Manager",
      "New Project Manager",
      "Network Protocol Module",
      "Node Program Manager",
    ],
    correctAnswer: 0,
  },
  {
    question: "Which method creates a new array with processed elements?",
    options: ["forEach()", "map()", "filter()", "reduce()"],
    correctAnswer: 1,
  },
  {
    question: "What is TypeScript?",
    options: [
      "A database language",
      "A superset of JavaScript",
      "A styling language",
      "A testing framework",
    ],
    correctAnswer: 1,
  },
  {
    question: "Which symbol is used for template literals in JavaScript?",
    options: ["${}", "``", "**", "%%"],
    correctAnswer: 1,
  },
  {
    question: "What is the purpose of the useState hook?",
    options: [
      "To manage side effects",
      "To handle events",
      "To manage component state",
      "To create reusable logic",
    ],
    correctAnswer: 2,
  },
  {
    question: "Which method removes the last element from an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    correctAnswer: 1,
  },
  {
    question: "What does URL stand for?",
    options: [
      "Uniform Resource Locator",
      "Universal Reference Link",
      "Uniform Reference Locator",
      "Universal Resource Location",
    ],
    correctAnswer: 0,
  },
  {
    question: "Which CSS property controls element positioning?",
    options: ["display", "position", "layout", "align"],
    correctAnswer: 1,
  },
  {
    question: "What is a promise in JavaScript?",
    options: [
      "A function declaration",
      "An object representing async operation",
      "A variable type",
      "A conditional statement",
    ],
    correctAnswer: 1,
  },
  {
    question: "Which method adds elements to the beginning of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    correctAnswer: 3,
  },
  {
    question: "What is JSX?",
    options: ["JavaScript XML", "Java Syntax Extension", "JSON XML", "JavaScript Extension"],
    correctAnswer: 0,
  },
  {
    question: "Which operator spreads array elements?",
    options: ["...", "::", "&&", "||"],
    correctAnswer: 0,
  },
  {
    question: "What is the virtual DOM?",
    options: [
      "A real DOM element",
      "A programming concept",
      "A lightweight copy of the real DOM",
      "A browser feature",
    ],
    correctAnswer: 2,
  },
  {
    question: "Which method returns a portion of an array?",
    options: ["slice()", "splice()", "split()", "shift()"],
    correctAnswer: 0,
  },
];


  useEffect(() => {
    setFadeIn(true);
    const timer = setTimeout(() => setFadeIn(false), 500);
    return () => clearTimeout(timer);
  }, [currentQuestion]);

  useEffect(() => {
    if (!quizStarted || showResult) return;

    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      handleAnswerSelect(-1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, quizStarted, showResult]); // ✅ ignore missing dep warning

  const handleAnswerSelect = (index) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);

    if (index === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setTimeLeft(30);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setTimeLeft(30);
    setQuizStarted(false);
    setFadeIn(true);
  };

  const startQuiz = () => setQuizStarted(true);

  if (!quizStarted) {
    return (
      <div className="quiz-container">
        <div className="quiz-card">
          <h1 className="quiz-title">Developer Quiz Challenge</h1>
          <div className="instructions">
            <h2>Quiz Instructions</h2>
            <ul>
              <li>This quiz contains {questions.length} questions</li>
              <li>You have 30 seconds per question</li>
              <li>Correct answers earn 1 point</li>
              <li>Immediate feedback is shown</li>
            </ul>
          </div>
          <button onClick={startQuiz} className="start-btn">
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  if (showResult) {
    return (
      <div className="quiz-container">
        <div className="quiz-card">
          <h1 className="quiz-title">Quiz Results</h1>
          <div className="results">
            <div className="score-display">
              <span className="score">{score}</span>/{questions.length}
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${(score / questions.length) * 100}%` }}
              />
            </div>
            <p className="feedback">
              {score === questions.length
                ? "Perfect! 🎯"
                : score >= questions.length * 0.8
                ? "Excellent! 💻"
                : score >= questions.length * 0.6
                ? "Good job! ✨"
                : score >= questions.length * 0.4
                ? "Keep practicing! 📚"
                : "Beginner level - time to study! 🎓"}
            </p>
          </div>
          <button onClick={restartQuiz} className="restart-btn">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    
    <div className="quiz-container">
      <div className={`quiz-card ${fadeIn ? "fade-in" : ""}`}>
        <div className="top-bar">
          <span>
            Question {currentQuestion + 1} of {questions.length}
          </span>
          <span className={`timer ${timeLeft <= 10 ? "warning" : ""}`}>
            ⏱️ {timeLeft}s
          </span>
        </div>
        <h2 className="question">{questions[currentQuestion].question}</h2>
        <div className="options">
          {questions[currentQuestion].options.map((option, index) => {
            let btnClass = "option-btn";
            if (selectedAnswer !== null) {
              if (index === questions[currentQuestion].correctAnswer) {
                btnClass = "option-btn correct";
              } else if (
                index === selectedAnswer &&
                index !== questions[currentQuestion].correctAnswer
              ) {
                btnClass = "option-btn wrong";
              }
            }
            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={selectedAnswer !== null}
                className={btnClass}
              >
                {String.fromCharCode(65 + index)}. {option}
              </button>
            );
          })}
        </div>
        {selectedAnswer !== null && (
          <div className="feedback-box">
            {selectedAnswer === questions[currentQuestion].correctAnswer ? (
              <p className="correct-msg">✅ Correct!</p>
            ) : (
              <p className="wrong-msg">
                ❌ Wrong! Correct answer:{" "}
                {
                  questions[currentQuestion].options[
                    questions[currentQuestion].correctAnswer
                  ]
                }
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizApp;
