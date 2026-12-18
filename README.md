# @rotomeca/document-utils

[![CI](https://github.com/rotomeca-libs/document-utils-node/actions/workflows/ci.yml/badge.svg)](https://github.com/rotomeca-libs/document-utils-node/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/@rotomeca/document-utils)](https://www.npmjs.com/package/@rotomeca/document-utils)
[![Téléchargements npm](https://img.shields.io/npm/dm/@rotomeca/document-utils)](https://www.npmjs.com/package/@rotomeca/document-utils)
[![Taille minzip](https://img.shields.io/bundlephobia/minzip/@rotomeca/document-utils)](https://bundlephobia.com/package/@rotomeca/document-utils)
[![Types TypeScript](https://img.shields.io/npm/types/@rotomeca/document-utils)](https://www.typescriptlang.org/)
[![Node](https://img.shields.io/badge/node-%3E%3D20-brightgreen)](https://nodejs.org/)
[![Licence: MPL-2.0](https://img.shields.io/badge/licence-MPL--2.0-blue)](./LICENSE)
[![Tests : Vitest](https://img.shields.io/badge/tests-vitest-6E9F18)](https://vitest.dev/)
[![pnpm](https://img.shields.io/badge/pnpm-F69220)](https://pnpm.io/)

Wrapper TypeScript de l'API `Document` du navigateur pour les applications Rotomeca : métadonnées, cookies, chargement de scripts et feuilles de style dynamiques, derrière un point d'accès unique.

## Installation

```bash
npm install @rotomeca/document-utils
# ou
pnpm add @rotomeca/document-utils
```

- Cible : **navigateur uniquement** (utilise `document`, `CSSStyleSheet`, `adoptedStyleSheets`, `requestAnimationFrame`).
- Le paquet est fourni en ESM et en CommonJS, avec les types TypeScript.

## Démarrage rapide

`RotomecaDocument` est un singleton, accessible par `RotomecaDocument.Instance` (l'accesseur `instance` est déprécié).

```ts
import RotomecaDocument from '@rotomeca/document-utils';

const doc = RotomecaDocument.Instance;

doc.meta.title = 'Ma page';
doc.meta.setDescription('Description de la page');

await doc.scripts.load('https://example.com/lib.js');
```

### Exports

| Export | Description |
| --- | --- |
| `default` / `RotomecaDocument` | Singleton d'accès aux modules ci-dessous |
| `RotomecaCssRule` | Règle CSS (sélecteur + propriétés) |
| `RotomecaCssProperty` | Propriété CSS observable |

## Modules de `RotomecaDocument`

### `meta` : métadonnées

```ts
doc.meta.title = 'Titre';              // lecture/écriture de document.title
doc.meta
  .setDescription('Ma description')    // <meta name="description">
  .setOgTag('image', '/cover.png');    // <meta property="og:image">
```

Les balises sont créées si elles n'existent pas, mises à jour sinon. Les méthodes sont chaînables.

### `cookies` : cookies

```ts
doc.cookies.set('theme', 'dark', { days: 30 });
doc.cookies.get('theme');    // 'dark' ou null
doc.cookies.delete('theme');
```

Options de `set` : `days` (session si omis), `path` (`'/'`), `secure` (`true`), `sameSite` (`'Lax'`, `'Strict'` ou `'None'`).

### `scripts` : chargement de scripts

```ts
await doc.scripts.load('https://example.com/lib.js', { async: true, defer: true });
```

Renvoie une `Promise` résolue au chargement, rejetée en cas d'erreur. Un script déjà chargé ou déjà présent dans le DOM n'est pas rechargé.

### `styleSheets` : CSS dynamique

```ts
import { RotomecaCssRule, RotomecaCssProperty } from '@rotomeca/document-utils';

const color = new RotomecaCssProperty('color', 'red');
const rule = new RotomecaCssRule('.title', color, new RotomecaCssProperty('margin', '0', true));

const id = doc.styleSheets.push(rule);      // id généré
// ou doc.styleSheets.add('mon-id', rule);

color.value = 'blue';                       // la feuille est re-rendue automatiquement
rule.addProperty(new RotomecaCssProperty('font-size', '2rem'));
rule.removeProperty('margin');

doc.styleSheets.remove(id);
doc.styleSheets.clear();
```

| Méthode | Rôle |
| --- | --- |
| `add(id, rule)` | Ajoute une règle avec un identifiant (ignorée avec un avertissement si l'id existe) |
| `push(rule)` | Ajoute une règle et renvoie l'identifiant généré |
| `addMultiples(...rules)` | Ajoute plusieurs règles |
| `remove(id)` | Supprime une règle |
| `clear()` | Supprime toutes les règles |

Le rendu est regroupé via `requestAnimationFrame` et injecté dans une `CSSStyleSheet` ajoutée à `document.adoptedStyleSheets`.

### `document`

`doc.document` renvoie le `Document` natif.

## Développement

```bash
pnpm install
pnpm build   # génère dist/esm et dist/cjs
```

## Licence

Ce projet est distribué sous licence [MPL-2.0](./LICENSE).

Les éléments issus de paquets npm/pnpm ou d'autres gestionnaires de paquets (dépendances, `node_modules`, fichiers de verrouillage générés...) sont exclus de cette licence et conservent leur licence d'origine. Voir [NOTICE](./NOTICE).

## Auteur

Rotomeca
