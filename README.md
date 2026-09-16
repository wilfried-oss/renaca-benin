# RENACA Bénin : Refonte du site vitrine

Refonte complète du site web de RENACA (Réseau National des Caisses d'épargne et de crédit), en HTML/CSS/JS statique. Pas de framework, pas de build, juste des pages qui se chargent vite et un code qu'on peut ouvrir et comprendre en deux minutes.

🔗 **Démo** : [renaca-benin.vercel.app](https://renaca-benin.vercel.app)

## Ce que contient le site

33 pages réparties en 7 sections :

- `a-propos/` : présentation du réseau, gouvernance, historique (11 pages)
- `notre-offre/` : les produits proposés par les caisses (3 pages)
- `nos-caisses/` : annuaire des caisses membres (9 pages)
- `opportunites/` : offres d'emploi et appels d'offres (3 pages)
- `blog/` : actualités (2 pages)
- `publications/` : rapports et documents officiels (2 pages)
- `contact/` : formulaires et coordonnées (3 pages)

Chaque section est un dossier avec ses propres pages HTML, indépendantes les unes des autres. Rien de dynamique côté serveur : tout est servi tel quel.

## Stack

- HTML pur pour chaque page
- `assets/css/style.css` pour le style
- `assets/js/app.js` pour les interactions (menu, formulaires, etc.)
- Déploiement sur Vercel

## Lancer le projet en local

Rien à installer. Il suffit de servir le dossier avec n'importe quel serveur statique.

Avec un serveur local classique (XAMPP, WAMP, etc.) :

```
/var/www/html/tests/renaca-benin-redesign/
```

puis ouvrir :

```
http://localhost/tests/renaca-benin-redesign/
```

Ou plus simple, avec Python :

```bash
python3 -m http.server 8000
```

et aller sur `http://localhost:8000`.

## ⚠️ Images manquantes

Certaines images (réalisations, partenaires, témoignages clients) ne sont pas versionnées dans `assets/images/` : elles doivent être récupérées manuellement depuis [renacabenin.org](https://www.renacabenin.org).

Le plus rapide : ouvrir le site original, faire `Ctrl+S` en choisissant "Page Web, fichiers seulement", puis copier les images récupérées dans `assets/images/` en respectant l'arborescence par date (ex: `/images/2025/07/09/`).

La liste complète des fichiers attendus et leur chemin d'origine est dans `LISEZ-MOI.txt`.

## Statut

Version 1.0 du redesign. Le site est fonctionnel mais certaines pages peuvent encore évoluer au fil des retours.
