# Site client Amplity

Ce dépôt est le site d'un client d'Amplity. **Le client en est propriétaire** et
le modifie seul grâce à Sveltia CMS, sur `/admin`.

## Ce que le client modifie, ce qu'il ne modifie pas

- **Tout le contenu visible** (textes, images, avis, questions de la FAQ,
  coordonnées, mentions légales) vient de `src/donnees/` et s'édite dans le CMS.
- **Jamais dans le CMS** : le design, les animations, les couleurs, le logo et
  les réglages de référencement. Ils font partie de la construction du site et
  restent dans le code.

## Première intervention sur un nouveau site

1. Lire `PERSONNALISATION.md`.
2. Remplacer chaque placeholder `{{…}}` à partir du formulaire de démarrage du
   client.
3. Construire le design demandé **sur cette base**, sans retirer la base
   technique : plan du site (`sitemap.xml.ts`), mentions légales, politique de
   confidentialité, données structurées, formulaire de contact, CMS (`/admin`),
   en-têtes `public/_headers`.

## Règles de rédaction

- **Pas de tiret d'incise** (pas de « — » en incise dans les phrases).
- **Vouvoiement** systématique.
- Employer **« je »** ou **« nous »** selon ce qu'indique le formulaire du client,
  et s'y tenir sur tout le site.

## Exigences permanentes

- **Rapide sur mobile**, lisible dès **390 px** de large.
- **Accessible** : contrastes suffisants, textes alternatifs sur les images,
  focus visible au clavier, respect de `prefers-reduced-motion`.
- **Aucun traceur**, aucun cookie de mesure d'audience.
- **Polices auto-hébergées** via `@fontsource` (aucune police chargée depuis un
  service externe).

## Site « Plus » (plusieurs pages)

Chaque nouvelle page doit être ajoutée **aux trois endroits** :

1. le plan du site, `src/pages/sitemap.xml.ts` ;
2. la configuration du CMS, `public/admin/config.yml` ;
3. le menu de navigation (`src/donnees/entete.json` et l'en-tête des pages).

## Avant chaque envoi

Lancer, sans erreur :

```
npm run build
npm run verifier
```

`verifier` échoue tant qu'il reste un placeholder `{{…}}`. Le site n'est visible
de personne tant qu'il n'est pas mis en ligne sur le domaine depuis le CRM.

## Interdit

- Clés, mots de passe ou secrets écrits dans le code (la clé Web3Forms est
  publique par nature ; rien d'autre).
- Services payants, abonnements.
- Dépendances inutiles.
