const questions = [
  // Perguntas fáceis (resultados até 10)
  {
    "question": "Papai tinha 2 livros e comprou mais 3. Quantos livros ele tem agora?",
    "answers": [
      { "text": "5", "correct": true },
      { "text": "4", "correct": false },
      { "text": "6", "correct": false },
      { "text": "7", "correct": false }
    ],
    "calculation": "2 + 3 = 5.",
    "level": "easy"
  },
  {
    "question": "A professora tinha 1 lápis e ganhou mais 4 dos alunos. Quantos lápis ela tem?",
    "answers": [
      { "text": "5", "correct": true },
      { "text": "6", "correct": false },
      { "text": "4", "correct": false },
      { "text": "7", "correct": false }
    ],
    "calculation": "1 + 4 = 5.",
    "level": "easy"
  },
  {
    "question": "O cachorro tinha 3 ossos e ganhou mais 2. Quantos ossos ele tem?",
    "answers": [
      { "text": "5", "correct": true },
      { "text": "4", "correct": false },
      { "text": "6", "correct": false },
      { "text": "7", "correct": false }
    ],
    "calculation": "3 + 2 = 5.",
    "level": "easy"
  },
  {
    "question": "A irmã tinha 4 balas e ganhou mais 5 do irmão. Quantas balas ela tem?",
    "answers": [
      { "text": "9", "correct": true },
      { "text": "8", "correct": false },
      { "text": "10", "correct": false },
      { "text": "7", "correct": false }
    ],
    "calculation": "4 + 5 = 9.",
    "level": "easy"
  },
  {
    "question": "O vizinho tinha 6 moedas e achou mais 3 na rua. Quantas moedas ele tem?",
    "answers": [
      { "text": "9", "correct": true },
      { "text": "8", "correct": false },
      { "text": "10", "correct": false },
      { "text": "7", "correct": false }
    ],
    "calculation": "6 + 3 = 9.",
    "level": "easy"
  },
  {
    "question": "A tia tinha 2 bananas e ganhou mais 7. Quantas bananas ela tem?",
    "answers": [
      { "text": "9", "correct": true },
      { "text": "8", "correct": false },
      { "text": "10", "correct": false },
      { "text": "7", "correct": false }
    ],
    "calculation": "2 + 7 = 9.",
    "level": "easy"
  },
  {
    "question": "O gato tinha 5 brinquedos e ganhou mais 4. Quantos brinquedos ele tem?",
    "answers": [
      { "text": "9", "correct": true },
      { "text": "8", "correct": false },
      { "text": "10", "correct": false },
      { "text": "7", "correct": false }
    ],
    "calculation": "5 + 4 = 9.",
    "level": "easy"
  },
  {
    "question": "O padeiro tinha 7 pães e assou mais 2. Quantos pães ele tem agora?",
    "answers": [
      { "text": "9", "correct": true },
      { "text": "8", "correct": false },
      { "text": "10", "correct": false },
      { "text": "7", "correct": false }
    ],
    "calculation": "7 + 2 = 9.",
    "level": "easy"
  },
  {
    "question": "O motorista tinha 8 bilhetes e recebeu mais 2. Quantos bilhetes ele tem?",
    "answers": [
      { "text": "10", "correct": true },
      { "text": "9", "correct": false },
      { "text": "8", "correct": false },
      { "text": "7", "correct": false }
    ],
    "calculation": "8 + 2 = 10.",
    "level": "easy"
  },
  {
    "question": "A criança tinha 1 bola e ganhou mais 9. Quantas bolas ela tem?",
    "answers": [
      { "text": "10", "correct": true },
      { "text": "9", "correct": false },
      { "text": "8", "correct": false },
      { "text": "7", "correct": false }
    ],
    "calculation": "1 + 9 = 10.",
    "level": "easy"
  },

  // Perguntas difíceis (resultados de 11 até 50)
  {
    "question": "Papai comprou 20 balas e ganhou mais 15 do filho. Quantas balas ele tem?",
    "answers": [
      { "text": "35", "correct": true },
      { "text": "30", "correct": false },
      { "text": "25", "correct": false },
      { "text": "40", "correct": false }
    ],
    "calculation": "20 + 15 = 35.",
    "level": "hard"
  },
  {
    "question": "A professora tinha 25 lápis e ganhou mais 12 dos alunos. Quantos lápis ela tem?",
    "answers": [
      { "text": "37", "correct": true },
      { "text": "35", "correct": false },
      { "text": "38", "correct": false },
      { "text": "36", "correct": false }
    ],
    "calculation": "25 + 12 = 37.",
    "level": "hard"
  },
  {
    "question": "O vizinho tinha 30 reais e ganhou mais 18. Com quanto ficou?",
    "answers": [
      { "text": "48", "correct": true },
      { "text": "45", "correct": false },
      { "text": "50", "correct": false },
      { "text": "40", "correct": false }
    ],
    "calculation": "30 + 18 = 48.",
    "level": "hard"
  },
  {
    "question": "A irmã tinha 22 figurinhas e ganhou mais 17. Quantas figurinhas ela tem?",
    "answers": [
      { "text": "39", "correct": true },
      { "text": "40", "correct": false },
      { "text": "38", "correct": false },
      { "text": "37", "correct": false }
    ],
    "calculation": "22 + 17 = 39.",
    "level": "hard"
  },
  {
    "question": "O cachorro tinha 28 ossos e ganhou mais 14. Quantos ossos ele tem?",
    "answers": [
      { "text": "42", "correct": true },
      { "text": "40", "correct": false },
      { "text": "43", "correct": false },
      { "text": "41", "correct": false }
    ],
    "calculation": "28 + 14 = 42.",
    "level": "hard"
  },
  {
    "question": "O gato tinha 35 brinquedos e ganhou mais 10. Quantos brinquedos ele tem?",
    "answers": [
      { "text": "45", "correct": true },
      { "text": "40", "correct": false },
      { "text": "44", "correct": false },
      { "text": "43", "correct": false }
    ],
    "calculation": "35 + 10 = 45.",
    "level": "hard"
  },
  {
    "question": "O padeiro tinha 40 pães e assou mais 9. Quantos pães ele tem agora?",
    "answers": [
      { "text": "49", "correct": true },
      { "text": "48", "correct": false },
      { "text": "50", "correct": false },
      { "text": "47", "correct": false }
    ],
    "calculation": "40 + 9 = 49.",
    "level": "hard"
  },
  {
    "question": "A tia tinha 32 reais e ganhou mais 16. Com quanto ficou?",
    "answers": [
      { "text": "48", "correct": true },
      { "text": "45", "correct": false },
      { "text": "50", "correct": false },
      { "text": "47", "correct": false }
    ],
    "calculation": "32 + 16 = 48.",
    "level": "hard"
  },
  {
    "question": "O irmão tinha 27 figurinhas e ganhou mais 13. Quantas figurinhas ele tem?",
    "answers": [
      { "text": "40", "correct": true },
      { "text": "39", "correct": false },
      { "text": "41", "correct": false },
      { "text": "38", "correct": false }
    ],
    "calculation": "27 + 13 = 40.",
    "level": "hard"
  },
  {
    "question": "A colega tinha 25 balas e ganhou mais 20 da amiga. Quantas balas ela tem?",
    "answers": [
      { "text": "45", "correct": true },
      { "text": "40", "correct": false },
      { "text": "44", "correct": false },
      { "text": "46", "correct": false }
    ],
    "calculation": "25 + 20 = 45.",
    "level": "hard"
  }
];

