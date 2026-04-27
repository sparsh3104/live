const questions = [
  {
    question: "What is the capital of India?",
    answers: ["Mumbai", "Delhi", "Chennai", "Kolkata"],
    correct: 1
  },
  {
    question: "Which language runs in a browser?",
    answers: ["Python", "Java", "C++", "JavaScript"],
    correct: 3
  },
  {
    question: "2 + 2 = ?",
    answers: ["3", "4", "5", "6"],
    correct: 1
  }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");

function loadQuestion() {
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  answersEl.innerHTML = "";

  q.answers.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.textContent = answer;

    btn.onclick = () => selectAnswer(index);

    answersEl.appendChild(btn);
  });
}

function selectAnswer(index) {
  const correctIndex = questions[currentQuestion].correct;

  if (index === correctIndex) {
    score++;
  }

  nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
    nextBtn.style.display = "none";
  } else {
    showResult();
  }
});

function showResult() {
  questionEl.style.display = "none";
  answersEl.style.display = "none";
  nextBtn.style.display = "none";

  resultEl.textContent = `Your Score: ${score} / ${questions.length}`;
}

// start quiz
loadQuestion();
nextBtn.style.display = "none";