# Modèle de site Amplity

Point de départ technique de **chaque site client Amplity**. On le clone, on
remplit les placeholders, puis on construit le design du client par-dessus.

Le modèle fonctionne tel quel : `npm run build` produit une page d'accueil
neutre où les placeholders `{{…}}` sont visibles. Aucun contenu réel, aucune
clé, aucune adresse : ce dépôt est public.

## Ce que contient le modèle

- **Astro**, une page d'accueil en sections (hero, services, à propos, avis,
  FAQ, contact) plus les pages Mentions légales, Politique de confidentialité et
  404.
- **Sveltia CMS** (`/admin`) : le client édite tout le contenu depuis
  `src/donnees/`.
- **Référencement** : titre, description, canonique, Open Graph, image de
  partage et données structurées d'établissement local (LocalBusiness).
- **Formulaire de contact** Web3Forms (pot de miel anti-spam, consentement RGPD).
- **Polices auto-hébergées**, aucun traceur, en-têtes de sécurité
  (`public/_headers`).

## Rôle dans le CRM

Le CRM crée chaque site à partir de ce modèle. La commande `npm run verifier`
lui sert de garde-fou « aucun placeholder oublié » avant la mise en ligne.

## Démarrer un site

1. Récupérer une copie du dépôt (le CRM crée le dépôt GitHub du client).
2. Ouvrir Claude Code dans le dossier et lui coller le formulaire de démarrage
   du client.
3. Claude lit `PERSONNALISATION.md`, remplit les placeholders, puis construit le
   design demandé.

## Vérifications avant mise en ligne

```
npm install
npm run build      # doit passer
npm run verifier   # doit réussir (plus aucun {{…}})
```

Voir `CLAUDE.md` pour les règles de rédaction, d'accessibilité et de structure.
