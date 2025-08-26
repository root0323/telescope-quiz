const startButton = document.getElementById('start-btn');
const restartButton = document.getElementById('restart-btn');
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionElement = document.getElementById('question');
const answerButtonsElement = document.getElementById('answer-buttons');
const timerElement = document.getElementById('timer');
const scoreElement = document.getElementById('score');

let shuffledQuestions, currentQuestionIndex;
let score = 0;
let timer;
let timeLeft = 30;

const questions = [
    {
        question: '케플러 망원경의 대물렌즈-접안렌즈로 옳은 것은?',
        answers: [
            { text: '볼록렌즈-볼록렌즈', correct: true },
            { text: '볼록렌즈-오목렌즈', correct: false },
            { text: '오목렌즈-볼록렌즈', correct: false },
            { text: '오목렌즈-오목렌즈', correct: false }
        ]
    },
    {
        question: '항성을 찾아라',
        answers: [
            { text: '알타이르', correct: false },
            { text: '알데바란', correct: false },
            { text: '베가', correct: true },
            { text: '스피카', correct: false }
        ]
    },
    {
        question: '굴절 망원경에서 발생하기 쉬운 대표적인 광학적 결합은?',
        answers: [
            { text: '코마수차', correct: false },
            { text: '색수차', correct: true },
            { text: '구면수차', correct: false },
            { text: '왜곡수차', correct: false }
        ]
    },
    {
        question: '갈릴레이식/ 케플러식 망원경의 가장 앞쪽에 위치하며 빛을 모아 상을 만드는 부분의 이름은?',
        answers: [
            { text: '접안렌즈', correct: false },
            { text: '반사경', correct: false },
            { text: '대물렌즈', correct: true },
            { text: '보조경', correct: false }
        ]
    },
    {
        question: '적도의가 경위대보다 많이 쓰이는 이유',
        answers: [
            { text: '천체 관측의 정확성이 더 높기에', correct: true },
            { text: '파인더 정렬이 편해서', correct: false },
            { text: '먼저 쓰였기에', correct: false },
            { text: '경위대가 비싸서', correct: false }
        ]
    }
];

startButton.addEventListener('click', startGame);
restartButton.addEventListener('click', startGame);

function startGame() {
    score = 0;
    startScreen.style.display = 'none';
    resultScreen.style.display = 'none';
    quizScreen.style.display = 'block';
    shuffledQuestions = questions.sort(() => Math.random() - 0.5);
    currentQuestionIndex = 0;
    setNextQuestion();
}

function setNextQuestion() {
    resetState();
    if (currentQuestionIndex < shuffledQuestions.length) {
        showQuestion(shuffledQuestions[currentQuestionIndex]);
        timeLeft = 30;
        timerElement.innerText = timeLeft;
        startTimer();
    } else {
        showResult();
    }
}

function showQuestion(question) {
    questionElement.innerText = question.question;
    question.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn');
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timerElement.innerText = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            selectAnswer({ target: null }); // 시간이 초과되면 정답을 선택하지 않은 것으로 간주
        }
    }, 1000);
}

function resetState() {
    clearInterval(timer);
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

function selectAnswer(e) {
    clearInterval(timer);
    const selectedButton = e.target;
    const correct = selectedButton && selectedButton.dataset.correct === 'true';

    if (correct) {
        score++;
    }

    Array.from(answerButtonsElement.children).forEach(button => {
        setStatusClass(button, button.dataset.correct);
    });

    setTimeout(() => {
        currentQuestionIndex++;
        setNextQuestion();
    }, 1500); // 1.5초 후 다음 문제로
}

function setStatusClass(element, correct) {
    clearStatusClass(element);
    if (correct) {
        element.classList.add('correct');
    } else {
        element.classList.add('incorrect');
    }
}

function clearStatusClass(element) {
    element.classList.remove('correct');
    element.classList.remove('incorrect');
}

function showResult() {
    quizScreen.style.display = 'none';
    resultScreen.style.display = 'block';
    scoreElement.innerText = `총 ${questions.length}문제 중 ${score}문제를 맞혔습니다!`;
}
