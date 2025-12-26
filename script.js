const questions = [
    {
        question: "Which language runs in a web browser?",
        answers: [
            { text: "Java", correct: false },
            { text: "C", correct: false },
            { text: "JavaScript", correct: true },
            { text: "Python", correct: false }
        ]
    },
    {
        question: "What does CSS stand for?",
        answers: [
            { text: "Central Style Sheets", correct: false },
            { text: "Cascading Style Sheets", correct: true },
            { text: "Cascading Simple Sheets", correct: false }
        ]
    },
    {
         question: "Inside which HTML element do we put the JavaScript?",
        answers: [
            { text: "<JS>", correct: false },
            { text: "<script>", correct: true },
            { text: "<java>", correct: false }
        ]
    },
    {
            question: "How do you write 'Hello World' in an alert box?",
        answers: [
            { text: "msg('Hello World');", correct: false },
            { text: "alertbox('Hello World');", correct: false },
            { text: "alert('Hello World');", correct: true }
        ]
    },
    {
         question: "JavaScript and Java are the same programming language?",
        answers: [
            { text: "False", correct: true },
            { text: "True", correct: false },
        ]
    }
];

let currentQuestionIndex = 0;
let score = 0;

const questionEl = document.getElementById('question-text');
const answerButtonsEl = document.getElementById('answer-buttons');
const nextBtn = document.getElementById('next-btn');
const resultContainer = document.getElementById('result-container');

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultContainer.classList.add('hide');
    nextBtn.classList.add('hide');
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    questionEl.innerText = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn');
        if (answer.correct) { button.dataset.correct = answer.correct; }
        button.addEventListener('click', selectAnswer);
        answerButtonsEl.appendChild(button);
    });
}

function resetState() {
    nextBtn.classList.add('hide');
    while (answerButtonsEl.firstChild) {
        answerButtonsEl.removeChild(answerButtonsEl.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if (isCorrect) {
        selectedBtn.classList.add('correct');
        score++;
    } else {
        selectedBtn.classList.add('wrong');
    }
    
    // Disable all buttons after selection
    Array.from(answerButtonsEl.children).forEach(button => {
        if(button.dataset.correct === "true") button.classList.add('correct');
        button.disabled = true;
    });

    if (questions.length > currentQuestionIndex + 1) {
        nextBtn.classList.remove('hide');
    } else {
        showScore();
    }
}

function showScore() {
    resetState();
    questionEl.innerText = "Quiz Finished!";
    resultContainer.classList.remove('hide');
    document.getElementById('score-text').innerText = `You scored ${score} out of ${questions.length}!`;
}

nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion();
});

document.getElementById('restart-btn').addEventListener('click', startQuiz);

startQuiz();