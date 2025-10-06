
 
// Questions Data
const questions = [
    {
        id: 1,
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyper Transfer Markup Language",
            "Hypertext Markdown Language"
        ],
        correctAnswer: 0,
        category: "Web Development",
        difficulty: "easy"
    },
    {
        id: 2,
        question: "Which of these is a JavaScript framework?",
        options: [
            "Django",
            "React",
            "Flask",
            "Rails"
        ],
        correctAnswer: 1,
        category: "Web Development",
        difficulty: "medium"
    },
    {
        id: 3,
        question: "What is the result of 7 x 8?",
        options: [
            "54",
            "56",
            "64",
            "72"
        ],
        correctAnswer: 1,
        category: "Math",
        difficulty: "easy"
    },
    {
        id: 4,
        question: "Which planet is known as the Red Planet?",
        options: [
            "Venus",
            "Mars",
            "Jupiter",
            "Saturn"
        ],
        correctAnswer: 1,
        category: "Science",
        difficulty: "easy"
    },
    {
        id: 5,
        question: "What is the capital of Australia?",
        options: [
            "Sydney",
            "Melbourne",
            "Canberra",
            "Perth"
        ],
        correctAnswer: 2,
        category: "Geography",
        difficulty: "medium"
    },
    {
        id: 6,
        question: "Solve for x: 2x² - 5x + 3 = 0",
        options: [
            "x = 1, 1.5",
            "x = -1, -1.5",
            "x = 2, 3",
            "x = -2, -3"
        ],
        correctAnswer: 0,
        category: "Math",
        difficulty: "hard"
    },
    {
        id: 7,
        question: "What is the time complexity of a binary search algorithm?",
        options: [
            "O(1)",
            "O(n)",
            "O(log n)",
            "O(n²)"
        ],
        correctAnswer: 2,
        category: "Computer Science",
        difficulty: "medium"
    },
    {
        id: 8,
        question: "Who was the first President of the United States?",
        options: [
            "Thomas Jefferson",
            "George Washington",
            "Abraham Lincoln",
            "John Adams"
        ],
        correctAnswer: 1,
        category: "History",
        difficulty: "easy"
    },
    {
        id: 9,
        question: "Who wrote 'To Kill a Mockingbird'?",
        options: [
            "J.D. Salinger",
            "Harper Lee",
            "Mark Twain",
            "Ernest Hemingway"
        ],
        correctAnswer: 1,
        category: "Literature",
        difficulty: "medium"
    },
    {
        id: 10,
        question: "What is the largest ocean on Earth?",
        options: [
            "Atlantic Ocean",
            "Indian Ocean",
            "Arctic Ocean",
            "Pacific Ocean"
        ],
        correctAnswer: 3,
        category: "Geography",
        difficulty: "easy"
    }
];// State Variables
let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];
let selectedCategory = 'all';
let selectedDifficulty = 'all';
let userAnswers = [];// DOM Elements
const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const resultsScreen = document.getElementById('resultsScreen');
const startBtn = document.getElementById('startBtn');
const categorySelect = document.getElementById('category');
const difficultySelect = document.getElementById('difficulty');
const questionCount = document.getElementById('questionCount');
const questionNum = document.getElementById('questionNum');
const categoryInfo = document.getElementById('categoryInfo');
const currentScore = document.getElementById('currentScore');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const questionText = document.getElementById('questionText');
const optionsList = document.getElementById('options');
const nextBtn = document.getElementById('nextBtn');
const finalScore = document.getElementById('finalScore');
const feedback = document.getElementById('feedback');
const correctCount = document.getElementById('correctCount');
const incorrectCount = document.getElementById('incorrectCount');
const retryBtn = document.getElementById('retryBtn');// Utility Functions
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}function getFilteredQuestions() {
    let filtered = [...questions];
    if (selectedCategory !== 'all') {
        filtered = filtered.filter(q => q.category === selectedCategory);
    }
    if (selectedDifficulty !== 'all') {
        filtered = filtered.filter(q => q.difficulty === selectedDifficulty);
    }
    return shuffleArray(filtered);
}function shuffleOptions(question) {
    const shuffledOptions = shuffleArray([...question.options]);
    const correctOption = question.options[question.correctAnswer];
    const newCorrectIndex = shuffledOptions.indexOf(correctOption);
    return {
        ...question,
        options: shuffledOptions,
        correctAnswer: newCorrectIndex
    };
}function updateQuestionCount() {
    const filtered = getFilteredQuestions();
    questionCount.textContent = filtered.length > 0 ? 
        `${filtered.length} questions ready for your quiz!` : 
        'No questions available with these filters. Try different settings.';
    startBtn.disabled = filtered.length === 0;
}function showSection(section) {
    startScreen.classList.remove('active');
    quizScreen.classList.remove('active');
    resultsScreen.classList.remove('active');
    section.classList.add('active');
}function startQuiz() {
    selectedCategory = categorySelect.value;
    selectedDifficulty = difficultySelect.value;
    
    const filteredQuestions = getFilteredQuestions();
    shuffledQuestions = filteredQuestions.map(q => shuffleOptions(q));
    
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    
    showSection(quizScreen);
    loadQuestion();
}function loadQuestion() {
    if (currentQuestionIndex >= shuffledQuestions.length) {
        showResults();
        return;
    }    const question = shuffledQuestions[currentQuestionIndex];
    
    questionNum.textContent = `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}`;
    categoryInfo.innerHTML = `<i class="fas fa-tag"></i> ${question.category} • <i class="fas fa-signal"></i> ${question.difficulty}`;
    currentScore.textContent = `Score: ${score}/${shuffledQuestions.length}`;
    
    const progress = ((currentQuestionIndex) / shuffledQuestions.length) * 100;
    progressFill.style.width = `${progress}%`;
    progressText.textContent = `${Math.round(progress)}%`;
    
    questionText.textContent = question.question;
    optionsList.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <div class="option">
                <input type="radio" name="answer" id="option${index}" value="${index}">
                <label for="option${index}">${option}</label>
            </div>
        `;
        optionsList.appendChild(li);
    });
    
    document.querySelectorAll('input[name="answer"]').forEach(input => {
        input.addEventListener('change', () => {
            nextBtn.disabled = false;
        });
    });
    
    nextBtn.disabled = true;
}function nextQuestion() {
    const selectedOption = document.querySelector('input[name="answer"]:checked');
    if (!selectedOption) return;    const answerIndex = parseInt(selectedOption.value);
    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    
    userAnswers.push({
        question: currentQuestion,
        userAnswer: answerIndex,
        isCorrect: answerIndex === currentQuestion.correctAnswer
    });
    
    if (answerIndex === currentQuestion.correctAnswer) {
        score++;
    }
    
    currentQuestionIndex++;
    loadQuestion();
}function showResults() {
    const totalQuestions = shuffledQuestions.length;
    const percentage = Math.round((score / totalQuestions) * 100);
    
    finalScore.textContent = `${score}/${totalQuestions}`;
    
    if (percentage === 100) {
        feedback.textContent = "Perfect score! You're a quiz master! 🎉 Your knowledge is truly impressive!";
    } else if (percentage >= 80) {
        feedback.textContent = "Excellent job! You really know your stuff! 👏 Keep up the great work!";
    } else if (percentage >= 60) {
        feedback.textContent = "Good effort! You're on the right track! 👍 A bit more practice and you'll ace it!";
    } else if (percentage >= 40) {
        feedback.textContent = "Not bad! You've got a good foundation! 💪 Keep studying to improve your score!";
    } else {
        feedback.textContent = "Keep studying and try again! 📚 Every expert was once a beginner!";
    }
    
    correctCount.textContent = score;
    incorrectCount.textContent = totalQuestions - score;
    
    showSection(resultsScreen);
}function resetQuiz() {
    showSection(startScreen);
    updateQuestionCount();
}// Event Listeners
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
retryBtn.addEventListener('click', resetQuiz);
categorySelect.addEventListener('change', updateQuestionCount);
difficultySelect.addEventListener('change', updateQuestionCount);// Initialize
updateQuestionCount();
