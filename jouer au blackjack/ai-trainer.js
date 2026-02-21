// Système d'IA pour Blackjack avec apprentissage automatique
class BlackjackAI {
    constructor() {
        this.trainingData = [];
        this.patterns = new Map();
        this.weights = {
            playerTotal: 0.3,
            dealerCard: 0.25,
            position: 0.1,
            timeOfDay: 0.05,
            cardSequence: 0.15,
            bustRate: 0.15
        };
        this.currentUser = null;
        this.loadData();
    }

    setCurrentUser(username) {
        this.currentUser = username;
        this.loadData();
    }

    // Enregistrer une partie
    recordGame(gameData) {
        const record = {
            id: Date.now(),
            timestamp: new Date().toISOString(),
            playerCards: gameData.playerCards,
            playerTotal: this.calculateTotal(gameData.playerCards),
            dealerUpCard: gameData.dealerUpCard,
            dealerCards: gameData.dealerCards,
            dealerTotal: this.calculateTotal(gameData.dealerCards),
            action: gameData.action,
            outcome: gameData.outcome,
            position: gameData.position,
            timeOfDay: gameData.timeOfDay,
            dealerBusted: gameData.dealerBusted,
            playerBusted: gameData.playerBusted,
            user: this.currentUser,
            shared: false
        };

        this.trainingData.push(record);
        this.saveData();
        this.updatePatterns(record);
        return record;
    }

    // Calculer le total d'une main
    calculateTotal(cards) {
        let total = 0;
        let aces = 0;

        cards.forEach(card => {
            const value = this.getCardValue(card);
            if (value === 11) aces++;
            total += value;
        });

        while (total > 21 && aces > 0) {
            total -= 10;
            aces--;
        }

        return total;
    }

    getCardValue(card) {
        if (card === 'A') return 11;
        if (['J', 'Q', 'K'].includes(card)) return 10;
        return parseInt(card);
    }

    // Analyser les patterns
    updatePatterns(record) {
        const key = `${record.playerTotal}-${record.dealerUpCard}-${record.action}`;
        
        if (!this.patterns.has(key)) {
            this.patterns.set(key, {
                total: 0,
                wins: 0,
                losses: 0,
                pushes: 0,
                blackjacks: 0
            });
        }

        const pattern = this.patterns.get(key);
        pattern.total++;
        
        if (record.outcome === 'win') pattern.wins++;
        else if (record.outcome === 'loss') pattern.losses++;
        else if (record.outcome === 'push') pattern.pushes++;
        else if (record.outcome === 'blackjack') pattern.blackjacks++;
    }

    // Prédire la meilleure action
    predict(playerCards, dealerCard) {
        if (this.trainingData.length < 10) {
            return {
                action: 'stand',
                confidence: 0,
                reasoning: 'Pas assez de données d\'entraînement. Collectez au moins 10 parties.',
                probabilities: { win: 33, loss: 33, push: 34 }
            };
        }

        const playerTotal = this.calculateTotal(playerCards);
        const actions = ['hit', 'stand', 'double', 'split'];
        const scores = {};

        actions.forEach(action => {
            scores[action] = this.calculateActionScore(playerTotal, dealerCard, action);
        });

        const bestAction = Object.keys(scores).reduce((a, b) => 
            scores[a] > scores[b] ? a : b
        );

        const probabilities = this.calculateProbabilities(playerTotal, dealerCard, bestAction);
        const confidence = this.calculateConfidence();

        return {
            action: bestAction,
            confidence: confidence,
            reasoning: this.generateReasoning(playerTotal, dealerCard, bestAction, scores),
            probabilities: probabilities,
            allScores: scores
        };
    }

    calculateActionScore(playerTotal, dealerCard, action) {
        let score = 0;
        const key = `${playerTotal}-${dealerCard}-${action}`;
        const pattern = this.patterns.get(key);

        if (pattern) {
            const winRate = (pattern.wins + pattern.blackjacks) / pattern.total;
            score += winRate * 100;
        }

        // Analyse des parties similaires
        const similarGames = this.trainingData.filter(game => 
            Math.abs(game.playerTotal - playerTotal) <= 2 &&
            game.dealerUpCard === dealerCard &&
            game.action === action
        );

        if (similarGames.length > 0) {
            const wins = similarGames.filter(g => 
                g.outcome === 'win' || g.outcome === 'blackjack'
            ).length;
            score += (wins / similarGames.length) * 50;
        }

        // Bonus/Malus basés sur les règles connues
        if (action === 'hit' && playerTotal >= 17) score -= 30;
        if (action === 'stand' && playerTotal <= 11) score -= 40;
        if (action === 'double' && playerTotal === 11) score += 20;
        if (action === 'double' && playerTotal === 10) score += 15;

        // Analyse du croupier
        const dealerValue = this.getCardValue(dealerCard);
        if (dealerValue >= 7 && action === 'hit' && playerTotal <= 16) score += 10;
        if (dealerValue <= 6 && action === 'stand' && playerTotal >= 12) score += 15;

        // Analyse des bust rates
        const dealerBustRate = this.getDealerBustRate(dealerCard);
        if (dealerBustRate > 0.4 && action === 'stand') score += 10;

        return Math.max(0, score);
    }

    getDealerBustRate(dealerCard) {
        const games = this.trainingData.filter(g => g.dealerUpCard === dealerCard);
        if (games.length === 0) return 0;
        
        const busts = games.filter(g => g.dealerBusted).length;
        return busts / games.length;
    }

    calculateProbabilities(playerTotal, dealerCard, action) {
        const similarGames = this.trainingData.filter(game =>
            Math.abs(game.playerTotal - playerTotal) <= 2 &&
            game.dealerUpCard === dealerCard &&
            game.action === action
        );

        if (similarGames.length === 0) {
            return { win: 33, loss: 33, push: 34 };
        }

        const wins = similarGames.filter(g => 
            g.outcome === 'win' || g.outcome === 'blackjack'
        ).length;
        const losses = similarGames.filter(g => g.outcome === 'loss').length;
        const pushes = similarGames.filter(g => g.outcome === 'push').length;

        const total = similarGames.length;
        return {
            win: Math.round((wins / total) * 100),
            loss: Math.round((losses / total) * 100),
            push: Math.round((pushes / total) * 100)
        };
    }

