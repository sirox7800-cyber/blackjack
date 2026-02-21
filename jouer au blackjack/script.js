// Stratégie de base du Blackjack
const basicStrategy = {
    hard: {
        5: { 2: 'H', 3: 'H', 4: 'H', 5: 'H', 6: 'H', 7: 'H', 8: 'H', 9: 'H', 10: 'H', 11: 'H' },
        6: { 2: 'H', 3: 'H', 4: 'H', 5: 'H', 6: 'H', 7: 'H', 8: 'H', 9: 'H', 10: 'H', 11: 'H' },
        7: { 2: 'H', 3: 'H', 4: 'H', 5: 'H', 6: 'H', 7: 'H', 8: 'H', 9: 'H', 10: 'H', 11: 'H' },
        8: { 2: 'H', 3: 'H', 4: 'H', 5: 'H', 6: 'H', 7: 'H', 8: 'H', 9: 'H', 10: 'H', 11: 'H' },
        9: { 2: 'H', 3: 'D', 4: 'D', 5: 'D', 6: 'D', 7: 'H', 8: 'H', 9: 'H', 10: 'H', 11: 'H' },
        10: { 2: 'D', 3: 'D', 4: 'D', 5: 'D', 6: 'D', 7: 'D', 8: 'D', 9: 'D', 10: 'H', 11: 'H' },
        11: { 2: 'D', 3: 'D', 4: 'D', 5: 'D', 6: 'D', 7: 'D', 8: 'D', 9: 'D', 10: 'D', 11: 'D' },
        12: { 2: 'H', 3: 'H', 4: 'S', 5: 'S', 6: 'S', 7: 'H', 8: 'H', 9: 'H', 10: 'H', 11: 'H' },
        13: { 2: 'S', 3: 'S', 4: 'S', 5: 'S', 6: 'S', 7: 'H', 8: 'H', 9: 'H', 10: 'H', 11: 'H' },
        14: { 2: 'S', 3: 'S', 4: 'S', 5: 'S', 6: 'S', 7: 'H', 8: 'H', 9: 'H', 10: 'H', 11: 'H' },
        15: { 2: 'S', 3: 'S', 4: 'S', 5: 'S', 6: 'S', 7: 'H', 8: 'H', 9: 'H', 10: 'H', 11: 'H' },
        16: { 2: 'S', 3: 'S', 4: 'S', 5: 'S', 6: 'S', 7: 'H', 8: 'H', 9: 'H', 10: 'H', 11: 'H' },
        17: { 2: 'S', 3: 'S', 4: 'S', 5: 'S', 6: 'S', 7: 'S', 8: 'S', 9: 'S', 10: 'S', 11: 'S' },
        18: { 2: 'S', 3: 'S', 4: 'S', 5: 'S', 6: 'S', 7: 'S', 8: 'S', 9: 'S', 10: 'S', 11: 'S' },
        19: { 2: 'S', 3: 'S', 4: 'S', 5: 'S', 6: 'S', 7: 'S', 8: 'S', 9: 'S', 10: 'S', 11: 'S' },
        20: { 2: 'S', 3: 'S', 4: 'S', 5: 'S', 6: 'S', 7: 'S', 8: 'S', 9: 'S', 10: 'S', 11: 'S' },
        21: { 2: 'S', 3: 'S', 4: 'S', 5: 'S', 6: 'S', 7: 'S', 8: 'S', 9: 'S', 10: 'S', 11: 'S' }
    },
    soft: {
        13: { 2: 'H', 3: 'H', 4: 'H', 5: 'D', 6: 'D', 7: 'H', 8: 'H', 9: 'H', 10: 'H', 11: 'H' },
        14: { 2: 'H', 3: 'H', 4: 'H', 5: 'D', 6: 'D', 7: 'H', 8: 'H', 9: 'H', 10: 'H', 11: 'H' },
        15: { 2: 'H', 3: 'H', 4: 'D', 5: 'D', 6: 'D', 7: 'H', 8: 'H', 9: 'H', 10: 'H', 11: 'H' },
        16: { 2: 'H', 3: 'H', 4: 'D', 5: 'D', 6: 'D', 7: 'H', 8: 'H', 9: 'H', 10: 'H', 11: 'H' },
        17: { 2: 'H', 3: 'D', 4: 'D', 5: 'D', 6: 'D', 7: 'H', 8: 'H', 9: 'H', 10: 'H', 11: 'H' },
        18: { 2: 'S', 3: 'D', 4: 'D', 5: 'D', 6: 'D', 7: 'S', 8: 'S', 9: 'H', 10: 'H', 11: 'H' },
        19: { 2: 'S', 3: 'S', 4: 'S', 5: 'S', 6: 'S', 7: 'S', 8: 'S', 9: 'S', 10: 'S', 11: 'S' },
        20: { 2: 'S', 3: 'S', 4: 'S', 5: 'S', 6: 'S', 7: 'S', 8: 'S', 9: 'S', 10: 'S', 11: 'S' },
        21: { 2: 'S', 3: 'S', 4: 'S', 5: 'S', 6: 'S', 7: 'S', 8: 'S', 9: 'S', 10: 'S', 11: 'S' }
    },
    pair: {
        2: { 2: 'P', 3: 'P', 4: 'P', 5: 'P', 6: 'P', 7: 'P', 8: 'H', 9: 'H', 10: 'H', 11: 'H' },
        3: { 2: 'P', 3: 'P', 4: 'P', 5: 'P', 6: 'P', 7: 'P', 8: 'H', 9: 'H', 10: 'H', 11: 'H' },
        4: { 2: 'H', 3: 'H', 4: 'H', 5: 'P', 6: 'P', 7: 'H', 8: 'H', 9: 'H', 10: 'H', 11: 'H' },
        5: { 2: 'D', 3: 'D', 4: 'D', 5: 'D', 6: 'D', 7: 'D', 8: 'D', 9: 'D', 10: 'H', 11: 'H' },
        6: { 2: 'P', 3: 'P', 4: 'P', 5: 'P', 6: 'P', 7: 'H', 8: 'H', 9: 'H', 10: 'H', 11: 'H' },
        7: { 2: 'P', 3: 'P', 4: 'P', 5: 'P', 6: 'P', 7: 'P', 8: 'H', 9: 'H', 10: 'H', 11: 'H' },
        8: { 2: 'P', 3: 'P', 4: 'P', 5: 'P', 6: 'P', 7: 'P', 8: 'P', 9: 'P', 10: 'P', 11: 'P' },
        9: { 2: 'P', 3: 'P', 4: 'P', 5: 'P', 6: 'P', 7: 'S', 8: 'P', 9: 'P', 10: 'S', 11: 'S' },
        10: { 2: 'S', 3: 'S', 4: 'S', 5: 'S', 6: 'S', 7: 'S', 8: 'S', 9: 'S', 10: 'S', 11: 'S' },
        11: { 2: 'P', 3: 'P', 4: 'P', 5: 'P', 6: 'P', 7: 'P', 8: 'P', 9: 'P', 10: 'P', 11: 'P' }
    }
};