const questionElement = document.getElementById('question');
const answerButtons = document.getElementById('answers');
const nextButton = document.getElementById('next-btn');
const restartButton = document.getElementById('restart-btn'); // novo botão
const feedbackElement = document.getElementById('feedback');
const acertoSom = document.getElementById('acerto-som');
const erroSom = document.getElementById('erro-som');

// Referências corrigidas para os elementos do placar
const correctCountElement = document.getElementById('correct-count');
const wrongCountElement = document.getElementById('wrong-count');
const counterTextElement = document.getElementById('counter-text');

const explanationBox = document.getElementById('explanation-box');
const calculationText = document.getElementById('calculation');

const difficultySelector = document.getElementById('difficulty');
const startButton = document.getElementById('start-btn');
const quizBox = document.getElementById('quiz-box');
let availableQuestions = []; // O array de questões filtradas que será usado no quiz.

let currentQuestionIndex = 0;
let correctAnswers = 0;
let wrongAnswers = 0;

// Função para embaralhar um array
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function startQuiz() {
    shuffleArray(availableQuestions); 
    currentQuestionIndex = 0;
    correctAnswers = 0;
    wrongAnswers = 0;
    updateScoreAndCounter(); 
    nextButton.classList.add('hide'); 
    showQuestion();
}

function showQuestion() {
    resetState();
    const currentQuestion = availableQuestions[currentQuestionIndex];
    questionElement.innerText = currentQuestion.question;
    updateScoreAndCounter();

    const shuffledAnswers = currentQuestion.answers.sort(() => Math.random() - 0.5);

    shuffledAnswers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn');
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        answerButtons.appendChild(button);
    });
}