    calculateConfidence() {
        const dataSize = this.trainingData.length;
        if (dataSize < 10) return 0;
        if (dataSize < 50) return Math.min(50, dataSize);
        if (dataSize < 100) return Math.min(75, 50 + (dataSize - 50) / 2);
        return Math.min(95, 75 + (dataSize - 100) / 10);
    }

    generateReasoning(playerTotal, dealerCard, action, scores) {
        let reasoning = [];

        reasoning.push(`Avec un total de ${playerTotal} contre ${dealerCard} du croupier:`);

        const dealerValue = this.getCardValue(dealerCard);
        if (dealerValue <= 6) {
            reasoning.push(`Le croupier montre une carte faible (${dealerCard}), il a ${Math.round(this.getDealerBustRate(dealerCard) * 100)}% de chances de dépasser 21 selon vos données.`);
        } else {
            reasoning.push(`Le croupier montre une carte forte (${dealerCard}), soyez prudent.`);
        }

        const key = `${playerTotal}-${dealerCard}-${action}`;
        const pattern = this.patterns.get(key);
        if (pattern && pattern.total >= 3) {
            const winRate = Math.round(((pattern.wins + pattern.blackjacks) / pattern.total) * 100);
            reasoning.push(`Dans vos ${pattern.total} parties similaires, cette action a gagné ${winRate}% du temps.`);
        }

        if (action === 'hit') {
            reasoning.push(`L'IA recommande de tirer car votre main peut être améliorée.`);
        } else if (action === 'stand') {
            reasoning.push(`L'IA recommande de rester car votre main est suffisamment forte.`);
        } else if (action === 'double') {
            reasoning.push(`L'IA recommande de doubler car c'est une situation très favorable!`);
        }

        return reasoning.join(' ');
    }

    getStatistics() {
        const total = this.trainingData.length;
        if (total === 0) {
            return {
                totalGames: 0,
                winRate: 0,
                confidence: 0,
                accuracy: 'N/A'
            };
        }

        const wins = this.trainingData.filter(g => 
            g.outcome === 'win' || g.outcome === 'blackjack'
        ).length;

        return {
            totalGames: total,
            winRate: Math.round((wins / total) * 100),
            confidence: this.calculateConfidence(),
            accuracy: total >= 20 ? `${Math.round((wins / total) * 100)}%` : 'N/A'
        };
    }

    getTopPatterns() {
        const patterns = [];
        
        this.patterns.forEach((data, key) => {
            if (data.total >= 3) {
                const [playerTotal, dealerCard, action] = key.split('-');
                const winRate = Math.round(((data.wins + data.blackjacks) / data.total) * 100);
                
                patterns.push({
                    description: `${playerTotal} vs ${dealerCard} → ${action.toUpperCase()}`,
                    winRate: winRate,
                    games: data.total
                });
            }
        });

        return patterns.sort((a, b) => b.winRate - a.winRate).slice(0, 5);
    }

    saveData() {
        if (!this.currentUser) return;
        const userKey = `blackjack_ai_data_${this.currentUser}`;
        const patternsKey = `blackjack_ai_patterns_${this.currentUser}`;
        
        localStorage.setItem(userKey, JSON.stringify(this.trainingData));
        localStorage.setItem(patternsKey, JSON.stringify(Array.from(this.patterns.entries())));
        localStorage.setItem('blackjack_ai_last_save', new Date().toISOString());
        
        // Sauvegarde automatique toutes les 10 parties
        if (this.trainingData.length % 10 === 0 && this.trainingData.length > 0) {
            this.autoBackup();
        }
    }

    loadData() {
        if (!this.currentUser) return;
        const userKey = `blackjack_ai_data_${this.currentUser}`;
        const patternsKey = `blackjack_ai_patterns_${this.currentUser}`;
        
        const data = localStorage.getItem(userKey);
        const patterns = localStorage.getItem(patternsKey);
        
        if (data) {
            this.trainingData = JSON.parse(data);
        } else {
            this.trainingData = [];
        }
        
        if (patterns) {
            this.patterns = new Map(JSON.parse(patterns));
        } else {
            this.patterns = new Map();
        }
    }

    getUserGames() {
        return this.trainingData.filter(g => g.user === this.currentUser);
    }

    deleteGame(gameId) {
        const index = this.trainingData.findIndex(g => g.id === gameId && g.user === this.currentUser);
        if (index !== -1) {
            this.trainingData.splice(index, 1);
            this.saveData();
            return true;
        }
        return false;
    }

    shareGamesToCommon() {
        // Récupérer toutes les parties de l'utilisateur actuel (non partagées)
        const userGames = this.trainingData.filter(g => g.user === this.currentUser && !g.shared);
        
        if (userGames.length === 0) {
            return 0;
        }
        
        // Marquer comme partagées
        userGames.forEach(game => {
            game.shared = true;
        });
        
        // Récupérer l'IA commune (format avec games et contributors)
        const commonData = JSON.parse(localStorage.getItem('blackjack_common_ai') || '{"games":[],"contributors":[]}');
        
        // Ajouter le nom d'utilisateur à chaque partie
        const gamesToShare = userGames.map(game => ({
            ...game,
            username: this.currentUser,
            timestamp: game.timestamp || new Date().toISOString()
        }));
        
        // Ajouter les parties
        commonData.games.push(...gamesToShare);
        
        // Ajouter le contributeur s'il n'existe pas
        if (!commonData.contributors.includes(this.currentUser)) {
            commonData.contributors.push(this.currentUser);
        }
        
        // Sauvegarder
        localStorage.setItem('blackjack_common_ai', JSON.stringify(commonData));
        
        // Sauvegarder les données utilisateur avec le flag shared
        this.saveData();
        
        return userGames.length;
    }

