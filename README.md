# YourCarYourWay

**Projet OpenClassrooms | Architecture d'une application de location de voitures**

Ce projet propose une architecture pour remplacer plusieurs applications clients par **une application web multilingue**, utilisable dans différents pays. Il comprend trois documents de conception et de vérification, ainsi qu'une preuve de concept (PoC) d'un chat de support client en temps réel.

## 1. Objectifs du projet

L'application doit permettre aux clients de :

- Rechercher des véhicules et consulter les agences de location.
- Réserver une voiture et gérer leurs réservations.
- Payer leurs locations en ligne.
- Gérer leur compte utilisateur.
- Contacter le support par **chat en temps réel**, **tickets de support** ou **visioconférence**.

Les applications utilisées en agence doivent également pouvoir accéder aux mêmes données et règles métier grâce à **une API commune**.

## 2. Architecture retenue

| Technologie | Rôle et intérêt pour le projet |
|---|---|
| **Angular** | Interface web moderne, fluide et organisée en composants réutilisables. |
| **Spring Boot** | API et règles métier centralisées ; facilite le développement, la sécurité et les évolutions. |
| **PostgreSQL** | Stockage centralisé des données et gestion fiable des relations entre clients, véhicules, réservations et paiements. |
| **API REST commune** | Permet au site client et aux applications des agences de réutiliser les mêmes règles métier, sans duplication. |

**Principe :** le navigateur et les applications d'agence passent par l'API Spring Boot pour accéder aux données. Ils ne communiquent pas directement avec PostgreSQL.

### Services externes

- **Stripe** : paiements en ligne.
- **SendGrid** : e-mails automatiques (validation de compte, réinitialisation de mot de passe, confirmation de réservation).
- **Microsoft Teams** : visioconférences avec le support client.

Ces services spécialisés évitent de développer entièrement ces fonctionnalités dans l'application.

## 3. Les trois livrables

### Business Requirements — Exigences métier

Décrit **ce que l'application doit permettre de faire** et les besoins auxquels elle répond.

### Architecture Definition Document (ADD) — Définition de l'architecture

Présente **comment l'application est organisée**, les technologies retenues et la justification de ces choix. Il décrit aussi la transition prévue avec les anciennes applications.

### Compliance Assessment — Évaluation de conformité

Définit **comment vérifier** que l'architecture respecte les exigences : tests, performances, sécurité, disponibilité, sauvegardes et restauration.

Les valeurs chiffrées du document sont des **objectifs de conformité à vérifier**, et non des résultats de tests déjà obtenus.

## 4. Migration prévue : Double Run

La transition prévoit une période d'environ **un mois** pendant laquelle les anciennes applications et la nouvelle fonctionnent en parallèle.

Cette approche permet de :

- Tester la nouvelle application dans des conditions représentatives.
- Vérifier les parcours critiques avant l'arrêt des anciennes applications.
- Prévoir un retour aux anciens systèmes en cas d'incident important.

## 5. PoC : chat en temps réel

Le PoC sert à **démontrer la faisabilité de la messagerie instantanée**. Il est volontairement plus simple que l'application finale.

**Technologies :** Angular, Spring Boot, PostgreSQL, STOMP et WebSocket.

### Fonctionnement

1. L'utilisateur choisit **Client** ou **Support** avec un bouton radio.
2. Angular envoie le message à Spring Boot par une requête **HTTP POST**.
3. Spring Boot enregistre le message dans **PostgreSQL**.
4. Spring Boot diffuse le nouveau message via **WebSocket**.
5. Les navigateurs abonnés reçoivent le message **sans recharger la page**.

Les anciens messages sont chargés par HTTP. Les nouveaux messages reçus par WebSocket sont affichés séparément, en haut du chat.

**Limite volontaire :** ce PoC n'utilise pas de comptes utilisateurs ni d'authentification. Il ne représente donc pas, à lui seul, toutes les exigences de sécurité de l'application finale.



## 6. Base de données PostgreSQL

Le projet contient deux scripts SQL permettant de créer les bases de données PostgreSQL.

### Base de données YourCarYourWay

Cette base correspond à l'architecture prévue pour l'application complète YourCarYourWay.

Elle contient 10 tables permettant de gérer les utilisateurs, les agences, les offres de location, les réservations, les paiements et le support client.

**Fichier SQL :**

`Database/Bdd_Your_Car_Your_Way.sql`

### Base de données du PoC

Cette base correspond au PoC de chat en temps réel développé avec Angular et Spring Boot.

Elle contient une table `chat_message` permettant de stocker :

- L'identifiant du message.
- L'expéditeur (Client ou Support).
- Le contenu du message.
- La date et l'heure d'envoi.

**Fichier SQL :**

`Database/Bdd_Poc.sql`

### Installation des bases de données

1. Ouvrir pgAdmin 4 et se connecter au serveur PostgreSQL.
2. Créer deux bases de données :
   - `yourcaryourway` : pour l'application complète.
   - `bdd_poc` : pour le PoC de chat.
3. Sélectionner la base `yourcaryourway`.
4. Ouvrir le **Query Tool** (outil de requêtes SQL).
5. Exécuter le fichier `Database/Bdd_Your_Car_Your_Way.sql`.
6. Sélectionner ensuite la base `bdd_poc`.
7. Exécuter le fichier `Database/Bdd_Poc.sql`.

### Vérification

Dans pgAdmin 4, accéder à :

`Databases > Nom de la base > Schemas > public > Tables`

Les tables suivantes doivent apparaître :

- **YourCarYourWay** : 10 tables avec leurs relations.
- **PoC** : 1 table `chat_message`.

### Remarque

Les deux scripts créent uniquement la structure des bases de données, sans données enregistrées.

Le nom de la base du PoC doit correspondre à celui configuré dans le fichier `application.properties` du Backend Spring Boot.



## 7. Configuration du Backend Spring Boot

Le Backend Spring Boot utilise un fichier `.env` pour récupérer
les informations nécessaires à la connexion PostgreSQL.

Pour configurer le projet :

1. Ouvrir le dossier `Backend-Chat`.
2. Copier le fichier `.env.example`.
3. Renommer la copie en `.env`.
4. Renseigner les informations de connexion PostgreSQL :

```properties
DB_URL=jdbc:postgresql://localhost:5432/VOTRE_NOM_DE_BDD_POC_CHAT
DB_USERNAME=VOTRE_USERNAME_POSTGRES
DB_PASSWORD=VOTRE_MOT_DE_PASSE_POSTGRES
```

5. Dans IntelliJ IDEA, ouvrir `Run > Edit Configurations`.
6. Sélectionner la configuration de lancement du Backend Spring Boot.
7. Charger le fichier `.env` dans les variables d'environnement.
8. Démarrer le Backend Spring Boot.

### Sécurité

Le fichier `.env` contient des informations confidentielles
et ne doit jamais être envoyé sur GitHub.

Seul le fichier `.env.example`, sans véritables identifiants,
est partagé pour faciliter l'installation du projet.

---

**Projet :** YourCarYourWay  
**Cadre :** Projet OpenClassrooms  
**Auteur :** Yoel ILLOUZ