function resetState() {
    nextButton.classList.add('hide');
    feedbackElement.innerText = '';
    explanationBox.classList.add('hide'); 
    calculationText.innerText = ''; 
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const currentQuestion = availableQuestions[currentQuestionIndex];
    const selectedButton = e.target;
    const correct = selectedButton.dataset.correct === "true";

    if (correct) {
        selectedButton.classList.add('correct');
        feedbackElement.innerText = 'Correto! 🎉';
        correctAnswers++;
        acertoSom.play();
    } else {
        selectedButton.classList.add('wrong');
        feedbackElement.innerText = 'Ops! Tente novamente. 🤔';
        wrongAnswers++;
        erroSom.play();
    }

    calculationText.innerText = currentQuestion.calculation;
    explanationBox.classList.remove('hide');

    updateScoreAndCounter();

    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add('correct');
        }
        button.disabled = true;
    });

    nextButton.classList.remove('hide');
}

function updateScoreAndCounter() {
    correctCountElement.innerText = `Acertos: ${correctAnswers}`;
    wrongCountElement.innerText = `Erros: ${wrongAnswers}`;
    counterTextElement.innerText = `Pergunta ${currentQuestionIndex + 1} de ${availableQuestions.length}`;
}

nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < availableQuestions.length) {
        showQuestion();
    } else {
        questionElement.innerHTML = `Quiz finalizado! Você acertou <span style="color:#28a745;">${correctAnswers}</span> de ${availableQuestions.length} perguntas. Parabéns!`;
        resetState();
        nextButton.classList.add('hide');
        restartButton.classList.remove('hide-initial'); // mostra botão reiniciar
    }
});

function filterQuestions() {
    const selectedLevel = difficultySelector.value;
    if (selectedLevel === 'all') {
        availableQuestions = [...questions]; 
    } else {
        availableQuestions = questions.filter(q => q.level === selectedLevel);
    }
}

startButton.addEventListener('click', () => {
    filterQuestions();
    document.getElementById('difficulty-selector').classList.add('hide-initial');
    quizBox.classList.remove('hide-initial');
    nextButton.classList.remove('hide-initial');
    restartButton.classList.add('hide-initial'); // esconde reiniciar ao começar
    startQuiz();
});

// 🔹 Lógica do botão Reiniciar
restartButton.addEventListener('click', () => {
    correctAnswers = 0;
    wrongAnswers = 0;
    currentQuestionIndex = 0;

    correctCountElement.innerText = "Acertos: 0";
    wrongCountElement.innerText = "Erros: 0";
    counterTextElement.innerText = "";

    quizBox.classList.add('hide-initial');
    restartButton.classList.add('hide-initial');
    document.getElementById('difficulty-selector').classList.remove('hide-initial');
    feedbackElement.innerText = "";
    calculationText.innerText = "";
});