const actionNames = {
    'H': 'TIRER',
    'S': 'RESTER',
    'D': 'DOUBLER',
    'P': 'SÉPARER'
};

const actionClasses = {
    'H': 'hit',
    'S': 'stand',
    'D': 'double',
    'P': 'split'
};

let selectedDealerCard = null;
let runningCount = 0;
let cardsSeen = { low: 0, neutral: 0, high: 0 };
let currentMethod = 'auto';

// Systèmes de comptage de cartes
const countingSystems = {
    hilo: {
        name: 'Hi-Lo',
        level: 1,
        efficiency: 0.97,
        values: { '2': 1, '3': 1, '4': 1, '5': 1, '6': 1, '7': 0, '8': 0, '9': 0, '10': -1, 'J': -1, 'Q': -1, 'K': -1, 'A': -1 },
        advantagePerTC: 0.5
    },
    hiopt1: {
        name: 'Hi-Opt I',
        level: 1,
        efficiency: 0.98,
        values: { '2': 0, '3': 1, '4': 1, '5': 1, '6': 1, '7': 0, '8': 0, '9': 0, '10': -1, 'J': -1, 'Q': -1, 'K': -1, 'A': 0 },
        advantagePerTC: 0.52
    },
    hiopt2: {
        name: 'Hi-Opt II',
        level: 2,
        efficiency: 0.99,
        values: { '2': 1, '3': 1, '4': 2, '5': 2, '6': 1, '7': 1, '8': 0, '9': 0, '10': -2, 'J': -2, 'Q': -2, 'K': -2, 'A': 0 },
        advantagePerTC: 0.55
    },
    omega2: {
        name: 'Omega II',
        level: 2,
        efficiency: 0.992,
        values: { '2': 1, '3': 1, '4': 2, '5': 2, '6': 2, '7': 1, '8': 0, '9': -1, '10': -2, 'J': -2, 'Q': -2, 'K': -2, 'A': 0 },
        advantagePerTC: 0.56
    },
    zen: {
        name: 'Zen Count',
        level: 2,
        efficiency: 0.991,
        values: { '2': 1, '3': 1, '4': 2, '5': 2, '6': 2, '7': 1, '8': 0, '9': 0, '10': -2, 'J': -2, 'Q': -2, 'K': -2, 'A': -1 },
        advantagePerTC: 0.55
    }
};

