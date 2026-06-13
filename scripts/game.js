const countries = [
    {
        name: 'Spain',
        flag: '🇪🇸',
        hint: 'This Mediterranean country is famous for its passion, architecture, and paella. Barcelona and Madrid are major cities.',
        outline: '🗺️ Country in southwestern Europe with Mediterranean coastline'
    },
    {
        name: 'Greece',
        flag: '🇬🇷',
        hint: 'Known for ancient history, beautiful islands, and blue-white architecture. Athens is the capital.',
        outline: '🗺️ Mountainous country with thousands of islands in the Mediterranean and Aegean'
    },
    {
        name: 'Italy',
        flag: '🇮🇹',
        hint: 'Home to the Roman Empire, Renaissance art, and world-famous cuisine. Venice has canals instead of streets.',
        outline: '🗺️ Boot-shaped country in southern Europe with the Mediterranean'
    },
    {
        name: 'Germany',
        flag: '🇩🇪',
        hint: 'Known for efficient engineering, beer culture, and fairytale castles. Berlin is the capital.',
        outline: '🗺️ Central European country with castles in Bavaria and industrial cities'
    },
    {
        name: 'The Bahamas',
        flag: '🇧🇸',
        hint: 'Tropical island paradise in the Caribbean with turquoise waters and white-sand beaches.',
        outline: '🗺️ Chain of tropical islands southeast of Florida with crystal-clear waters'
    },
    {
        name: 'Hawaii',
        flag: '🇺🇸',
        hint: 'Volcanic islands in the Pacific Ocean known for surfing, tropical landscape, and the Aloha spirit.',
        outline: '🗺️ Chain of volcanic islands in the middle of the Pacific Ocean'
    }
];

let currentQuestion = 0;
let score = 0;
let answeredQuestions = 0;
let gameActive = true;
let answered = false;

const resetBtn = document.getElementById('reset-btn');
const scoreDisplay = document.getElementById('score');
const totalDisplay = document.getElementById('total-questions');
const countryImage = document.getElementById('country-image');
const hintDisplay = document.getElementById('hint');
const answerOptions = document.getElementById('answer-options');
const feedback = document.getElementById('game-feedback');

resetBtn.addEventListener('click', resetGame);

function startGame() {
    shuffleArray(countries);
    loadQuestion();
}

function loadQuestion() {
    if (answeredQuestions >= countries.length) {
        endGame();
        return;
    }

    answered = false;
    const currentCountry = countries[currentQuestion];
    
    // Display country outline/hint
    countryImage.innerHTML = `<div class="country-outline">${currentCountry.outline}</div>`;
    hintDisplay.textContent = currentCountry.hint;
    feedback.textContent = '';
    feedback.style.color = '';

    // Generate shuffled options
    const correctAnswer = currentCountry.name;
    const options = [correctAnswer];
    
    // Add three other random countries
    while (options.length < 4) {
        const randomCountry = countries[Math.floor(Math.random() * countries.length)].name;
        if (!options.includes(randomCountry)) {
            options.push(randomCountry);
        }
    }
    
    shuffleArray(options);

    // Display options
    answerOptions.innerHTML = '';
    options.forEach(option => {
        const btn = document.createElement('button');
        btn.className = 'option-button';
        btn.textContent = option;
        btn.addEventListener('click', () => checkAnswer(option, correctAnswer, btn));
        answerOptions.appendChild(btn);
    });
}

function checkAnswer(selected, correct, button) {
    if (answered) return;
    answered = true;

    const allButtons = document.querySelectorAll('.option-button');
    allButtons.forEach(btn => btn.disabled = true);

    if (selected === correct) {
        score++;
        feedback.textContent = `✅ Correct! It's ${correct}! ${countries[currentQuestion].flag}`;
        feedback.style.color = '#2ecc71';
        button.style.backgroundColor = '#2ecc71';
        button.style.color = 'white';
    } else {
        feedback.textContent = `❌ Incorrect! The answer is ${correct}. ${countries[currentQuestion].flag}`;
        feedback.style.color = '#e74c3c';
        button.style.backgroundColor = '#e74c3c';
        button.style.color = 'white';
        
        // Highlight correct answer
        allButtons.forEach(btn => {
            if (btn.textContent === correct) {
                btn.style.backgroundColor = '#2ecc71';
                btn.style.color = 'white';
            }
        });
    }

    scoreDisplay.textContent = score;
    answeredQuestions++;

    setTimeout(() => {
        currentQuestion++;
        loadQuestion();
    }, 2000);
}

function endGame() {
    answerOptions.innerHTML = '';
    countryImage.innerHTML = '';
    hintDisplay.textContent = '';
    feedback.textContent = `🎉 Game Over! You scored ${score} out of ${countries.length}!`;
    feedback.style.color = '#e91e63';
    feedback.style.fontSize = '18px';
    feedback.style.fontWeight = 'bold';
    gameActive = false;
}

function resetGame() {
    currentQuestion = 0;
    score = 0;
    answeredQuestions = 0;
    gameActive = true;
    answered = false;
    scoreDisplay.textContent = '0';
    feedback.textContent = '';
    startGame();
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

// Start the game
startGame();
