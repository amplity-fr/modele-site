#!/usr/bin/env node
// ═══════════════════════════════════════════════════════════════════════
//  Vérificateur de placeholders — « aucun {{…}} oublié ».
//
//  Parcourt src/ et public/ et liste les placeholders du modèle encore
//  présents, de la forme {{NOM_EN_MAJUSCULES}}. Sort en code 1 s'il en reste
//  un seul : le CRM peut ainsi refuser une mise en ligne incomplète.
//
//  Les gabarits de Sveltia CMS ({{fields.xxx}}, {{slug}}…) sont en minuscules
//  et ne sont donc jamais confondus avec un placeholder à remplir.
// ═══════════════════════════════════════════════════════════════════════
import { readdir, readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative } from 'node:path';

const racine = join(dirname(fileURLToPath(import.meta.url)), '..');
const dossiers = ['src', 'public'];
// Placeholder du modèle : deux accolades, puis MAJUSCULES / chiffres / underscore.
const MOTIF = /\{\{[A-Z0-9_]+\}\}/g;
// Fichiers binaires : on ne les lit pas.
const BINAIRE = /\.(png|jpg|jpeg|webp|gif|ico|woff2?|ttf|otf|eot|pdf|zip|mp4|svg)$/i;

async function fichiers(dir) {
  const sortie = [];
  let entrees;
  try {
    entrees = await readdir(dir, { withFileTypes: true });
  } catch {
    return sortie;
  }
  for (const e of entrees) {
    const chemin = join(dir, e.name);
    if (e.isDirectory()) {
      sortie.push(...(await fichiers(chemin)));
    } else if (e.isFile() && !BINAIRE.test(e.name)) {
      sortie.push(chemin);
    }
  }
  return sortie;
}

const trouvailles = new Map(); // placeholder -> Set(fichiers)
for (const d of dossiers) {
  const base = join(racine, d);
  try {
    await stat(base);
  } catch {
    continue;
  }
  for (const f of await fichiers(base)) {
    const contenu = await readFile(f, 'utf8');
    const occ = contenu.match(MOTIF);
    if (occ) {
      for (const ph of occ) {
        if (!trouvailles.has(ph)) trouvailles.set(ph, new Set());
        trouvailles.get(ph).add(relative(racine, f));
      }
    }
  }
}

if (trouvailles.size === 0) {
  console.log('✓ Aucun placeholder {{…}} restant dans src/ et public/.');
  process.exit(0);
}

console.error('✗ Placeholders encore à remplir (voir PERSONNALISATION.md) :\n');
const noms = [...trouvailles.keys()].sort();
for (const ph of noms) {
  const fs = [...trouvailles.get(ph)].sort();
  console.error(`  ${ph}`);
  for (const f of fs) console.error(`      ${f}`);
}
console.error(`\n${noms.length} placeholder(s) distinct(s) restant(s). Mise en ligne bloquée.`);
process.exit(1);
