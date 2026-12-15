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

---

**Projet :** YourCarYourWay  
**Cadre :** OpenClassrooms  
**Auteur :** Yoel ILLOUZ

