# 👥 Guide du Système de Comptes et Partage

## 🎯 Nouveau Système Implémenté

Votre système d'IA dispose maintenant de:
- ✅ Comptes utilisateurs individuels
- ✅ Gestion personnelle des parties
- ✅ Suppression sélective des parties
- ✅ Mise en commun optionnelle
- ✅ IA commune partagée entre tous
- ✅ Auto-login (pas besoin de se reconnecter)

---

## 🚀 Première Utilisation

### Créer un Compte

1. Ouvrez `ai-trainer.html`
2. Cliquez sur **"Créer un Compte"**
3. Entrez:
   - **Nom d'utilisateur:** Minimum 3 caractères (ex: "Joueur1")
   - **Mot de passe:** Minimum 4 caractères
4. Cliquez **"Créer un Compte"**
5. Vous êtes automatiquement connecté!

### Se Connecter

1. Entrez votre nom d'utilisateur et mot de passe
2. Cliquez **"Se Connecter"**
3. Vous restez connecté même après avoir fermé le navigateur!

---

## 📊 Fonctionnement du Système

### Vos Données Personnelles

Chaque joueur a:
- **Son propre historique** de parties
- **Ses propres statistiques** (taux de victoire, nombre de parties)
- **Contrôle total** sur ses données

### L'IA Commune

Une base de données partagée qui contient:
- Toutes les parties que les joueurs ont choisi de partager
- Apprentissage combiné de tous les contributeurs
- Confiance IA basée sur le nombre total de parties

---

## 🎮 Workflow pour 3 Joueurs

### Configuration Initiale (Une fois)

**Joueur 1:**
1. Crée son compte: "Joueur1"
2. Enregistre 10-15 parties
3. Clique **"🌐 Mettre en Commun"**
4. Exporte ses données: **"📤 Exporter Mes Données"**
5. Partage le fichier dans le groupe

**Joueur 2:**
1. Crée son compte: "Joueur2"
2. Clique **"📥 Importer Données"**
3. Importe le fichier du Joueur 1
4. Clique **"🔄 Synchroniser avec l'IA Commune"**
5. Maintenant il a accès à l'IA commune!

**Joueur 3:**
1. Même processus que Joueur 2

---

## 🔄 Workflow Quotidien

### Avant de Jouer

1. **Connectez-vous** (auto-login si déjà connecté)
2. Cliquez **"🔄 Synchroniser avec l'IA Commune"**
3. Vous récupérez toutes les nouvelles parties partagées
4. L'IA est à jour avec les données de tout le groupe!

### Pendant le Jeu

1. Utilisez `index.html` pour les décisions en temps réel
2. Notez mentalement les résultats

### Après le Jeu

1. Ouvrez `ai-trainer.html`
2. Enregistrez toutes vos parties
3. Vérifiez vos statistiques personnelles
4. Cliquez **"🌐 Mettre en Commun"** pour partager
5. Exportez vos données et partagez dans le groupe

---

## 🗑️ Gestion des Erreurs

### Supprimer UNE Partie

1. Allez dans **"Historique de Mes Parties"**
2. Trouvez la partie à supprimer
3. Cliquez sur le bouton **🗑️** à droite
4. Confirmez la suppression
5. ✅ Seule VOTRE partie est supprimée
6. ❌ Les autres joueurs gardent leurs données

### Supprimer TOUT Votre Historique

1. Cliquez **"🗑️ Effacer Mon Historique"**
2. Confirmez
3. ✅ Toutes VOS parties sont supprimées
4. ❌ L'IA commune n'est PAS affectée
5. ❌ Les autres joueurs gardent leurs données

---

## 🌐 Système de Mise en Commun

### Comment ça Marche

```
Joueur 1 (10 parties) ──┐
                         ├──> IA COMMUNE (30 parties)
Joueur 2 (12 parties) ──┤
                         │
Joueur 3 (8 parties) ───┘
```

### Mettre en Commun

1. Cliquez **"🌐 Mettre en Commun"**
2. Toutes vos parties NON partagées sont ajoutées à l'IA commune
3. Un badge ✓ apparaît sur les parties partagées
4. Vous ne pouvez pas partager deux fois la même partie

### Synchroniser

1. Cliquez **"🔄 Synchroniser avec l'IA Commune"**
2. Vous récupérez toutes les parties de l'IA commune
3. Votre IA locale s'enrichit des données du groupe
4. Les doublons sont automatiquement évités

---

## 📊 Statistiques

### Statistiques Personnelles

En haut de la page, vous voyez:
- **Votre nom d'utilisateur**
- **Nombre de parties jouées**
- **Votre taux de victoire**

### Statistiques de l'IA Commune

Dans la section "IA Commune du Groupe":
- **Parties Totales:** Nombre total de parties partagées
- **Contributeurs:** Nombre de joueurs ayant contribué
- **Confiance IA:** Niveau de confiance basé sur les données