    getCommonStats() {
        const commonData = JSON.parse(localStorage.getItem('blackjack_common_ai') || '{"games":[],"contributors":[]}');
        
        return {
            totalGames: commonData.games.length,
            contributors: commonData.contributors.length,
            confidence: Math.min(95, Math.floor(commonData.games.length / 2))
        };
    }

    syncFromCommon() {
        const commonData = JSON.parse(localStorage.getItem('blackjack_common_ai') || '{"games":[],"contributors":[]}');
        let newGames = 0;
        
        commonData.games.forEach(game => {
            // Vérifier si la partie n'existe pas déjà (par timestamp et username)
            const exists = this.trainingData.some(g => 
                g.timestamp === game.timestamp && g.user === game.username
            );
            if (!exists) {
                // Ajouter la partie avec le bon format
                const gameToAdd = {
                    ...game,
                    user: game.username,
                    shared: true
                };
                this.trainingData.push(gameToAdd);
                this.updatePatterns(gameToAdd);
                newGames++;
            }
        });
        
        if (newGames > 0) {
            this.saveData();
        }
        
        return newGames;
    }

    // Fonctions de modération
    getAllGames() {
        const commonData = JSON.parse(localStorage.getItem('blackjack_ai_common') || '[]');
        return commonData;
    }

    deleteAnyGame(gameId) {
        // Supprimer de l'IA commune
        let commonData = JSON.parse(localStorage.getItem('blackjack_ai_common') || '[]');
        const initialLength = commonData.length;
        commonData = commonData.filter(g => g.id !== gameId);
        
        if (commonData.length < initialLength) {
            localStorage.setItem('blackjack_ai_common', JSON.stringify(commonData));
            return true;
        }
        return false;
    }

    getAllUsers() {
        const commonData = JSON.parse(localStorage.getItem('blackjack_ai_common') || '[]');
        const users = {};
        
        commonData.forEach(game => {
            if (!users[game.user]) {
                users[game.user] = {
                    username: game.user,
                    games: 0,
                    wins: 0,
                    losses: 0
                };
            }
            users[game.user].games++;
            if (game.outcome === 'win' || game.outcome === 'blackjack') {
                users[game.user].wins++;
            } else if (game.outcome === 'loss') {
                users[game.user].losses++;
            }
        });
        
        return Object.values(users);
    }

    exportData() {
        return {
            trainingData: this.trainingData,
            patterns: Array.from(this.patterns.entries()),
            exportDate: new Date().toISOString()
        };
    }

    importData(data) {
        if (data.trainingData) {
            this.trainingData = data.trainingData;
        }
        if (data.patterns) {
            this.patterns = new Map(data.patterns);
        }
        this.saveData();
    }

    clearData() {
        if (!this.currentUser) return;
        const userKey = `blackjack_ai_data_${this.currentUser}`;
        const patternsKey = `blackjack_ai_patterns_${this.currentUser}`;
        
        this.trainingData = [];
        this.patterns.clear();
        localStorage.removeItem(userKey);
        localStorage.removeItem(patternsKey);
    }

    autoBackup() {
        const data = this.exportData();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `blackjack-ai-backup-${this.currentUser}-${Date.now()}.json`;
        
        console.log('Sauvegarde automatique créée');
        this.showNotification('💾 Sauvegarde automatique créée!');
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'auto-backup-notification';
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }
}

// Système d'authentification
class AuthSystem {
    constructor() {
        this.users = JSON.parse(localStorage.getItem('blackjack_users') || '{}');
        this.currentUser = localStorage.getItem('blackjack_current_user');
        
        // Créer le compte modérateur si il n'existe pas
        this.initModeratorAccount();
    }

    initModeratorAccount() {
        const modUsername = 'Sirox';
        const modPassword = 'Neptune55.66';
        
        if (!this.users[modUsername]) {
            const hashedPassword = btoa(modPassword + modUsername);
            this.users[modUsername] = {
                password: hashedPassword,
                createdAt: new Date().toISOString(),
                gamesPlayed: 0,
                role: 'moderator'
            };
            localStorage.setItem('blackjack_users', JSON.stringify(this.users));
            console.log('Compte modérateur Sirox créé');
        } else {
            // S'assurer que le rôle modérateur est bien défini
            if (this.users[modUsername].role !== 'moderator') {
                this.users[modUsername].role = 'moderator';
                localStorage.setItem('blackjack_users', JSON.stringify(this.users));
                console.log('Rôle modérateur ajouté à Sirox');
            }
        }
    }

    register(username, password) {
        if (this.users[username]) {
            return { success: false, message: 'Ce nom d\'utilisateur existe déjà' };
        }

        if (username.length < 3) {
            return { success: false, message: 'Le nom doit contenir au moins 3 caractères' };
        }

        if (password.length < 4) {
            return { success: false, message: 'Le mot de passe doit contenir au moins 4 caractères' };
        }

        // Hash simple du mot de passe (pour la démo)
        const hashedPassword = btoa(password + username);
        
        this.users[username] = {
            password: hashedPassword,
            createdAt: new Date().toISOString(),
            gamesPlayed: 0,
            role: 'user'
        };

        localStorage.setItem('blackjack_users', JSON.stringify(this.users));
        return { success: true, message: 'Compte créé avec succès!' };
    }

    login(username, password) {
        if (!this.users[username]) {
            return { success: false, message: 'Utilisateur inconnu' };
        }

        const hashedPassword = btoa(password + username);
        
        if (this.users[username].password !== hashedPassword) {
            return { success: false, message: 'Mot de passe incorrect' };
        }

        this.currentUser = username;
        localStorage.setItem('blackjack_current_user', username);
        return { success: true, message: 'Connexion réussie!' };
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('blackjack_current_user');
    }

    isLoggedIn() {
        return this.currentUser !== null;
    }

    getCurrentUser() {
        return this.currentUser;
    }

