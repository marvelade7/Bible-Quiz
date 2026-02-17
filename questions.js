// Quiz logic for displaying questions and handling answers
import { questionBank } from './Question Bank.js';

// Utility to pick 10 random questions
function getRandomQuestions(bank, count) {
    const shuffled = [...bank].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}

const quizQuestions = getRandomQuestions(questionBank, 10);
let currentQuestion = 0;
let score = 0;

function showQuestion() {
    const questionElem = document.querySelector('.question');
    const optionElem = document.getElementById('option');
    const resultElem = document.querySelector('.result');
    resultElem.style.display = 'none';

    if (currentQuestion < quizQuestions.length) {
        const q = quizQuestions[currentQuestion];
        questionElem.textContent = q.question;
        optionElem.innerHTML = '';
        q.options.forEach(option => {
            const btn = document.createElement('button');
            btn.textContent = option;
            btn.onclick = () => checkAnswer(option);
            optionElem.appendChild(btn);
        });
    } else {
        showResult();
    }
}

function checkAnswer(selected) {
    if (selected === quizQuestions[currentQuestion].answer) {
        score++;
    }
    currentQuestion++;
    showQuestion();
}

function showResult() {
    document.querySelector('.question').textContent = '';
    document.getElementById('option').innerHTML = '';
    const resultElem = document.querySelector('.result');
    resultElem.style.display = 'block';
    resultElem.querySelector('h2').textContent = `Quiz Over! Your score: ${score}/10`;
}

document.getElementById('restart').onclick = function() {
    currentQuestion = 0;
    score = 0;
    showQuestion();
};

// Start quiz on page load
showQuestion();
