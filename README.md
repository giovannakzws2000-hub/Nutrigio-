# NutriGio

Application personnelle de suivi nutritionnel construite avec Next.js 14.

## Fonctionnalités
- Journal alimentaire par date et par repas, avec calcul estimatif des calories et des macronutriments.
- Catalogue d'aliments de base et création d'aliments personnalisés.
- Suggestions de menus simples adaptées aux préférences indiquées.
- Suivi des pesées et progression.
- Sauvegarde locale dans le navigateur, import et export JSON.

## Développement
Node.js 18.17+ requis.

```bash
npm install
npm run dev
```

## Déploiement
Importer ce dépôt dans Vercel en conservant les réglages Next.js détectés automatiquement. Aucune variable d'environnement n'est nécessaire.

## Données et précautions
Les données sont enregistrées localement dans le navigateur : cette version ne possède ni compte utilisateur, ni synchronisation entre appareils, ni base de données distante. Exportez régulièrement une sauvegarde JSON.

Les calories et macros sont des estimations génériques. Les repères ne constituent pas une prescription nutritionnelle. Le projet de grossesse, l'hypothyroïdie et les antécédents digestifs doivent primer : toute cible énergétique doit être validée par un professionnel de santé. En cas de grossesse confirmée, interrompre l'objectif de perte de poids et adapter le suivi avec l'équipe médicale.