---

## 🔐 Sécurité et Confidentialité

### Compte Modérateur

Un compte modérateur spécial existe pour superviser l'IA commune:
- **Nom d'utilisateur:** `Sirox`
- **Mot de passe:** `Neptune55.66`
- **Rôle:** Modérateur avec accès complet

**Pouvoirs du modérateur:**
- 🛡️ Badge modérateur visible dans l'interface
- 📊 Voir toutes les statistiques globales
- 👥 Voir la liste complète des utilisateurs
- 🗑️ Supprimer n'importe quelle partie de l'IA commune
- 🔍 Filtrer et rechercher dans toutes les parties
- 📈 Surveiller la qualité des données partagées

**Panel Modérateur:**
Quand Sirox se connecte, un panel spécial apparaît en bas de page avec:
1. **Statistiques Globales:** Total parties, utilisateurs, victoires, défaites, taux de victoire
2. **Liste des Utilisateurs:** Parties jouées, taux de victoire, date de création
3. **Toutes les Parties:** Avec filtres (victoires/défaites) et recherche par utilisateur

**Utilisation:**
- Le modérateur peut vérifier s'il y a des parties erronées
- Supprimer les données problématiques qui faussent l'IA
- Surveiller l'activité du groupe
- Garantir la qualité de l'IA commune

### Stockage Local

- Tous les comptes sont stockés localement dans votre navigateur
- Aucune donnée n'est envoyée sur internet
- Chaque joueur contrôle ses propres données

### Mot de Passe

- Hashé avant stockage (sécurité basique)
- Stocké uniquement dans votre navigateur
- Pas de récupération possible (notez-le bien!)

### Partage

- Vous choisissez QUAND partager vos données
- Vous pouvez supprimer vos parties AVANT de les partager
- Une fois partagées, elles restent dans l'IA commune

---

## 💡 Conseils d'Utilisation

### Pour Maximiser l'Apprentissage

1. **Enregistrez TOUTES vos parties** (même les défaites!)
2. **Partagez régulièrement** (après chaque session)
3. **Synchronisez avant de jouer** (pour avoir les dernières données)
4. **Nettoyez les erreurs** avant de partager

### Pour Éviter les Erreurs

1. **Vérifiez les cartes** avant d'enregistrer
2. **Utilisez "Clear"** si vous vous trompez
3. **Supprimez les parties erronées** AVANT de partager
4. **Exportez régulièrement** vos données (backup)

### Organisation du Groupe

1. **Désignez un "chef"** qui vérifie la qualité des données
2. **Créez un groupe WhatsApp/Telegram** pour coordonner
3. **Partagez après chaque session** de jeu
4. **Fixez un objectif** (ex: 100 parties en 1 mois)

---

## 🎯 Objectifs Collectifs

### Semaine 1: Installation
- Chacun crée son compte
- Enregistre 10-15 parties
- Première mise en commun
- **Objectif:** 30-40 parties communes

### Semaine 2-4: Accumulation
- Jouez régulièrement
- Partagez après chaque session
- Synchronisez avant de jouer
- **Objectif:** 100+ parties communes

### Mois 2+: Optimisation
- L'IA devient précise
- Confiance > 70%
- Ajustez votre jeu selon les recommandations
- **Objectif:** 200+ parties communes

---

## 🆘 Dépannage

### "Utilisateur inconnu"
- Vérifiez l'orthographe de votre nom d'utilisateur
- Créez un nouveau compte si nécessaire

### "Mot de passe incorrect"
- Vérifiez votre mot de passe
- Pas de récupération possible, créez un nouveau compte

### "Aucune partie à synchroniser"
- Vos amis n'ont pas encore partagé leurs données
- Demandez-leur de cliquer "Mettre en Commun"

### "Parties dupliquées"
- Le système évite automatiquement les doublons
- Pas de souci si vous synchronisez plusieurs fois

---

## 🚀 Résumé Rapide

**Pour enregistrer une partie:**
1. Connectez-vous
2. Remplissez le formulaire
3. Cliquez "Enregistrer"

**Pour partager avec le groupe:**
1. Cliquez "Mettre en Commun"
2. Exportez vos données
3. Partagez le fichier

**Pour récupérer les données du groupe:**
1. Importez le fichier reçu
2. Cliquez "Synchroniser"
3. Profitez de l'IA enrichie!

---

## 🎲 Bon Jeu!

Avec ce système, vous et vos amis pouvez:
- ✅ Garder vos données personnelles privées
- ✅ Partager uniquement ce que vous voulez
- ✅ Supprimer vos erreurs sans affecter les autres
- ✅ Bénéficier d'une IA commune puissante
- ✅ Progresser ensemble vers la victoire!

**Que les cartes soient avec vous! 🃏**