    isModerator() {
        if (!this.currentUser) {
            console.log('isModerator: pas d\'utilisateur connecté');
            return false;
        }
        const isMod = this.users[this.currentUser]?.role === 'moderator';
        console.log('isModerator:', this.currentUser, 'role:', this.users[this.currentUser]?.role, 'isMod:', isMod);
        return isMod;
    }
}

// Interface utilisateur
const ai = new BlackjackAI();
const auth = new AuthSystem();
const cards = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

let additionalPlayerCards = [];
let additionalDealerCards = [];

// Fonctions d'authentification (définies AVANT DOMContentLoaded)
function handleLogin() {
    console.log('handleLogin appelé');
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    
    console.log('Tentative de connexion:', username);
    
    if (!username || !password) {
        alert('Veuillez remplir tous les champs');
        return;
    }
    
    const result = auth.login(username, password);
    console.log('Résultat login:', result);
    
    if (result.success) {
        showMainApp();
    } else {
        alert(result.message);
    }
}

function handleRegister() {
    console.log('handleRegister appelé');
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    
    console.log('Tentative d\'inscription:', username);
    
    if (!username || !password) {
        alert('Veuillez remplir tous les champs');
        return;
    }
    
    const result = auth.register(username, password);
    console.log('Résultat register:', result);
    alert(result.message);
    
    if (result.success) {
        // Auto-login après inscription
        auth.login(username, password);
        showMainApp();
    }
}

function handleLogout() {
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter?')) {
        auth.logout();
        location.reload();
    }
}

function showLoginScreen() {
    console.log('showLoginScreen appelé');
    document.getElementById('loginScreen').style.display = 'flex';
    document.getElementById('mainApp').style.display = 'none';
    
    // Attendre que le DOM soit prêt
    setTimeout(() => {
        const loginBtn = document.getElementById('loginBtn');
        const registerBtn = document.getElementById('registerBtn');
        const passwordInput = document.getElementById('password');
        
        console.log('Boutons trouvés:', loginBtn, registerBtn);
        
        if (loginBtn && registerBtn) {
            loginBtn.onclick = handleLogin;
            registerBtn.onclick = handleRegister;
            
            if (passwordInput) {
                passwordInput.onkeypress = (e) => {
                    if (e.key === 'Enter') handleLogin();
                };
            }
        } else {
            console.error('Boutons non trouvés!');
        }
    }, 100);
}

function showMainApp() {
    console.log('showMainApp appelé');
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('mainApp').style.display = 'block';
    
    const username = auth.getCurrentUser();
    console.log('Utilisateur actuel:', username);
    ai.setCurrentUser(username);
    
    document.getElementById('currentUser').textContent = username;
    
    // Ajouter badge modérateur si c'est Sirox
    console.log('Vérification modérateur...');
    if (auth.isModerator()) {
        console.log('Utilisateur est modérateur! Ajout du badge et du panel');
        const userNameElement = document.querySelector('.user-name');
        console.log('userNameElement trouvé:', userNameElement);
        if (userNameElement && !userNameElement.querySelector('.moderator-badge')) {
            const badge = document.createElement('span');
            badge.className = 'moderator-badge';
            badge.textContent = '🛡️ Modérateur';
            userNameElement.appendChild(badge);
            console.log('Badge modérateur ajouté');
        }
        showModeratorPanel();
    } else {
        console.log('Utilisateur n\'est pas modérateur');
    }
    
    updateUserStats();
    
    initializeCardSelects();
    setupEventListeners();
    updateStatistics();
    updateHistory();
    updateCommonStats();
    checkLastSave();
}

function updateUserStats() {
    const userGames = ai.getUserGames();
    const wins = userGames.filter(g => g.outcome === 'win' || g.outcome === 'blackjack').length;
    const winRate = userGames.length > 0 ? Math.round((wins / userGames.length) * 100) : 0;
    
    document.getElementById('userStats').textContent = `${userGames.length} parties | ${winRate}% victoires`;
}

function updateCommonStats() {
    const stats = ai.getCommonStats();
    document.getElementById('commonTotalGames').textContent = stats.totalGames;
    document.getElementById('commonContributors').textContent = stats.contributors;
    document.getElementById('commonConfidence').textContent = stats.confidence + '%';
}

// Fonctions du panneau modérateur
function showModeratorPanel() {
    console.log('showModeratorPanel appelé');
    const panel = document.getElementById('moderatorPanel');
    console.log('Panel trouvé:', panel);
    if (panel) {
        panel.style.display = 'block';
        console.log('Panel affiché');
        updateModeratorStats();
        updateModeratorUsers();
        updateModeratorGames();
        
        // Event listeners pour le panneau modérateur
        const modFilter = document.getElementById('modFilter');
        const modSearch = document.getElementById('modSearch');
        console.log('Filtres trouvés:', modFilter, modSearch);
        
        if (modFilter) {
            modFilter.addEventListener('change', updateModeratorGames);
        }
        if (modSearch) {
            modSearch.addEventListener('input', updateModeratorGames);
        }
    } else {
        console.error('Panel modérateur non trouvé dans le DOM!');
    }
}

function updateModeratorStats() {
    const statsDiv = document.getElementById('modStats');
    if (!statsDiv) return;
    
    const commonData = JSON.parse(localStorage.getItem('blackjack_common_ai') || '{"games":[],"contributors":[]}');
    const users = JSON.parse(localStorage.getItem('blackjack_users') || '{}');
    
    const totalGames = commonData.games.length;
    const totalUsers = Object.keys(users).length;
    const wins = commonData.games.filter(g => g.outcome === 'win' || g.outcome === 'blackjack').length;
    const losses = commonData.games.filter(g => g.outcome === 'loss' || g.outcome === 'bust').length;
    const winRate = totalGames > 0 ? Math.round((wins / totalGames) * 100) : 0;
    
    statsDiv.innerHTML = `
        <div class="mod-stat-card">
            <div class="mod-stat-label">Total Parties</div>
            <div class="mod-stat-value">${totalGames}</div>
        </div>
        <div class="mod-stat-card">
            <div class="mod-stat-label">Utilisateurs</div>
            <div class="mod-stat-value">${totalUsers}</div>
        </div>
        <div class="mod-stat-card">
            <div class="mod-stat-label">Victoires</div>
            <div class="mod-stat-value">${wins}</div>
        </div>
        <div class="mod-stat-card">
            <div class="mod-stat-label">Défaites</div>
            <div class="mod-stat-value">${losses}</div>
        </div>
        <div class="mod-stat-card">
            <div class="mod-stat-label">Taux Victoire</div>
            <div class="mod-stat-value">${winRate}%</div>
        </div>
    `;
}

