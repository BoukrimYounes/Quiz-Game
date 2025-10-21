// Quiz questions
const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];
//  DOM ELEMENTS

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-question");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

// quiz state variables

let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;
const totalQuestions = quizQuestions.length;

totalQuestionsSpan.textContent = totalQuestions;
maxScoreSpan.textContent = totalQuestions;

// event listeners

startButton.addEventListener("click", startQuiz);

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  startScreen.classList.remove("active");
  quizScreen.classList.add("active");
  scoreSpan.textContent = score;
  showQuestion();
};

function showQuestion() {
  answersDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];
  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  //  Display question text
  questionText.textContent = currentQuestion.question;

  // Dissable Buttons
  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.classList.add("answers-btn");
    button.textContent = answer.text;
    button.dataset.correct = answer.correct;
    answersContainer.appendChild(button);

    button.addEventListener("click", selectAnswer);

    // Display progress
    const progressPercent = (currentQuestionIndex / totalQuestions) * 100;
    progressBar.style.width = progressPercent + "%";
  });
}

function selectAnswer(e) {
  if (answersDisabled) return;
  answersDisabled = true;
  const selectedButton = e.target;
  const isCorrect = selectedButton.dataset.correct === "true";
  // Highlight correct answer
  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }
  // Optionally handle incorrect answer
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  // Move to next question after a delay
  setTimeout(() => {
    currentQuestionIndex++;
    answersContainer.innerHTML = "";
    if (currentQuestionIndex < totalQuestions) {
      showQuestion();
    } else {
      showResult();
    }
  }, 1000);
}

function showResult() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");
  finalScoreSpan.textContent = score;
  maxScoreSpan.textContent = totalQuestions;

  // Display result message
  if (score === totalQuestions) {
    resultMessage.textContent = "Perfect score! You're a genius!";
  } else if (score > totalQuestions / 2) {
    resultMessage.textContent = "Great job! You really know your stuff.";
  } else {
    resultMessage.textContent = "Better luck next time!";
  }
}

restartButton.addEventListener("click", () => {
  resultScreen.classList.remove("active");
  startScreen.classList.add("active");
});