let systemCounts = {
    hilo: 0,
    hiopt1: 0,
    hiopt2: 0,
    omega2: 0,
    zen: 0
};

document.addEventListener('DOMContentLoaded', () => {
    updatePlayerValueOptions();
    setupEventListeners();
    updateCountDisplay();
    renderCardTracker();
});

function setupEventListeners() {
    document.querySelectorAll('input[name="handType"]').forEach(radio => {
        radio.addEventListener('change', updatePlayerValueOptions);
    });

    document.querySelectorAll('.card-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.card-btn').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            selectedDealerCard = parseInt(btn.dataset.value);
        });
    });

    document.querySelectorAll('.track-card').forEach(btn => {
        btn.addEventListener('click', () => {
            const countValue = parseInt(btn.dataset.count);
            const cardType = btn.dataset.card;
            
            runningCount += countValue;
            
            if (cardType === '2-6') cardsSeen.low++;
            else if (cardType === '7-9') cardsSeen.neutral++;
            else if (cardType === '10-A') cardsSeen.high++;
            
            updateCountDisplay();
        });
    });

    document.getElementById('resetCount').addEventListener('click', () => {
        runningCount = 0;
        cardsSeen = { low: 0, neutral: 0, high: 0 };
        updateCountDisplay();
    });

    document.getElementById('decksRemaining').addEventListener('change', updateCountDisplay);
    document.getElementById('calculateBtn').addEventListener('click', calculateBestAction);
}

function updateCountDisplay() {
    const decksRemaining = parseFloat(document.getElementById('decksRemaining').value);
    const trueCount = decksRemaining > 0 ? (runningCount / decksRemaining) : 0;
    const advantage = (trueCount * 0.5).toFixed(1);
    
    document.getElementById('runningCount').textContent = runningCount > 0 ? '+' + runningCount : runningCount;
    document.getElementById('trueCount').textContent = trueCount.toFixed(1);
    document.getElementById('advantage').textContent = advantage + '%';
    
    const advantageEl = document.getElementById('advantage');
    if (advantage > 0) {
        advantageEl.className = 'count-value advantage-positive';
    } else if (advantage < 0) {
        advantageEl.className = 'count-value advantage-negative';
    } else {
        advantageEl.className = 'count-value';
    }
    
    document.getElementById('count-low').textContent = cardsSeen.low;
    document.getElementById('count-neutral').textContent = cardsSeen.neutral;
    document.getElementById('count-high').textContent = cardsSeen.high;
}

