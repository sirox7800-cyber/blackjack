# 🎰 Assistant Blackjack - Guide de Déploiement

## 📦 Contenu du Projet

- **index.html** - Assistant de jeu en temps réel (stratégie + comptage de cartes)
- **ai-trainer.html** - Entraînement de l'IA avec vos résultats réels
- Fichiers CSS et JavaScript associés

## 🌐 Déploiement Gratuit (3 Options)

### Option 1: GitHub Pages (Recommandé - Gratuit)

1. **Créer un compte GitHub** (si vous n'en avez pas): https://github.com
2. **Créer un nouveau repository:**
   - Cliquez sur "New repository"
   - Nom: `blackjack-assistant`
   - Cochez "Public"
   - Cliquez "Create repository"

3. **Uploader vos fichiers:**
   - Cliquez sur "uploading an existing file"
   - Glissez tous les fichiers (.html, .css, .js)
   - Cliquez "Commit changes"

4. **Activer GitHub Pages:**
   - Allez dans Settings > Pages
   - Source: "Deploy from a branch"
   - Branch: "main" / folder: "root"
   - Cliquez "Save"

5. **Votre site sera accessible à:**
   ```
   https://votre-username.github.io/blackjack-assistant/
   ```

**Partage avec vos amis:**
- Assistant de jeu: `https://votre-username.github.io/blackjack-assistant/index.html`
- Entraînement IA: `https://votre-username.github.io/blackjack-assistant/ai-trainer.html`

---

### Option 2: Netlify (Très Simple - Gratuit)

1. **Aller sur** https://www.netlify.com
2. **Créer un compte gratuit**
3. **Glisser-déposer votre dossier** sur Netlify
4. **Votre site est en ligne!**

URL générée: `https://random-name-123.netlify.app`

---

### Option 3: Vercel (Rapide - Gratuit)

1. **Aller sur** https://vercel.com
2. **Créer un compte gratuit**
3. **Import Project** > Uploader vos fichiers
4. **Deploy**

URL générée: `https://blackjack-assistant.vercel.app`

---

## 🤝 Partage des Données IA entre Amis

### Méthode 1: Export/Import Manuel

**Pour partager vos données d'entraînement:**

1. Sur `ai-trainer.html`, cliquez sur **"📤 Exporter Données"**
2. Un fichier JSON est téléchargé (ex: `blackjack-ai-data-123456.json`)
3. Envoyez ce fichier à vos amis (WhatsApp, Email, Discord, etc.)
4. Vos amis cliquent sur **"📥 Importer Données"** et sélectionnent le fichier
5. Toutes vos parties sont maintenant dans leur IA!

**Workflow recommandé:**
- Chaque soir après avoir joué, exportez vos données
- Partagez dans un groupe WhatsApp/Telegram
- Chacun importe les données des autres
- L'IA apprend de TOUTES vos parties combinées!

### Méthode 2: Dossier Partagé Cloud

1. Créez un dossier Google Drive / Dropbox partagé
2. Chacun exporte ses données dans ce dossier
3. Avant de jouer, importez les dernières données du dossier
4. L'IA est synchronisée entre vous 3!

---

## 📱 Utilisation sur Mobile

Les deux pages fonctionnent parfaitement sur mobile:

1. Ouvrez l'URL dans votre navigateur mobile
2. Ajoutez à l'écran d'accueil:
   - **iPhone:** Safari > Partager > "Sur l'écran d'accueil"
   - **Android:** Chrome > Menu (⋮) > "Ajouter à l'écran d'accueil"

Vous aurez une icône comme une vraie app!

---

## 🎯 Workflow Optimal pour 3 Joueurs

### Avant d'aller au casino:
1. Importez les dernières données partagées
2. Vérifiez que l'IA a au moins 50+ parties

### Pendant le jeu:
- **Joueur 1:** Utilise `index.html` pour les décisions en temps réel
- **Joueur 2:** Utilise `index.html` pour le comptage de cartes
- **Joueur 3:** Note les résultats pour l'entraînement

### Après le jeu:
1. Enregistrez toutes les parties dans `ai-trainer.html`
2. Exportez les données
3. Partagez dans le groupe
4. Chacun importe pour la prochaine session

---

## 🔒 Sécurité des Données

- Toutes les données sont stockées localement dans votre navigateur
- Aucune donnée n'est envoyée sur internet
- Les fichiers JSON exportés contiennent uniquement vos statistiques de jeu
- Vous contrôlez 100% de vos données

---

## 💡 Conseils Pro

1. **Nommez vos exports:** `blackjack-data-2024-02-21-joueur1.json`
2. **Sauvegardez régulièrement:** Exportez après chaque session
3. **Combinez les données:** Plus de parties = IA plus précise
4. **Utilisez le mode Auto:** Laissez le système choisir le meilleur comptage

---

## 🆘 Support

Si vous avez des questions:
1. Vérifiez que tous les fichiers sont bien uploadés
2. Testez d'abord en local (ouvrir index.html dans votre navigateur)
3. Assurez-vous que JavaScript est activé dans votre navigateur

---

## 📊 Objectif Collectif

**Avec 3 joueurs qui jouent régulièrement:**
- Semaine 1: ~30 parties → IA à 30% de confiance
- Semaine 2: ~60 parties → IA à 50% de confiance
- Mois 1: ~120 parties → IA à 75% de confiance
- Mois 2: ~250 parties → IA à 85% de confiance

**Plus vous jouez ensemble, plus l'IA devient précise pour VOTRE table spécifique!**

---

## 🎲 Bon jeu et bonne chance!
