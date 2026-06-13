const questions = [
{
question: "Which language is used for web page structure?",
answers: [
{text:"HTML", correct:true},
{text:"CSS", correct:false},
{text:"Java", correct:false},
{text:"Python", correct:false}
]
},
{
question: "Which language is used for styling websites?",
answers: [
{text:"Java", correct:false},
{text:"HTML", correct:false},
{text:"CSS", correct:true},
{text:"C++", correct:false}
]
},
{
question: "Which language adds interactivity to websites?",
answers: [
{text:"Python", correct:false},
{text:"JavaScript", correct:true},
{text:"HTML", correct:false},
{text:"SQL", correct:false}
]
},
{
question: "What does CSS stand for?",
answers: [
{text:"Computer Style Sheets", correct:false},
{text:"Creative Style System", correct:false},
{text:"Cascading Style Sheets", correct:true},
{text:"Colorful Style Sheets", correct:false}
]
},
{
question: "Which company developed Java?",
answers: [
{text:"Microsoft", correct:false},
{text:"Sun Microsystems", correct:true},
{text:"Google", correct:false},
{text:"Apple", correct:false}
]
}
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
currentQuestionIndex = 0;
score = 0;
showQuestion();
}

function showQuestion(){
resetState();

let currentQuestion = questions[currentQuestionIndex];
questionElement.innerText = currentQuestion.question;

currentQuestion.answers.forEach(answer=>{
const button = document.createElement("button");
button.innerText = answer.text;
button.classList.add("btn");

if(answer.correct){
button.dataset.correct = answer.correct;
}

button.addEventListener("click", selectAnswer);
answerButtons.appendChild(button);
});
}

function resetState(){
nextButton.style.display = "none";

while(answerButtons.firstChild){
answerButtons.removeChild(answerButtons.firstChild);
}
}

function selectAnswer(e){
const selectedBtn = e.target;
const correct = selectedBtn.dataset.correct === "true";

if(correct){
score++;
selectedBtn.classList.add("correct");
}else{
selectedBtn.classList.add("wrong");
}

Array.from(answerButtons.children).forEach(button=>{
if(button.dataset.correct==="true"){
button.classList.add("correct");
}
button.disabled = true;
});

nextButton.style.display = "block";
}

nextButton.addEventListener("click", ()=>{
currentQuestionIndex++;

if(currentQuestionIndex < questions.length){
showQuestion();
}else{
showScore();
}
});

function showScore(){
document.getElementById("question-container").classList.add("hide");
document.getElementById("result-container").classList.remove("hide");
document.getElementById("score").innerText =
`${score} / ${questions.length}`;
}

function restartQuiz(){
location.reload();
}

startQuiz();