function updatePlayerValueOptions() {
    const handType = document.querySelector('input[name="handType"]:checked').value;
    const select = document.getElementById('playerValue');
    select.innerHTML = '';

    let options = [];
    if (handType === 'hard') {
        options = [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];
    } else if (handType === 'soft') {
        options = [13, 14, 15, 16, 17, 18, 19, 20, 21];
    } else if (handType === 'pair') {
        options = [
            { value: 2, label: 'Paire de 2' },
            { value: 3, label: 'Paire de 3' },
            { value: 4, label: 'Paire de 4' },
            { value: 5, label: 'Paire de 5' },
            { value: 6, label: 'Paire de 6' },
            { value: 7, label: 'Paire de 7' },
            { value: 8, label: 'Paire de 8' },
            { value: 9, label: 'Paire de 9' },
            { value: 10, label: 'Paire de 10/Figures' },
            { value: 11, label: 'Paire d\'As' }
        ];
    }

    options.forEach(opt => {
        const option = document.createElement('option');
        if (typeof opt === 'object') {
            option.value = opt.value;
            option.textContent = opt.label;
        } else {
            option.value = opt;
            option.textContent = handType === 'soft' ? `Soft ${opt} (As + ${opt - 11})` : opt;
        }
        select.appendChild(option);
    });
}

function calculateBestAction() {
    const handType = document.querySelector('input[name="handType"]:checked').value;
    const playerValue = parseInt(document.getElementById('playerValue').value);

    if (!selectedDealerCard) {
        alert('Veuillez sélectionner la carte visible du croupier');
        return;
    }

    const action = basicStrategy[handType][playerValue][selectedDealerCard];
    displayResult(action, handType, playerValue, selectedDealerCard);
}

function calculateWinProbability(action, handType, playerValue, dealerCard) {
    const probabilities = {
        hard: {
            5: { H: 42, S: 12, D: 38 },
            6: { H: 43, S: 14, D: 40 },
            7: { H: 44, S: 16, D: 41 },
            8: { H: 45, S: 18, D: 42 },
            9: { H: 46, S: 20, D: 52 },
            10: { H: 48, S: 22, D: 58 },
            11: { H: 50, S: 24, D: 62 },
            12: { H: 38, S: 42, D: 35 },
            13: { H: 39, S: 45, D: 36 },
            14: { H: 40, S: 46, D: 37 },
            15: { H: 41, S: 47, D: 38 },
            16: { H: 42, S: 48, D: 39 },
            17: { H: 35, S: 52, D: 32 },
            18: { H: 32, S: 56, D: 30 },
            19: { H: 28, S: 64, D: 26 },
            20: { H: 22, S: 72, D: 20 },
            21: { H: 0, S: 80, D: 0 }
        },
        soft: {
            13: { H: 48, S: 32, D: 44 },
            14: { H: 49, S: 34, D: 46 },
            15: { H: 50, S: 36, D: 48 },
            16: { H: 51, S: 38, D: 50 },
            17: { H: 52, S: 40, D: 54 },
            18: { H: 48, S: 58, D: 52 },
            19: { H: 42, S: 66, D: 46 },
            20: { H: 35, S: 72, D: 38 },
            21: { H: 0, S: 80, D: 0 }
        },
        pair: {
            2: { H: 40, S: 38, D: 36, P: 52 },
            3: { H: 41, S: 39, D: 37, P: 53 },
            4: { H: 42, S: 40, D: 38, P: 46 },
            5: { H: 44, S: 42, D: 58, P: 40 },
            6: { H: 43, S: 41, D: 39, P: 54 },
            7: { H: 44, S: 42, D: 40, P: 56 },
            8: { H: 38, S: 36, D: 34, P: 62 },
            9: { H: 46, S: 54, D: 44, P: 58 },
            10: { H: 42, S: 72, D: 40, P: 38 },
            11: { H: 40, S: 38, D: 36, P: 68 }
        }
    };

    let baseProb = probabilities[handType][playerValue][action] || 50;
    
    // Ajustement selon le True Count
    const decksRemaining = parseFloat(document.getElementById('decksRemaining').value);
    const trueCount = decksRemaining > 0 ? (runningCount / decksRemaining) : 0;
    
    if (trueCount > 0) {
        if (action === 'S' && playerValue >= 12) baseProb += trueCount * 2;
        if (action === 'D') baseProb += trueCount * 1.5;
        if (action === 'H' && playerValue <= 11) baseProb += trueCount;
    } else if (trueCount < 0) {
        if (action === 'H') baseProb += Math.abs(trueCount) * 1.5;
        if (action === 'S' && playerValue <= 16) baseProb -= Math.abs(trueCount) * 2;
    }
    
    // Ajustement selon la carte du croupier
    if (dealerCard >= 2 && dealerCard <= 6) {
        if (action === 'S') baseProb += 8;
        if (action === 'D') baseProb += 6;
    } else if (dealerCard >= 7) {
        if (action === 'H') baseProb += 4;
        if (action === 'S') baseProb -= 6;
    }

    // Ajustement selon la position
    const position = parseInt(document.getElementById('position').value);
    const playersAtTable = parseInt(document.getElementById('playersAtTable').value);
    
    if (position === 4 && playersAtTable >= 3) {
        baseProb += 2; // Avantage de voir plus de cartes
    }

    // Ajustement selon les règles
    const dealerHitsSoft17 = document.getElementById('dealerHitsSoft17').checked;
    if (dealerHitsSoft17 && action === 'S') {
        baseProb -= 2;
    }

    if (playerValue >= 17 && action === 'H') baseProb -= 10;
    if (playerValue <= 11 && action === 'S') baseProb -= 15;

    return Math.max(15, Math.min(85, Math.round(baseProb)));
}