function updateModeratorUsers() {
    const usersDiv = document.getElementById('modUsersList');
    if (!usersDiv) return;
    
    const users = JSON.parse(localStorage.getItem('blackjack_users') || '{}');
    const commonData = JSON.parse(localStorage.getItem('blackjack_common_ai') || '{"games":[],"contributors":[]}');
    
    let html = '';
    Object.keys(users).forEach(username => {
        const user = users[username];
        const userGames = commonData.games.filter(g => g.username === username);
        const wins = userGames.filter(g => g.outcome === 'win' || g.outcome === 'blackjack').length;
        const winRate = userGames.length > 0 ? Math.round((wins / userGames.length) * 100) : 0;
        
        html += `
            <div class="mod-user-card">
                <div class="mod-user-name">
                    ${username}
                    ${user.role === 'moderator' ? '<span class="moderator-badge">🛡️ Mod</span>' : ''}
                </div>
                <div class="mod-user-stat">
                    <strong>${userGames.length}</strong> parties
                </div>
                <div class="mod-user-stat">
                    <strong>${winRate}%</strong> victoires
                </div>
                <div class="mod-user-stat">
                    Créé le ${new Date(user.createdAt).toLocaleDateString()}
                </div>
            </div>
        `;
    });
    
    usersDiv.innerHTML = html || '<p style="color: rgba(255,255,255,0.5); text-align: center;">Aucun utilisateur</p>';
}

function updateModeratorGames() {
    const gamesDiv = document.getElementById('modGamesList');
    if (!gamesDiv) return;
    
    const commonData = JSON.parse(localStorage.getItem('blackjack_common_ai') || '{"games":[],"contributors":[]}');
    const filter = document.getElementById('modFilter')?.value || 'all';
    const search = document.getElementById('modSearch')?.value.toLowerCase() || '';
    
    let games = [...commonData.games];
    
    // Filtrer par résultat
    if (filter !== 'all') {
        games = games.filter(g => {
            if (filter === 'win') return g.outcome === 'win' || g.outcome === 'blackjack';
            if (filter === 'loss') return g.outcome === 'loss' || g.outcome === 'bust';
            return true;
        });
    }
    
    // Filtrer par recherche utilisateur
    if (search) {
        games = games.filter(g => g.username?.toLowerCase().includes(search));
    }
    
    // Trier par date (plus récent en premier)
    games.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    let html = '';
    games.forEach((game, index) => {
        const outcomeEmoji = {
            'win': '✅',
            'loss': '❌',
            'push': '🤝',
            'blackjack': '🎰',
            'bust': '💥'
        };
        
        const outcomeText = {
            'win': 'Victoire',
            'loss': 'Défaite',
            'push': 'Égalité',
            'blackjack': 'Blackjack',
            'bust': 'Bust'
        };
        
        html += `
            <div class="history-item">
                <div class="history-header">
                    <span class="history-date">${new Date(game.timestamp).toLocaleString()}</span>
                    <span class="history-outcome ${game.outcome}">
                        ${outcomeEmoji[game.outcome]} ${outcomeText[game.outcome]}
                    </span>
                    <span style="color: rgba(255,255,255,0.6);">Par: ${game.username || 'Anonyme'}</span>
                </div>
                <div class="history-details">
                    <div class="history-cards">
                        <div>
                            <strong>Joueur:</strong> ${game.playerCards.join(', ')} 
                            <span class="card-total ${game.playerTotal > 21 ? 'busted' : ''}">(${game.playerTotal})</span>
                        </div>
                        <div>
                            <strong>Croupier:</strong> ${game.dealerCards.join(', ')} 
                            <span class="card-total ${game.dealerTotal > 21 ? 'busted' : ''}">(${game.dealerTotal})</span>
                        </div>
                    </div>
                    <div><strong>Action:</strong> ${game.action}</div>
                    <div><strong>Position:</strong> ${game.position} | <strong>Heure:</strong> ${game.timeOfDay}</div>
                    <button class="mod-delete-btn" onclick="deleteModeratorGame(${index})">
                        🗑️ Supprimer
                    </button>
                </div>
            </div>
        `;
    });
    
    gamesDiv.innerHTML = html || '<p style="color: rgba(255,255,255,0.5); text-align: center;">Aucune partie trouvée</p>';
}

function deleteModeratorGame(index) {
    if (!auth.isModerator()) {
        alert('Accès refusé: Vous devez être modérateur');
        return;
    }
    
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette partie de l\'IA commune?')) {
        return;
    }
    
    const commonData = JSON.parse(localStorage.getItem('blackjack_common_ai') || '{"games":[],"contributors":[]}');
    const filter = document.getElementById('modFilter')?.value || 'all';
    const search = document.getElementById('modSearch')?.value.toLowerCase() || '';
    
    // Recréer la même liste filtrée pour trouver le bon index
    let games = [...commonData.games];
    if (filter !== 'all') {
        games = games.filter(g => {
            if (filter === 'win') return g.outcome === 'win' || g.outcome === 'blackjack';
            if (filter === 'loss') return g.outcome === 'loss' || g.outcome === 'bust';
            return true;
        });
    }
    if (search) {
        games = games.filter(g => g.username?.toLowerCase().includes(search));
    }
    games.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    // Trouver l'index réel dans commonData.games
    const gameToDelete = games[index];
    const realIndex = commonData.games.findIndex(g => 
        g.timestamp === gameToDelete.timestamp && 
        g.username === gameToDelete.username
    );
    
    if (realIndex !== -1) {
        commonData.games.splice(realIndex, 1);
        localStorage.setItem('blackjack_common_ai', JSON.stringify(commonData));
        
        // Mettre à jour l'affichage
        updateModeratorStats();
        updateModeratorGames();
        updateCommonStats();
        
        ai.showNotification('🗑️ Partie supprimée par le modérateur');
    }
}

