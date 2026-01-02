let score = 0;
const words = [
    {word: '🏠 casa', nature: false},
    {word: '🌊 rio', nature: true},
    {word: '🌸 flor', nature: true},
    {word: '🚗 carro', nature: false},
    {word: '🪨 pedra', nature: true},
    {word: '🐱 gato', nature: false},
    {word: '💨 vento', nature: true},
    {word: '📚 livro', nature: false},
    {word: '🌳 árvore', nature: true},
    {word: '🌧️ chuva', nature: true}
];

const memoryItems = ['🌟', '🎈', '🐱', '🍎', '⚽', '🎨'];
let selectedWords = [];

function startGame() {
    document.getElementById('intro').classList.add('hidden');
    document.getElementById('phase1').classList.remove('hidden');
}

function checkAnswer(phase, answer) {
    const correct = (phase === 1 && answer === 'sol') || 
                  (phase === 4 && answer === 'direita');

    if (correct) {
        score += 20;
        alert('🎉 Correto! +20 pontos!');
        setTimeout(() => nextPhase(phase), 1500);
    } else {
        alert('❌ Ops! Tente novamente!');
    }
}

function nextPhase(current) {
    document.getElementById('phase' + current).classList.add('hidden');
    if (current === 1) {
        document.getElementById('score2').textContent = score;
        document.getElementById('phase2').classList.remove('hidden');
        loadWords();
    } else if (current === 4) {
        document.getElementById('score5').textContent = score;
        document.getElementById('phase5').classList.remove('hidden');
    }
}

function loadWords() {
    const container = document.getElementById('wordList');
    container.innerHTML = '';
    words.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'word-item';
        div.textContent = item.word;
        div.onclick = () => toggleWord(index, div);
        container.appendChild(div);
    });
}

function toggleWord(index, element) {
    if (selectedWords.includes(index)) {
        selectedWords = selectedWords.filter(i => i !== index);
        element.classList.remove('selected');
    } else {
        if (selectedWords.length < 5) {
            selectedWords.push(index);
            element.classList.add('selected');
        } else {
            alert('⚠️ Você já selecionou 5 palavras!');
        }
    }
}

function checkWords() {
    if (selectedWords.length < 5) {
        alert('⚠️ Selecione 5 palavras!');
        return;
    }

    let correct = 0;
    selectedWords.forEach(index => {
        if (words[index].nature) correct++;
    });

    if (correct >= 4) {
        score += 20;
        alert('🎉 Muito bem! +20 pontos!');
        document.getElementById('phase2').classList.add('hidden');
        document.getElementById('score3').textContent = score;
        document.getElementById('phase3').classList.remove('hidden');
        startMemoryGame();
    } else {
        alert('❌ Você precisa acertar pelo menos 4 palavras da natureza!');
        selectedWords = [];
        document.querySelectorAll('.word-item').forEach(el => el.classList.remove('selected'));
    }
}

function startMemoryGame() {
    const grid = document.getElementById('memoryGrid');
    grid.innerHTML = '';
    memoryItems.forEach(item => {
        const div = document.createElement('div');
        div.className = 'memory-item';
        div.textContent = item;
        grid.appendChild(div);
    });

    setTimeout(() => {
        grid.classList.add('hidden');
        document.getElementById('memoryInput').classList.remove('hidden');
        document.getElementById('memoryInstructions').textContent = 'Agora é sua vez!';
    }, 10000);
}

function checkMemory() {
    const answer = document.getElementById('memoryAnswer').value.toLowerCase();
    let correct = 0;

    memoryItems.forEach(item => {
        if (answer.includes(item)) correct++;
    });

    if (correct >= 4) {
        score += 20;
        alert('🎉 Incrível memória! +20 pontos!');
        document.getElementById('phase3').classList.add('hidden');
        document.getElementById('score4').textContent = score;
        document.getElementById('phase4').classList.remove('hidden');
    } else {
        alert('❌ Tente lembrar de mais símbolos! Você lembrou de ' + correct + ' símbolos.');
    }
}

function finishGame() {
    const story = document.getElementById('storyText').value;
    if (story.length < 50) {
        alert('❌ Sua história precisa ser um pouco maior! Use sua criatividade! ✨');
        return;
    }

    score += 20;
    document.getElementById('phase5').classList.add('hidden');
    document.getElementById('finalScore').textContent = score;
    document.getElementById('certificate').classList.remove('hidden');
}