function displayResult(action, handType, playerValue, dealerCard) {
    const resultDiv = document.getElementById('result');
    const actionText = document.getElementById('actionText');
    const explanationText = document.getElementById('explanationText');

    actionText.textContent = actionNames[action];
    actionText.className = 'action-text ' + actionClasses[action];
    
    const winProb = calculateWinProbability(action, handType, playerValue, dealerCard);
    
    let alternativeProbs = {};
    const possibleActions = handType === 'pair' ? ['H', 'S', 'D', 'P'] : ['H', 'S', 'D'];
    possibleActions.forEach(act => {
        if (act !== action) {
            alternativeProbs[act] = calculateWinProbability(act, handType, playerValue, dealerCard);
        }
    });

    let percentageHTML = `
        <div class="percentage-display">
            <div class="percentage-item">
                <div class="percentage-label">Action Recommandée</div>
                <div class="percentage-value ${winProb >= 55 ? 'success' : winProb >= 45 ? 'warning' : 'danger'}">${winProb}%</div>
            </div>
    `;

    Object.keys(alternativeProbs).forEach(act => {
        const prob = alternativeProbs[act];
        percentageHTML += `
            <div class="percentage-item">
                <div class="percentage-label">${actionNames[act]}</div>
                <div class="percentage-value" style="color: rgba(255,255,255,0.5)">${prob}%</div>
            </div>
        `;
    });

    percentageHTML += '</div>';
    
    actionText.insertAdjacentHTML('afterend', percentageHTML);
    
    const decksRemaining = parseFloat(document.getElementById('decksRemaining').value);
    const trueCount = decksRemaining > 0 ? (runningCount / decksRemaining) : 0;
    const position = parseInt(document.getElementById('position').value);
    
    let detailedExplanation = '';
    
    if (action === 'H') {
        detailedExplanation = `Avec une main de ${playerValue} face à un ${dealerCard} du croupier, tirer une carte vous donne ${winProb}% de chances de gagner.`;
    } else if (action === 'S') {
        detailedExplanation = `Votre ${playerValue} est suffisamment fort face à un ${dealerCard} du croupier. Rester vous donne ${winProb}% de chances de victoire.`;
    } else if (action === 'D') {
        detailedExplanation = `Situation favorable ! Doubler votre mise avec ${playerValue} contre ${dealerCard} vous offre ${winProb}% de chances de gagner.`;
    } else if (action === 'P') {
        detailedExplanation = `Séparer cette paire vous donne ${winProb}% de chances de succès contre le ${dealerCard} du croupier.`;
    }
    
    if (trueCount >= 2) {
        detailedExplanation += ` Le True Count de +${trueCount.toFixed(1)} indique un sabot favorable - vous avez l'avantage!`;
    } else if (trueCount <= -2) {
        detailedExplanation += ` Le True Count de ${trueCount.toFixed(1)} indique un sabot défavorable - jouez prudemment.`;
    }
    
    if (position === 4) {
        detailedExplanation += ` Vous êtes à l'ancre (dernière position), ce qui vous donne un léger avantage d'information.`;
    }

    explanationText.textContent = detailedExplanation;
    
    // Recommandation de mise
    const advantage = (trueCount * 0.5).toFixed(1);
    if (trueCount >= 2) {
        const bettingHTML = `
            <div class="betting-recommendation">
                <h3>💰 Recommandation de Mise</h3>
                <p>Augmentez votre mise de ${Math.floor(trueCount)}x votre mise de base (Avantage: ${advantage}%)</p>
            </div>
        `;
        explanationText.insertAdjacentHTML('afterend', bettingHTML);
    }
    
    resultDiv.classList.remove('hidden');
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}