// Rendre la fonction accessible globalement
window.deleteModeratorGame = deleteModeratorGame;

document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM chargé');
    // Vérifier si l'utilisateur est déjà connecté
    if (auth.isLoggedIn()) {
        console.log('Utilisateur déjà connecté:', auth.getCurrentUser());
        showMainApp();
    } else {
        console.log('Aucun utilisateur connecté');
        showLoginScreen();
    }
});

function checkLastSave() {
    const lastSave = localStorage.getItem('blackjack_ai_last_save');
    if (lastSave) {
        const saveDate = new Date(lastSave);
        const now = new Date();
        const daysSince = Math.floor((now - saveDate) / (1000 * 60 * 60 * 24));
        
        if (daysSince > 7) {
            setTimeout(() => {
                if (confirm('Vos données n\'ont pas été sauvegardées depuis ' + daysSince + ' jours. Voulez-vous créer une sauvegarde maintenant?')) {
                    exportData();
                }
            }, 1000);
        }
    }
}

function initializeCardSelects() {
    const selects = document.querySelectorAll('.card-select');
    selects.forEach(select => {
        cards.forEach(card => {
            const option = document.createElement('option');
            option.value = card;
            option.textContent = card;
            select.appendChild(option);
        });
    });

    updateTotals();
}

function setupEventListeners() {
    document.getElementById('playerCard1').addEventListener('change', updateTotals);
    document.getElementById('playerCard2').addEventListener('change', updateTotals);
    document.getElementById('dealerCard1').addEventListener('change', updateTotals);
    document.getElementById('dealerCard2').addEventListener('change', updateTotals);
    
    // Copier automatiquement la carte visible du croupier dans les cartes finales
    document.getElementById('dealerUpCard').addEventListener('change', function() {
        const upCard = this.value;
        if (upCard) {
            const dealerCard1 = document.getElementById('dealerCard1');
            dealerCard1.value = upCard;
            
            // Effet visuel pour montrer la copie
            dealerCard1.style.transition = 'all 0.3s';
            dealerCard1.style.background = 'rgba(81, 207, 102, 0.3)';
            dealerCard1.style.transform = 'scale(1.05)';
            
            setTimeout(() => {
                dealerCard1.style.background = '';
                dealerCard1.style.transform = '';
            }, 500);
            
            updateTotals();
        }
    });
    
    document.getElementById('addPlayerCard').addEventListener('click', addPlayerCard);
    document.getElementById('addDealerCard').addEventListener('click', addDealerCard);
    document.getElementById('clearPlayerCards').addEventListener('click', clearPlayerCards);
    document.getElementById('clearDealerCards').addEventListener('click', clearDealerCards);
    document.getElementById('clearForm').addEventListener('click', clearEntireForm);
    
    document.getElementById('saveResult').addEventListener('click', saveResult);
    document.getElementById('shareToCommon').addEventListener('click', shareToCommon);
    document.getElementById('syncCommon').addEventListener('click', syncFromCommon);
    document.getElementById('exportData').addEventListener('click', exportData);
    document.getElementById('importData').addEventListener('click', () => {
        document.getElementById('fileInput').click();
    });
    document.getElementById('fileInput').addEventListener('change', importData);
    document.getElementById('clearHistory').addEventListener('click', clearHistory);
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    
    document.getElementById('predPlayerCard1').addEventListener('change', updatePredictionTotal);
    document.getElementById('predPlayerCard2').addEventListener('change', updatePredictionTotal);
    document.getElementById('getPrediction').addEventListener('click', getPrediction);
    
    document.getElementById('historyFilter').addEventListener('change', updateHistory);
    
    // Animation pour les selects stylisés
    document.querySelectorAll('.styled-select').forEach(select => {
        select.addEventListener('change', function() {
            this.classList.add('changed');
            setTimeout(() => this.classList.remove('changed'), 300);
        });
    });
}

function shareToCommon() {
    const count = ai.shareGamesToCommon();
    if (count > 0) {
        alert(`✅ ${count} partie(s) partagée(s) avec l'IA commune!`);
        updateStatistics();
        updateHistory();
        updateCommonStats();
        
        // Mettre à jour le panel modérateur si l'utilisateur est modérateur
        if (auth.isModerator()) {
            updateModeratorStats();
            updateModeratorGames();
        }
    } else {
        alert('Aucune nouvelle partie à partager.');
    }
}

function syncFromCommon() {
    const count = ai.syncFromCommon();
    if (count > 0) {
        alert(`✅ ${count} partie(s) synchronisée(s) depuis l'IA commune!`);
        updateStatistics();
        updateHistory();
    } else {
        alert('Vous êtes déjà à jour avec l\'IA commune.');
    }
}

function addPlayerCard() {
    const select = document.createElement('select');
    select.className = 'card-select';
    cards.forEach(card => {
        const option = document.createElement('option');
        option.value = card;
        option.textContent = card;
        select.appendChild(option);
    });
    select.addEventListener('change', updateTotals);
    
    document.getElementById('additionalPlayerCards').appendChild(select);
    additionalPlayerCards.push(select);
}

function addDealerCard() {
    const select = document.createElement('select');
    select.className = 'card-select';
    cards.forEach(card => {
        const option = document.createElement('option');
        option.value = card;
        option.textContent = card;
        select.appendChild(option);
    });
    select.addEventListener('change', updateTotals);
    
    document.getElementById('additionalDealerCards').appendChild(select);
    additionalDealerCards.push(select);
}

