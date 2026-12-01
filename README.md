# SISTI – Site web

Site vitrine de la **Société Ivoirienne des Solutions Technologiques et Immobilières** (SISTI),
spécialisée dans l'achat et la vente de régulateurs et d'autres matériels technologiques.

## Structure

```
sisti-site/
├── index.html      # Structure des 15 pages (Accueil, Produits, 11 pages produits, À propos, Contact)
├── css/style.css   # Design (couleurs du logo : bleu et rouge)
├── js/main.js      # Navigation entre pages + formulaire de contact
├── images/         # Photos du site (WebP)
├── images-produits/ # Photos des fiches produits (WebP)
├── .nojekyll
└── README.md
```

## Publier sur GitHub Pages

1. Créez un dépôt sur GitHub (ex. `sisti`).
2. Envoyez-y tous les fichiers de ce dossier (à la racine du dépôt).
3. Dans **Settings → Pages**, choisissez **Deploy from a branch**, branche `main`, dossier `/ (root)`.
4. Le site sera disponible sur `https://VOTRE-COMPTE.github.io/sisti/`.

En ligne de commande :

```bash
git init
git add .
git commit -m "Site SISTI"
git branch -M main
git remote add origin https://github.com/VOTRE-COMPTE/sisti.git
git push -u origin main
```

## Contact

Côte d'Ivoire, Abidjan Cocody, rue Booker – 25 BP 790 Abidjan 25
Tél : +225 27 22 30 56 75 / +225 05 05 05 80 86
E-mail : sisti777@outlook.com, contact@sisti.com
