# Personnalisation du site

Ce fichier liste **tous les placeholders** `{{…}}` du modèle, le fichier où
chacun se trouve, et la pièce du **formulaire de démarrage** du client qui
permet de le remplir. Remplacez chaque placeholder, puis lancez
`npm run verifier` : la commande échoue tant qu'il en reste un.

> Les gabarits de Sveltia CMS écrits en minuscules (`{{fields.nom}}`, `{{slug}}`…)
> dans `public/admin/config.yml` **ne sont pas** des placeholders : laissez-les.

## Réglages techniques

| Placeholder | Fichier(s) | Vient de (formulaire de démarrage) |
|---|---|---|
| `{{DOMAINE}}` | `astro.config.mjs`, `public/robots.txt`, `public/admin/config.yml`, `src/donnees/mentionsLegales.json` | Nom de domaine choisi, sans `www` (ex. `exemple.fr`) |
| `{{COMPTE_GITHUB}}` | `public/admin/config.yml` | Compte ou organisation GitHub qui héberge le dépôt du site |
| `{{DEPOT}}` | `public/admin/config.yml` | Nom du dépôt GitHub du site |
| `{{CLE_WEB3FORMS}}` | `src/pages/index.astro` | Clé d'accès Web3Forms liée à l'adresse e-mail du client (peut aussi être fournie par la variable d'environnement `PUBLIC_WEB3FORMS_KEY`) |

## Identité et référencement

| Placeholder | Fichier(s) | Vient de (formulaire de démarrage) |
|---|---|---|
| `{{NOM_ENTREPRISE}}` | `src/pages/index.astro`, `src/layouts/Legal.astro`, `public/robots.txt`, `public/admin/index.html`, `public/admin/config.yml`, `src/donnees/mentionsLegales.json`, `src/donnees/confidentialite.json` | Nom commercial de l'entreprise |
| `{{TITRE_SEO}}` | `src/pages/index.astro` | Titre de la page d'accueil pour Google et l'onglet (ex. « Nom — métier à ville ») |
| `{{DESCRIPTION_SEO}}` | `src/pages/index.astro` | Description de référencement, 150–160 caractères |
| `{{TEXTE_ALT_PARTAGE}}` | `src/pages/index.astro`, `src/layouts/Legal.astro` | Description de l'image de partage (nom + activité) |
| `{{BASELINE}}` | `src/pages/index.astro` (données structurées), `src/donnees/hero.json` | Phrase d'accroche / slogan court de l'activité |

## Fiche d'établissement (données structurées, `src/pages/index.astro`)

| Placeholder | Vient de (formulaire de démarrage) |
|---|---|
| `{{ADRESSE_RUE}}` | Numéro et rue de l'établissement |
| `{{CODE_POSTAL}}` | Code postal |
| `{{VILLE}}` | Ville |
| `{{ZONE_DESSERVIE}}` | Zone géographique desservie (ex. « Auvergne-Rhône-Alpes ») |
| `{{HORAIRES_SCHEMA}}` | Horaires au format schema.org (ex. `Mo-Fr 09:00-18:00`) |
| `{{FOURCHETTE_PRIX}}` | Fourchette de prix indicative (ex. `€€` ou `49 € – 149 €`) |

## Contenu de la page d'accueil

| Placeholder | Fichier | Vient de (formulaire de démarrage) |
|---|---|---|
| `{{TITRE_LIGNE_1}}` | `src/donnees/hero.json` | Première ligne du titre principal |
| `{{TITRE_LIGNE_2}}` | `src/donnees/hero.json` | Deuxième ligne du titre (peut rester vide) |
| `{{SOUS_TITRE}}` | `src/donnees/hero.json` | Phrase d'introduction sous le titre |
| `{{TITRE_SERVICES}}` | `src/donnees/services.json` | Titre de la section services |
| `{{SURTITRE_SERVICES}}` | `src/donnees/services.json` | Petit surtitre au-dessus (facultatif) |
| `{{SERVICE_1_NOM}}` … `{{SERVICE_3_NOM}}` | `src/donnees/services.json` | Nom de chaque service proposé |
| `{{SERVICE_1_DESCRIPTION}}` … `{{SERVICE_3_DESCRIPTION}}` | `src/donnees/services.json` | Description de chaque service |
| `{{SERVICE_1_PRIX}}` … `{{SERVICE_3_PRIX}}` | `src/donnees/services.json` | Prix ou mention de prix (ex. « Sur devis ») |
| `{{TEXTE_APROPOS}}` | `src/donnees/apropos.json` | Texte de présentation du client |
| `{{SIGNATURE_APROPOS}}` | `src/donnees/apropos.json` | Nom qui signe la présentation |
| `{{TITRE_AVIS}}` | `src/donnees/avis.json` | Titre de la section avis |
| `{{SURTITRE_AVIS}}` | `src/donnees/avis.json` | Petit surtitre au-dessus (facultatif) |
| `{{AVIS_1_TEXTE}}` | `src/donnees/avis.json` | Texte de l'avis d'exemple (ou supprimer l'entrée) |
| `{{AVIS_1_NOM}}` | `src/donnees/avis.json` | Nom de l'auteur de l'avis |
| `{{AVIS_1_ACTIVITE}}` | `src/donnees/avis.json` | Activité de l'auteur (facultatif) |
| `{{TITRE_FAQ}}` | `src/donnees/faq.json` | Titre de la section questions fréquentes |
| `{{SURTITRE_FAQ}}` | `src/donnees/faq.json` | Petit surtitre au-dessus (facultatif) |
| `{{FAQ_1_QUESTION}}` … `{{FAQ_3_QUESTION}}` | `src/donnees/faq.json` | Questions fréquentes |
| `{{FAQ_1_REPONSE}}` … `{{FAQ_3_REPONSE}}` | `src/donnees/faq.json` | Réponses |
| `{{TITRE_CONTACT}}` | `src/donnees/contact.json` | Titre de la section contact |
| `{{SURTITRE_CONTACT}}` | `src/donnees/contact.json` | Petit surtitre au-dessus (facultatif) |

## Coordonnées (`src/donnees/contact.json`)

| Placeholder | Vient de (formulaire de démarrage) |
|---|---|
| `{{EMAIL}}` | Adresse e-mail professionnelle |
| `{{TELEPHONE}}` | Téléphone tel qu'affiché (ex. `06 12 34 56 78`) |
| `{{TELEPHONE_INTERNATIONAL}}` | Téléphone au format international sans espaces (ex. `+33612345678`) |
| `{{HORAIRES}}` | Horaires affichés (ex. `Lun.–ven. 9 h–18 h`) |

## Mentions légales et confidentialité

| Placeholder | Fichier | Vient de (formulaire de démarrage) |
|---|---|---|
| `{{STATUT_JURIDIQUE}}` | `src/donnees/mentionsLegales.json` | Statut juridique (ex. « entrepreneur individuel ») |
| `{{ADRESSE}}` | `src/donnees/mentionsLegales.json`, `src/donnees/confidentialite.json` | Adresse postale complète |
| `{{SIRET}}` | `src/donnees/mentionsLegales.json`, `src/donnees/confidentialite.json` | Numéro SIRET |
| `{{TVA}}` | `src/donnees/mentionsLegales.json` | Régime de TVA (ex. « non applicable, art. 293 B du CGI ») |
| `{{DIRECTEUR_PUBLICATION}}` | `src/donnees/mentionsLegales.json` | Nom du directeur de la publication |
| `{{DATE_MISE_A_JOUR}}` | `src/donnees/confidentialite.json` | Date de dernière mise à jour de la politique |

> `{{EMAIL}}` et `{{TELEPHONE}}` apparaissent aussi dans les mentions légales :
> ils proviennent des mêmes informations que les coordonnées ci-dessus.