function clearPlayerCards() {
    // Supprimer toutes les cartes additionnelles
    additionalPlayerCards.forEach(select => select.remove());
    additionalPlayerCards = [];
    
    // Réinitialiser les deux premières cartes
    document.getElementById('playerCard1').selectedIndex = 0;
    document.getElementById('playerCard2').selectedIndex = 0;
    
    updateTotals();
}

function clearDealerCards() {
    // Supprimer toutes les cartes additionnelles
    additionalDealerCards.forEach(select => select.remove());
    additionalDealerCards = [];
    
    // Réinitialiser les deux premières cartes
    document.getElementById('dealerCard1').selectedIndex = 0;
    document.getElementById('dealerCard2').selectedIndex = 0;
    
    updateTotals();
}

function clearEntireForm() {
    // Clear player cards
    clearPlayerCards();
    
    // Clear dealer cards
    clearDealerCards();
    
    // Reset dealer up card
    document.getElementById('dealerUpCard').selectedIndex = 0;
    
    // Reset action
    document.getElementById('actionTaken').selectedIndex = 0;
    
    // Reset outcome
    document.getElementById('outcome').selectedIndex = 0;
    
    // Reset checkboxes
    document.getElementById('dealerBusted').checked = false;
    document.getElementById('playerBusted').checked = false;
    
    // Reset position and time
    document.getElementById('tablePosition').selectedIndex = 0;
    document.getElementById('timeOfDay').selectedIndex = 0;
    
    // Remove auto-checked classes
    document.querySelectorAll('.auto-checked').forEach(el => {
        el.classList.remove('auto-checked');
    });
    
    // Animation de confirmation
    const btn = document.getElementById('clearForm');
    const originalText = btn.textContent;
    btn.textContent = '✅ Formulaire réinitialisé!';
    btn.style.background = 'rgba(81, 207, 102, 0.2)';
    btn.style.borderColor = 'rgba(81, 207, 102, 0.5)';
    btn.style.color = '#51cf66';
    
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        btn.style.borderColor = '';
        btn.style.color = '';
    }, 1500);
}

function updateTotals() {
    const playerCards = [
        document.getElementById('playerCard1').value,
        document.getElementById('playerCard2').value,
        ...additionalPlayerCards.map(s => s.value)
    ];
    
    const dealerCards = [
        document.getElementById('dealerCard1').value,
        document.getElementById('dealerCard2').value,
        ...additionalDealerCards.map(s => s.value)
    ];
    
    const playerTotal = ai.calculateTotal(playerCards);
    const dealerTotal = ai.calculateTotal(dealerCards);
    
    const playerTotalEl = document.getElementById('playerTotal');
    const dealerTotalEl = document.getElementById('dealerTotal');
    
    playerTotalEl.textContent = playerTotal;
    dealerTotalEl.textContent = dealerTotal;
    
    // Cocher automatiquement si dépassement de 21
    const playerBustedCheckbox = document.getElementById('playerBusted');
    const dealerBustedCheckbox = document.getElementById('dealerBusted');
    
    if (playerTotal > 21) {
        playerBustedCheckbox.checked = true;
        playerTotalEl.style.color = '#ff6b6b';
        playerTotalEl.parentElement.classList.add('busted');
        playerBustedCheckbox.parentElement.classList.add('auto-checked');
    } else {
        playerBustedCheckbox.checked = false;
        playerTotalEl.style.color = '#51cf66';
        playerTotalEl.parentElement.classList.remove('busted');
        playerBustedCheckbox.parentElement.classList.remove('auto-checked');
    }
    
    if (dealerTotal > 21) {
        dealerBustedCheckbox.checked = true;
        dealerTotalEl.style.color = '#ff6b6b';
        dealerTotalEl.parentElement.classList.add('busted');
        dealerBustedCheckbox.parentElement.classList.add('auto-checked');
    } else {
        dealerBustedCheckbox.checked = false;
        dealerTotalEl.style.color = '#51cf66';
        dealerTotalEl.parentElement.classList.remove('busted');
        dealerBustedCheckbox.parentElement.classList.remove('auto-checked');
    }
    
    // Auto-sélectionner le résultat si c'est évident
    autoSelectOutcome(playerTotal, dealerTotal);
}

function updatePredictionTotal() {
    const cards = [
        document.getElementById('predPlayerCard1').value,
        document.getElementById('predPlayerCard2').value
    ];
    document.getElementById('predPlayerTotal').textContent = ai.calculateTotal(cards);
}

function autoSelectOutcome(playerTotal, dealerTotal) {
    const outcomeSelect = document.getElementById('outcome');
    
    // Si le joueur a dépassé 21, c'est une défaite
    if (playerTotal > 21) {
        outcomeSelect.value = 'loss';
        return;
    }
    
    // Si le croupier a dépassé 21, c'est une victoire
    if (dealerTotal > 21) {
        outcomeSelect.value = 'win';
        return;
    }
    
    // Si le joueur a 21 avec 2 cartes (blackjack)
    const playerCards = [
        document.getElementById('playerCard1').value,
        document.getElementById('playerCard2').value,
        ...additionalPlayerCards.map(s => s.value)
    ];
    
    if (playerTotal === 21 && playerCards.length === 2) {
        outcomeSelect.value = 'blackjack';
        return;
    }
    
    // Si les deux totaux sont connus et valides
    if (playerTotal > 0 && dealerTotal > 0 && playerTotal <= 21 && dealerTotal <= 21) {
        if (playerTotal > dealerTotal) {
            outcomeSelect.value = 'win';
        } else if (playerTotal < dealerTotal) {
            outcomeSelect.value = 'loss';
        } else {
            outcomeSelect.value = 'push';
        }
    }
}

