# SECUREX — Prototype MVP — PRD

## Vision
SECUREX est une plateforme SaaS B2B ultra-spécialisée dans le **matching opérationnel** pour la sécurité privée.
Slogan : *« Le bon profil. Au bon moment. »*

Le produit donne aux entreprises de sécurité l'outil pour trouver, gérer et déployer des agents qualifiés
en temps réel — sans devenir un réseau social, un ERP ou un RH lourd.

## Périmètre du prototype (MVP — 14 écrans)
3 espaces séparés, navigation responsive (Expo Web + mobile via Expo Go) :

### Entreprise (`/entreprise/*`)
1. Accueil SECUREX PRO — hero + 3 CTA (rechercher / publier / dashboard)
2. Inscription entreprise — identifiants, contact, CGU
3. Dashboard — KPIs opérationnels, missions en cours, favoris, activité
4. Publier mission — flow 5 étapes (mission, profil, contrat, modalité, aperçu)
5. Résultats matching — score de compatibilité, filtres, favoris, contact
6. Recherche profil agent — recherche libre métier/skill/lieu

### Agent (`/agent/*`)
7. Inscription agent — perso + pro + documents
8. Dashboard agent — profil, dispos, KPIs, missions, documents
9. Consultation missions — 4 tabs (Urgentes / Compatibles / Disponibles / Récentes)
10. Réception mission — détail complet + Accepter / Refuser

### Admin (`/admin/*`)
11. Dashboard admin — tour de contrôle (7 KPIs, charts, top entreprises)
12. Validations — entreprises / agents en attente, motifs de refus
13. Signalements & blocages — statuts, motifs, tabs filtres
14. Urgences & système — incidents critiques/majeurs/mineurs + statut services

## Stack technique
- **Frontend** : Expo Router (React Native + Web responsive), TypeScript, Feather icons
- **Backend** : FastAPI + MongoDB (Motor async), seed automatique au démarrage
- **Auth** : simulée (prototype) — pas de JWT, "création compte" redirige vers le dashboard
- **Notifications** : système Toast intégré simulant SMS/email/push

## Charte visuelle (respectée strictement)
- Bleu nuit `#0F172A` (sidebar)
- Bleu pro `#1E3A8A` (CTA principaux)
- Vert validation `#10B981` (succès, accepter)
- Blanc cassé `#F8FAFC` (bg)
- Gris léger `#E2E8F0` (borders)
- Sidebar SaaS moderne, cartes KPI premium, badges statuts, ombres légères

## Données seedées (réalistes)
- 8 agents (mix internes/externes, statuts validated/pending/blocked/warned)
- 8 missions (mix urgentes, métiers variés, en cours/publiées)
- 6 entreprises (en attente de validation)
- 8 signalements (signalé / bloqué / avertissement / résolu)
- 8 incidents système (critique / majeur / mineur)
- 6 services (opérationnel / dégradation)

## API (toutes préfixées `/api`)
- `GET /agents` — liste agents (filtres status, available_only)
- `GET /agents/{id}` — détail agent
- `GET /missions` — liste missions (filtres status, urgent, limit)
- `GET /missions/{id}` — détail mission
- `POST /missions` — créer mission → diffusion simulée
- `POST /missions/{id}/accept` — agent accepte
- `POST /missions/{id}/reject` — agent refuse
- `GET /matching/{mission_id}` — agents triés par score
- `GET /entreprises` — liste entreprises
- `GET /admin/dashboard` — KPIs + charts + feeds
- `GET /admin/validations` — entreprises + agents pending
- `GET /admin/signalements` — items + counts
- `GET /admin/incidents` — items + counts + services
- `POST /notify/simulate` — simulation envoi SMS/email/push

## Hors périmètre (volontairement exclus)
- Pas d'auth réelle (prototype)
- Pas de paiements
- Pas de chat agent-entreprise
- Pas de réseau social / avis publics
- Pas de modules RH (paie, congés)
- Pas de marketplace généraliste

## Smart enhancement (revenue lever)
Le **flow de publication mission** affiche dès la dernière étape un score de diffusion :
*« Cette mission sera diffusée à 42 agents qualifiés via SMS, email & push »*.
Cela crée immédiatement la perception de valeur opérationnelle et justifie l'abonnement Pro+
(diffusion étendue aux agents externes) — levier direct d'upsell SaaS.

## Identifiants de démo
Voir `/app/memory/test_credentials.md`.
