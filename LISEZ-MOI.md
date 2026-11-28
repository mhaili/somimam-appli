# Site internet SOMIMAM — Guide

Site vitrine en 3 langues (français, anglais, arabe) prêt à être mis en ligne.
Pour le voir sur votre ordinateur, ouvrez simplement `index.html` dans votre navigateur.

## 1. Pages du site

| Fichier | Page |
|---|---|
| `index.html` | Accueil |
| `societe.html` | La société (présentation, fiche d’identité, mission, valeurs, zones, équipes, sécurité) |
| `activites.html` | Nos activités (4 métiers détaillés + FAQ) |
| `moyens.html` | Moyens matériels (parc filtrable, tableau, maintenance, galerie) |
| `realisations.html` | Réalisations (6 références filtrables + 2 fiches de chantier détaillées + logos clients) |
| `contact.html` | Contact + formulaire de consultation avec pièces jointes |
| `mentions-legales.html` | Mentions légales |
| `404.html` | Page d’erreur |

## 2. Mettre vos vraies photos et vidéos (le plus simple)

Chaque emplacement photo/vidéo affiche **le nom du fichier attendu** (ex. `images/engin-pelle.jpg`).
Il suffit de déposer votre photo **avec exactement ce nom** dans le dossier `images/`
(ou `videos/` pour les vidéos) : elle s’affiche automatiquement, sans toucher au code.

Conseils :
- Photos en **JPG**, largeur 1600 à 2000 px, moins de 500 Ko si possible (compressez sur squoosh.app ou tinypng.com).
- Vidéos en **MP4**, courtes (10 à 30 s pour les fonds animés), muettes, moins de 10 Mo.
- La vidéo d’accueil plein écran : `videos/accueil-hero.mp4`. Sans elle, la photo `images/chantier-draa-tafilalet.jpg` s’affiche (déjà en place, extraite de votre capture : remplacez-la par l’original en haute qualité).
- Vidéo de présentation avec bouton lecture : `videos/presentation.mp4`.

## 3. Modifier vos coordonnées (une seule fois pour tout le site)

Ouvrez `assets/js/main.js`, tout en haut, l’objet `SITE` :
téléphone, WhatsApp, e-mail, adresse du siège, horaires, liens LinkedIn/Facebook/Instagram.

Si vous changez les horaires, changez-les aussi dans `assets/js/i18n.js` (clé `footer.hours`, en anglais et en arabe).

## 4. Modifier les textes

- **Français** : directement dans les fichiers `.html`.
- **Anglais et arabe** : dans `assets/js/i18n.js`. Chaque texte a une clé (ex. `"home.hero.lead"`)
  identique à l’attribut `data-i18n="home.hero.lead"` du HTML.

## 5. À compléter avant la mise en ligne

Recherchez `À ADAPTER`, `À COMPLÉTER`, `À compléter`, `20XX` et `XX` dans les fichiers :
- **Chiffres clés** de l’accueil (`index.html`, attributs `data-count`) : nombre d’engins, de chantiers…
- **Fiche d’identité** (`societe.html`) : RC, ICE, adresse.
- **Zones d’intervention** (`societe.html`) : vos régions réelles.
- **Exploitation souterraine** (`activites.html`) : gardez uniquement les ouvrages que vous réalisez.
- **Parc matériel** (`moyens.html`) : modèles, capacités, quantités.
- **Références** (`realisations.html` et accueil) : secteur, année, quantités, client si autorisé.
- **Mentions légales** : RC, ICE, IF, directeur de publication, hébergeur.
- **Logo** : si vous avez un fichier logo, remplacez la constante `LOGO` dans `main.js` par
  `<img class="brand__logo-img" src="images/logo.png" alt="SOMIMAM">`, et `assets/img/favicon.svg` pour l’icône d’onglet.

## 6. Mise en ligne

1. Prenez un hébergement **avec PHP** (cPanel, Hostinger, OVH, Genious, etc.) et un nom de domaine (ex. `somimam.ma`).
2. Envoyez **tout le contenu du dossier** dans `public_html/` (via le gestionnaire de fichiers ou FTP).
3. Créez l’adresse e-mail `contact@votredomaine` dans l’hébergement.
4. Ouvrez `contact.php` et renseignez en haut :
   - `$DESTINATAIRE` : l’adresse qui reçoit les consultations,
   - `$EXPEDITEUR` : une adresse de votre domaine (ex. `no-reply@somimam.ma`).
5. Testez le formulaire depuis le site en ligne (il ne fonctionne pas en ouvrant le fichier en local).
6. Activez le certificat SSL (gratuit chez la plupart des hébergeurs) puis décommentez les lignes HTTPS dans `.htaccess`.
7. Remplacez `www.somimam.ma` par votre vrai domaine dans `sitemap.xml`, `robots.txt` et `index.html`.

## 7. Fonctionnalités incluses

- Trois langues avec bouton FR / EN / ع (l’arabe passe automatiquement en lecture droite → gauche), langue mémorisée.
- Adapté au téléphone, à la tablette et à l’ordinateur.
- Jauge « profondeur » sur le côté qui descend avec la page (sur grand écran).
- Bouton WhatsApp flottant, bouton retour en haut.
- Filtres sur le matériel et les réalisations.
- Formulaire : nature des travaux, lieu, délai, quantités, description, envoi du cahier des charges (10 Mo max), anti-spam.
- Liens « Consulter pour cette activité » qui pré-cochent la bonne activité dans le formulaire.
- Référencement : titres et descriptions par page, sitemap, données structurées.
