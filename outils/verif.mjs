#!/usr/bin/env node
/* ══ Vérifications avant livraison (cf. CLAUDE.md) ══════════════════════════
   Usage : node outils/verif.mjs   (depuis la racine du projet)
   Aucun paquet npm : uniquement les modules intégrés à Node.

   1. Syntaxe JS : chaque <script> inline de index.html (et sw.js) est extrait
      dans un fichier temporaire puis passé à `node --check`. En cas d'erreur,
      le numéro de ligne est ramené à la ligne réelle dans index.html.
   2. Balance HTML : compte les balises ouvrantes/fermantes div, span, button
      dans le HTML statique (hors <script>, <style> et commentaires). Le HTML
      généré par JS (template strings) n'est volontairement pas compté : il est
      trop dynamique pour un comptage fiable.
   3. Versions : APP_VERSION (index.html) et CACHE_NAME (sw.js) doivent
      désigner la même version (v11.6.67 ⇔ planclasse-v11-6-67).
   Code de sortie : 0 si tout est OK, 1 sinon. */
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const html = readFileSync('index.html', 'utf8');
const sw   = readFileSync('sw.js', 'utf8');
let erreurs = 0;
const ko = m => { erreurs++; console.log('✗ ' + m); };
const ok = m => console.log('✓ ' + m);
const ligneDe = pos => html.slice(0, pos).split('\n').length;

/* ── 1. Syntaxe des scripts inline ── */
const tmp = mkdtempSync(join(tmpdir(), 'pdc-verif-'));
const reScript = /<script(\s[^>]*)?>([\s\S]*?)<\/script>/gi;
let m, n = 0;
const verifier = (code, fichier, decalage, libelle) => {
  writeFileSync(fichier, code);
  try { execFileSync(process.execPath, ['--check', fichier], { stdio: 'pipe' }); n++; }
  catch (e) {
    // Remet le numéro de ligne d'origine dans le message de node
    const msg = String(e.stderr).replace(/:(\d+)\n/, (_, l) => `:${+l + decalage}\n`);
    ko(`${libelle} : erreur de syntaxe\n${msg.split('\n').slice(0, 5).join('\n')}`);
  }
};
while ((m = reScript.exec(html))) {
  const attrs = m[1] || '';
  if (/\bsrc\s*=/.test(attrs)) continue;                    // script externe : rien à vérifier
  if (/type\s*=\s*["']?(application\/(ld\+)?json|text\/template)/i.test(attrs)) continue;
  const debut = ligneDe(m.index + m[0].indexOf('>') + 1) - 1; // ligne du <script> ouvrant
  verifier(m[2], join(tmp, `script-${debut}.js`), debut, `<script> ligne ${debut + 1}`);
}
verifier(sw, join(tmp, 'sw.js'), 0, 'sw.js');
rmSync(tmp, { recursive: true, force: true });
if (!erreurs) ok(`Syntaxe JS : ${n} script(s) valides`);

/* ── 2. Balance HTML statique ── */
const statique = html
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/<script(\s[^>]*)?>[\s\S]*?<\/script>/gi, '')
  .replace(/<style(\s[^>]*)?>[\s\S]*?<\/style>/gi, '');
for (const tag of ['div', 'span', 'button']) {
  const ouv = (statique.match(new RegExp(`<${tag}[\\s>]`, 'gi')) || []).length;
  const fer = (statique.match(new RegExp(`</${tag}\\s*>`, 'gi')) || []).length;
  ouv === fer ? ok(`<${tag}> : ${ouv} ouvrantes = ${fer} fermantes`)
              : ko(`<${tag}> déséquilibré : ${ouv} ouvrantes / ${fer} fermantes`);
}

/* ── 3. Cohérence APP_VERSION / CACHE_NAME ── */
const app   = (html.match(/const APP_VERSION\s*=\s*'([^']+)'/) || [])[1];
const cache = (sw.match(/const CACHE_NAME\s*=\s*'([^']+)'/) || [])[1];
const attendu = app && 'planclasse-' + app.replace(/\./g, '-');
app && cache === attendu ? ok(`Versions alignées : ${app} ⇔ ${cache}`)
                         : ko(`Versions incohérentes : APP_VERSION=${app} / CACHE_NAME=${cache} (attendu ${attendu})`);

console.log(erreurs ? `\n${erreurs} problème(s) détecté(s).` : '\nTout est OK.');
process.exit(erreurs ? 1 : 0);
