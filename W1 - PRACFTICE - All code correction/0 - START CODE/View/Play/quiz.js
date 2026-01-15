// DOMS ELEMENTS  ---------------------------------------------------------
const dom_quiz = document.querySelector("#quiz");
const dom_question = document.querySelector("#question");
const dom_choiceA = document.querySelector("#A");
const dom_choiceB = document.querySelector("#B");
const dom_choiceC = document.querySelector("#C");
const dom_choiceD = document.querySelector("#D");
const dom_score = document.querySelector("#scoreContainer");
const dom_start = document.querySelector("#start");

dom_start.addEventListener("click", onStart);
dom_choiceA.addEventListener("click", () => onPlayerSubmit("A"));
dom_choiceB.addEventListener("click", () => onPlayerSubmit("B"));
dom_choiceC.addEventListener("click", () => onPlayerSubmit("C"));
dom_choiceD.addEventListener("click", () => onPlayerSubmit("D"));


// DATA  ---------------------------------------------------------
let questions = [
  {
    title: "What does HTML stand for?",
    choiceA: "Hi Thierry More Laught",
    choiceB: "How To move Left",
    choiceC: "Ho Theary Missed the Laundry !",
    choiceD: "Hypertext Markup Language",
    correct: "C",
  },
  {
    title: "What does CSS stand for?",
    choiceA: "Cisco and Super Start",
    choiceB: "Ci So Sa",
    choiceC: "Cascading Style Sheets ",
    choiceD: "I don't know !",
    correct: "C",
  },
  {
    title: "What does JS stand for?",
    choiceA: "Junior stars",
    choiceB: "Justing Star",
    choiceC: "Javascript",
    choiceD: "RonanScript",
    correct: "C",
  },
  {
    title: "What the action?",
    choiceA: "job seekr",
    choiceB: "Person",
    choiceC: "Resume",
    choiceD: "Interview",
    correct: "D",

  },
];
let runningQuestionIndex = 0;
let score = 0;

// FUNCTIONS ---------------------------------------------------------

// Hide a given element
function hide(element) {
  // TODO
  element.style.display = "none";
  
}

function show(element) {
  // TODO
  element.style.display = "block";
}

function onStart() {
  // Render the current question
  // Display the quiz view,
    hide(dom_start);
    show(dom_quiz);
    renderQuestion();
}

function renderQuestion() {
  // Render the current question on the quiz view
    const q = questions[runningQuestionIndex];
    dom_question.innerText = q.title;
    dom_choiceA.innerText = q.choiceA;
    dom_choiceB.innerText = q.choiceB;
    dom_choiceC.innerText = q.choiceC;
    dom_choiceD.innerText = q.choiceD;
}

function checkAnswer(answer) {
  // Update the score, display the next question or the score view
  if (answer === questions[runningQuestionIndex].correct) {
    score++;
  }
  runningQuestionIndex++;

  if (runningQuestionIndex < questions.length) {
    renderQuestion();
  } else {
    renderScore();
  }
}

function renderScore() {
  // calculate the amount of question percent answered by the user
  
  // choose the image based on the scorePerCent
  show(dom_score);
  hide(dom_quiz);
  
  let ScorePercent = Math.round((score / questions.length) * 100);
  Comment = "Amazing";
  Image = "../../img/100.png";

    if (ScorePercent <= 20) {
      Comment = "poor";
      Image = "../../img/20.png";
    } else if (ScorePercent <= 40 && ScorePercent >= 21) {
      Comment = "fair";
      Image = "../../img/40.png";
    } else if (ScorePercent <= 60 && ScorePercent >= 41) {
      Comment = "Good";
      Image = "../../img/60.png";
    } else if (ScorePercent <= 80 && ScorePercent >= 61 ) {
      Comment = "Very Good";
      Image = "../../img/80.png";
    }
    dom_score.innerHTML = `
      <h2 class="score-title">Your Score</h2>
      <img src="${Image}" class="score-image">
      <p class="score-comment">${Comment}: <span>${ScorePercent}%</span></p>
      `;
}
// FUNCTIONS ---------------------------------------------------------
show(dom_start);
hide(dom_quiz);
hide(dom_score);