function saveResult() {
    const gameData = {
        playerCards: [
            document.getElementById('playerCard1').value,
            document.getElementById('playerCard2').value,
            ...additionalPlayerCards.map(s => s.value)
        ],
        dealerUpCard: document.getElementById('dealerUpCard').value,
        dealerCards: [
            document.getElementById('dealerCard1').value,
            document.getElementById('dealerCard2').value,
            ...additionalDealerCards.map(s => s.value)
        ],
        action: document.getElementById('actionTaken').value,
        outcome: document.getElementById('outcome').value,
        position: document.getElementById('tablePosition').value,
        timeOfDay: document.getElementById('timeOfDay').value,
        dealerBusted: document.getElementById('dealerBusted').checked,
        playerBusted: document.getElementById('playerBusted').checked
    };

    ai.recordGame(gameData);
    updateStatistics();
    updateHistory();
    updateUserStats();
    
    // Indicateur de sauvegarde
    const indicator = document.getElementById('saveIndicator');
    indicator.textContent = '✅ Données sauvegardées';
    indicator.classList.add('saved');
    setTimeout(() => {
        indicator.textContent = '💾 Sauvegarde automatique active';
        indicator.classList.remove('saved');
    }, 3000);
    
    // Animation de confirmation
    const btn = document.getElementById('saveResult');
    btn.textContent = '✅ Enregistré!';
    btn.style.background = 'linear-gradient(135deg, #51cf66 0%, #37b24d 100%)';
    setTimeout(() => {
        btn.textContent = '💾 Enregistrer ce Résultat';
        btn.style.background = '';
    }, 2000);
}

function updateStatistics() {
    const stats = ai.getStatistics();
    
    document.getElementById('totalGames').textContent = stats.totalGames;
    document.getElementById('winRate').textContent = stats.winRate + '%';
    document.getElementById('aiConfidence').textContent = stats.confidence + '%';
    
    const patterns = ai.getTopPatterns();
    const patternsList = document.getElementById('patternsList');
    
    if (patterns.length === 0) {
        patternsList.innerHTML = '<p style="color: rgba(255,255,255,0.5);">Aucun pattern détecté. Enregistrez plus de parties.</p>';
    } else {
        patternsList.innerHTML = patterns.map(p => `
            <div class="pattern-item">
                <strong>${p.description}</strong><br>
                Taux de victoire: ${p.winRate}% (${p.games} parties)
            </div>
        `).join('');
    }
}

function getPrediction() {
    const playerCards = [
        document.getElementById('predPlayerCard1').value,
        document.getElementById('predPlayerCard2').value
    ];
    const dealerCard = document.getElementById('predDealerCard').value;
    
    const prediction = ai.predict(playerCards, dealerCard);
    
    const resultDiv = document.getElementById('predictionResult');
    const actionDiv = document.getElementById('aiAction');
    const reasoningDiv = document.getElementById('aiReasoning');
    
    const actionNames = {
        'hit': 'TIRER',
        'stand': 'RESTER',
        'double': 'DOUBLER',
        'split': 'SÉPARER'
    };
    
    actionDiv.textContent = actionNames[prediction.action];
    actionDiv.className = 'ai-action-text ' + prediction.action;
    
    reasoningDiv.textContent = prediction.reasoning;
    
    document.getElementById('winProb').style.width = prediction.probabilities.win + '%';
    document.getElementById('lossProb').style.width = prediction.probabilities.loss + '%';
    document.getElementById('pushProb').style.width = prediction.probabilities.push + '%';
    
    document.getElementById('winProbText').textContent = prediction.probabilities.win + '%';
    document.getElementById('lossProbText').textContent = prediction.probabilities.loss + '%';
    document.getElementById('pushProbText').textContent = prediction.probabilities.push + '%';
    
    resultDiv.classList.remove('hidden');
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function updateHistory() {
    const filter = document.getElementById('historyFilter').value;
    const historyList = document.getElementById('historyList');
    
    let games = ai.getUserGames();
    
    if (filter === 'win') {
        games = games.filter(g => g.outcome === 'win' || g.outcome === 'blackjack');
    } else if (filter === 'loss') {
        games = games.filter(g => g.outcome === 'loss');
    } else if (filter === 'shared') {
        games = games.filter(g => g.shared);
    } else if (filter === 'notshared') {
        games = games.filter(g => !g.shared);
    }
    
    if (games.length === 0) {
        historyList.innerHTML = '<p style="color: rgba(255,255,255,0.5); text-align: center;">Aucune partie enregistrée</p>';
        return;
    }
    
    historyList.innerHTML = games.slice().reverse().map(game => `
        <div class="history-item ${game.outcome}">
            <div>
                <strong>Vous:</strong> ${game.playerCards.join(', ')} (${game.playerTotal})
                ${game.shared ? '<span class="shared-badge">✓ Partagé</span>' : ''}
            </div>
            <div>
                <strong>Croupier:</strong> ${game.dealerCards.join(', ')} (${game.dealerTotal})
            </div>
            <div>
                <strong>Action:</strong> ${game.action.toUpperCase()}
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <strong>Résultat:</strong> ${game.outcome.toUpperCase()}
                <button class="delete-game-btn" onclick="deleteGame(${game.id})">🗑️</button>
            </div>
        </div>
    `).join('');
}

function deleteGame(gameId) {
    if (confirm('Supprimer cette partie? Cette action est irréversible.')) {
        if (ai.deleteGame(gameId)) {
            updateStatistics();
            updateHistory();
            updateUserStats();
            alert('✅ Partie supprimée');
        } else {
            alert('❌ Erreur lors de la suppression');
        }
    }
}

function exportData() {
    const data = ai.exportData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `blackjack-ai-data-${Date.now()}.json`;
    a.click();
}

function importData(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const data = JSON.parse(e.target.result);
            ai.importData(data);
            updateStatistics();
            updateHistory();
            alert('Données importées avec succès!');
        } catch (error) {
            alert('Erreur lors de l\'importation des données');
        }
    };
    reader.readAsText(file);
}

function clearHistory() {
    if (confirm('Êtes-vous sûr de vouloir effacer tout l\'historique? Cette action est irréversible.')) {
        ai.clearData();
        updateStatistics();
        updateHistory();
    }
}
