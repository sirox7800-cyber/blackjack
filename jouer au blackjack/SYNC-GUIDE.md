# 🔄 Guide de Synchronisation Automatique (Optionnel)

## Option Avancée: Synchronisation en Temps Réel avec Firebase

Si vous voulez que vos 3 comptes se synchronisent automatiquement sans export/import manuel, suivez ce guide.

## 🚀 Configuration Firebase (Gratuit)

### Étape 1: Créer un Projet Firebase

1. Allez sur https://console.firebase.google.com
2. Cliquez "Ajouter un projet"
3. Nom: `blackjack-ai-sync`
4. Désactivez Google Analytics (pas nécessaire)
5. Cliquez "Créer le projet"

### Étape 2: Configurer Firestore Database

1. Dans le menu, cliquez "Firestore Database"
2. Cliquez "Créer une base de données"
3. Mode: **"Commencer en mode test"** (pour commencer)
4. Emplacement: Choisissez le plus proche de vous
5. Cliquez "Activer"

### Étape 3: Obtenir vos Identifiants

1. Cliquez sur l'icône ⚙️ (Paramètres) > "Paramètres du projet"
2. Descendez jusqu'à "Vos applications"
3. Cliquez sur l'icône Web `</>`
4. Nom de l'app: `blackjack-assistant`
5. Copiez la configuration qui apparaît

### Étape 4: Créer le Fichier de Configuration

Créez un fichier `firebase-config.js` avec votre configuration:

```javascript
// firebase-config.js
const firebaseConfig = {
  apiKey: "VOTRE_API_KEY",
  authDomain: "votre-projet.firebaseapp.com",
  projectId: "votre-projet-id",
  storageBucket: "votre-projet.appspot.com",
  messagingSenderId: "123456789",
  appId: "votre-app-id"
};

// Initialisation Firebase
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getFirestore, collection, addDoc, getDocs, query, orderBy, limit } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Fonction pour sauvegarder une partie
export async function saveGameToCloud(gameData) {
  try {
    const docRef = await addDoc(collection(db, "games"), {
      ...gameData,
      timestamp: new Date(),
      playerId: localStorage.getItem('playerId') || 'player1'
    });
    console.log("Partie sauvegardée:", docRef.id);
    return true;
  } catch (e) {
    console.error("Erreur:", e);
    return false;
  }
}

// Fonction pour récupérer toutes les parties
export async function loadGamesFromCloud() {
  try {
    const q = query(collection(db, "games"), orderBy("timestamp", "desc"), limit(500));
    const querySnapshot = await getDocs(q);
    const games = [];
    querySnapshot.forEach((doc) => {
      games.push({ id: doc.id, ...doc.data() });
    });
    return games;
  } catch (e) {
    console.error("Erreur:", e);
    return [];
  }
}
```

### Étape 5: Modifier ai-trainer.html

Ajoutez avant `</head>`:

```html
<script type="module" src="firebase-config.js"></script>
```

### Étape 6: Activer la Synchronisation

Dans `ai-trainer.js`, ajoutez:

```javascript
import { saveGameToCloud, loadGamesFromCloud } from './firebase-config.js';

// Modifier la fonction saveResult pour sauvegarder aussi dans le cloud
async function saveResult() {
    const gameData = {
        // ... données existantes
    };

    ai.recordGame(gameData);
    
    // Sauvegarder dans le cloud
    const cloudSaved = await saveGameToCloud(gameData);
    if (cloudSaved) {
        showNotification('💾 Partie sauvegardée localement et dans le cloud!');
    }
    
    updateStatistics();
    updateHistory();
}

// Ajouter un bouton pour synchroniser
async function syncFromCloud() {
    const cloudGames = await loadGamesFromCloud();
    cloudGames.forEach(game => {
        ai.recordGame(game);
    });
    updateStatistics();
    updateHistory();
    alert(`${cloudGames.length} parties synchronisées depuis le cloud!`);
}
```

### Étape 7: Ajouter un Bouton de Sync

Dans `ai-trainer.html`, ajoutez:

```html
<button id="syncCloud" class="sync-btn">☁️ Synchroniser avec le Cloud</button>
```

Et dans le JavaScript:

```javascript
document.getElementById('syncCloud').addEventListener('click', syncFromCloud);
```

---

## 🎯 Comment ça Marche

### Workflow Automatique:

1. **Joueur 1** enregistre une partie → Sauvegardée localement + cloud
2. **Joueur 2** clique "Synchroniser" → Récupère la partie du Joueur 1
3. **Joueur 3** clique "Synchroniser" → Récupère toutes les parties
4. **Tout le monde** a la même base de données!

### Avantages:

✅ Synchronisation en temps réel
✅ Pas besoin d'export/import manuel
✅ Toutes les parties sont centralisées
✅ Chacun peut contribuer depuis n'importe où
✅ Gratuit jusqu'à 50,000 lectures/jour

---

## 🔐 Sécurité Améliorée

Pour éviter que n'importe qui accède à vos données:

### Option 1: Règles Firestore Simples

Dans Firebase Console > Firestore > Règles:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /games/{gameId} {
      // Seulement les utilisateurs avec le bon code peuvent lire/écrire
      allow read, write: if request.auth != null || 
                            request.resource.data.groupCode == "VOTRE_CODE_SECRET";
    }
  }
}
```

Ajoutez `groupCode: "VOTRE_CODE_SECRET"` dans chaque sauvegarde.

### Option 2: Authentification Simple

Ajoutez un code d'accès dans votre app:

```javascript
const GROUP_CODE = "BLACKJACK2024"; // Partagez ce code entre vous 3

function saveGameToCloud(gameData) {
  const code = prompt("Entrez le code du groupe:");
  if (code !== GROUP_CODE) {
    alert("Code incorrect!");
    return;
  }
  // ... sauvegarder
}
```

---

## 📊 Limites Gratuites Firebase

- **Stockage:** 1 GB (largement suffisant pour des milliers de parties)
- **Lectures:** 50,000 par jour
- **Écritures:** 20,000 par jour
- **Bande passante:** 10 GB/mois

Pour 3 joueurs jouant régulièrement, vous ne dépasserez jamais ces limites!

---

## 🆘 Dépannage

**Erreur "Permission denied":**
- Vérifiez que les règles Firestore sont en mode test
- Ou ajoutez l'authentification par code

**Les données ne se synchronisent pas:**
- Vérifiez votre connexion internet
- Ouvrez la console (F12) pour voir les erreurs
- Vérifiez que firebase-config.js est bien chargé

**Données dupliquées:**
- L'IA détecte automatiquement les doublons par timestamp
- Pas de souci si vous synchronisez plusieurs fois

---

## 💡 Alternative Simple: Google Sheets

Si Firebase est trop complexe, utilisez Google Sheets:

1. Créez un Google Sheet partagé
2. Utilisez l'API Google Sheets (gratuite)
3. Chaque partie est une ligne dans le sheet
4. Tout le monde peut voir et contribuer

Guide complet: https://developers.google.com/sheets/api/quickstart/js

---

## 🎲 Recommandation

**Pour débuter:** Utilisez l'export/import manuel (simple et efficace)

**Pour optimiser:** Configurez Firebase après quelques semaines

**Pour les pros:** Ajoutez l'authentification et les règles de sécurité

L'important c'est de jouer et d'entraîner l'IA ensemble! 🚀
