const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const questionContainer = document.getElementById("question-container");
const scoreContainer = document.getElementById("score-container");
const scoreSpan = document.getElementById("score");
const totalSpan = document.getElementById("total");
const restartBtn = document.getElementById("restart-btn");

let currentQuestionIndex = 0;
let score = 0;

const questions = [
  {
    questions: "Which of these is a way to declare a variable in JavaScript?",
    answers: [
      { text: "var", correct: false },
      { text: "let", correct: false },
      { text: "const", correct: false },
      { text: "all of the above", correct: true }
    ]
  },
  {
    questions: "What does '===' mean in JavaScript?",
    answers: [
      { text: "Equal value and type", correct: true },
      { text: "Equal value only", correct: false },
      { text: "Assignment operator", correct: false },
      { text: "Strictly not equal", correct: false }
    ]
  },
  {
    questions: "Which method adds an element to the end of an array?",
    answers: [
      { text: "push()", correct: true },
      { text: "pop()", correct: false },
      { text: "shift()", correct: false },
      { text: "unshift()", correct: false }
    ]
  },
  {
    questions: "How do you create a function in JavaScript?",
    answers: [
      { text: "function myFunc() {}", correct: false },
      { text: "let myFunc = () => {}", correct: false },
      { text: "Both are correct", correct: true },
      { text: "func myFunc() {}", correct: false }
    ]
  },
  {
    questions: "Which keyword is used to create a conditional branch in JavaScript?",
    answers: [
      { text: "if", correct: true },
      { text: "else", correct: false },
      { text: "switch", correct: false },
      { text: "for", correct: false }
    ]
  }
];

function startQuiz() {
  currentQuestionIndex = 0;                
  score = 0;                               
  scoreContainer.classList.add("hide");    
  restartBtn.classList.add("hide");       
  questionContainer.classList.remove("hide"); 
  nextButton.style.display = "none";       
  showQuestion();                           
}

function showQuestion() {
  resetState();                             
  const currentQuestion = questions[currentQuestionIndex]; 
  questionElement.innerText = `${currentQuestionIndex + 1}. ${currentQuestion.questions}`; 

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.innerText = answer.text;                
    button.classList.add("btn");                     
    answerButtons.appendChild(button);        

   
    if (answer.correct) button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);
  });
}

function resetState() {
  nextButton.style.display = "none";          
  while (answerButtons.firstChild) answerButtons.removeChild(answerButtons.firstChild); 
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";

  if (isCorrect) score++;

  Array.from(answerButtons.children).forEach(button => {
    button.disabled = true;

    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedBtn) {
      button.classList.add("incorrect");
    }
  });

  if (currentQuestionIndex === questions.length - 1) {
    setTimeout(() => {
      questionContainer.classList.add("hide");
      nextButton.style.display = "none";
      scoreSpan.innerText = score;
      totalSpan.innerText = questions.length;
      scoreContainer.classList.remove("hide");
      restartBtn.classList.remove("hide");
    }, 2000);
  } else {
    nextButton.style.display = "block";
  }
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;                      
  showQuestion();
});

restartBtn.addEventListener("click", () => {
  startQuiz();                         
});

startQuiz();