// Nouvelles fonctions pour les systèmes de comptage multiples
function renderCardTracker() {
    const tracker = document.getElementById('cardTracker');
    const cards = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
    
    tracker.innerHTML = '<div class="cards-tracker-grid">' + cards.map(card => `
        <button class="track-card-btn" data-card="${card}">
            ${card}
            <span class="card-count-badge" id="count-${card}">0</span>
        </button>
    `).join('') + '</div>';
    
    document.querySelectorAll('.track-card-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.dataset.card;
            trackCard(card);
        });
    });
}

function trackCard(card) {
    // Mettre à jour tous les systèmes
    Object.keys(countingSystems).forEach(system => {
        const value = countingSystems[system].values[card];
        systemCounts[system] += value;
    });
    
    // Mettre à jour le compteur de cartes vues
    const badge = document.getElementById(`count-${card}`);
    const currentCount = parseInt(badge.textContent);
    badge.textContent = currentCount + 1;
    
    updateCountDisplay();
    // Calcul en arrière-plan mais pas d'affichage
}

function getBestSystem() {
    const decksRemaining = parseFloat(document.getElementById('decksRemaining').value);
    let bestSystem = 'hilo';
    let bestAdvantage = -999;
    
    Object.keys(countingSystems).forEach(systemKey => {
        const system = countingSystems[systemKey];
        const trueCount = decksRemaining > 0 ? (systemCounts[systemKey] / decksRemaining) : 0;
        const advantage = trueCount * system.advantagePerTC;
        
        if (advantage > bestAdvantage) {
            bestAdvantage = advantage;
            bestSystem = systemKey;
        }
    });
    
    return { system: bestSystem, advantage: bestAdvantage };
}

function updateCountDisplay() {
    const decksRemaining = parseFloat(document.getElementById('decksRemaining').value);
    const method = currentMethod === 'auto' ? getBestSystem().system : currentMethod;
    
    const rc = systemCounts[method];
    const trueCount = decksRemaining > 0 ? (rc / decksRemaining) : 0;
    const advantage = (trueCount * countingSystems[method].advantagePerTC).toFixed(1);
    
    document.getElementById('runningCount').textContent = rc > 0 ? '+' + rc : rc;
    document.getElementById('trueCount').textContent = trueCount.toFixed(1);
    document.getElementById('advantage').textContent = advantage + '%';
    
    const advantageEl = document.getElementById('advantage');
    if (advantage > 0) {
        advantageEl.className = 'count-value advantage-positive';
    } else if (advantage < 0) {
        advantageEl.className = 'count-value advantage-negative';
    } else {
        advantageEl.className = 'count-value';
    }
    
    // Mettre à jour l'indicateur du meilleur système
    if (currentMethod === 'auto') {
        const best = getBestSystem();
        document.getElementById('bestSystemName').textContent = countingSystems[best.system].name;
    } else {
        document.getElementById('bestSystemName').textContent = countingSystems[method].name;
    }
}
