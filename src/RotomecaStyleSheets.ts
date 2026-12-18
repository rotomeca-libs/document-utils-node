/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */

import { EMPTY_STRING, Nullable } from "@rotomeca/utils";
import RotomecaCssRule from "./RotomecaCssRule";

/**
 * Gère un ensemble de feuilles de style CSS dynamiques pour l'application.
 * Permet d'ajouter, supprimer et mettre à jour des règles CSS à la volée.
 */
export default class RotomecaStyleSheets {
  /**
   * Identifiant de la mise à jour planifiée (requestAnimationFrame).
   * Null si aucune mise à jour n'est en attente.
   */
  #_pendingUpdate: Nullable<number> = null;
  /**
   * Indique si la feuille de style native a été montée dans le document.
   */
  #_mounted = false;
  /**
   * Registre des règles CSS, indexées par identifiant.
   */
  #_registry: Map<string, RotomecaCssRule> = new Map();
  /**
   * Map des fonctions de nettoyage des listeners pour chaque règle.
   */
  #_listenersDisposers: Map<string, () => void> = new Map();
  /**
   * Feuille de style native utilisée pour injecter les règles dans le DOM.
   */
  #_nativeSheet: CSSStyleSheet = new CSSStyleSheet();

  /**
   * Ajoute une règle CSS avec un identifiant spécifique.
   * @param id Identifiant unique de la règle.
   * @param rule Règle CSS à ajouter.
   */
  add(id: string, rule: RotomecaCssRule): this {
    if (this.#_registry.has(id)) {
      console.warn('/!\\[RotomecaStyleSheets/add]', `Rule with id '${id}' already exists.`);
      return this;
    }

    rule.onUpdate.add(id, () => this.#_scheduleRender());

    this.#_listenersDisposers.set(id, () => {
      rule.onUpdate.remove(id);
    });

    this.#_registry.set(id, rule);

    return this.#_scheduleRender();
  }

  /**
   * Ajoute une règle CSS et génère automatiquement un identifiant.
   * @param rule Règle CSS à ajouter.
   * @returns L'identifiant généré.
   */
  push(rule: RotomecaCssRule): string {
    const id = this.#_generateId();
    void this.add(id, rule);
    return id;
  }

  /**
   * Ajoute plusieurs règles CSS à la feuille de style.
   * @param rules Liste des règles à ajouter.
   */
  addMultiples(...rules: RotomecaCssRule[]): this {
    for (const rule of rules) {
      this.push(rule);
    }

    return this;
  }

  /**
   * Supprime une règle CSS par son identifiant.
   * @param id Identifiant de la règle à supprimer.
   */
  remove(id: string): this {
    if (this.#_registry.has(id)) {
      const disposer = this.#_listenersDisposers.get(id);
      if (disposer) disposer();
      this.#_listenersDisposers.delete(id);

      this.#_registry.delete(id);
      return this.#_scheduleRender();
    }

    return this;
  }

  /**
   * Supprime toutes les règles CSS de la feuille de style.
   */
  clear(): this {
    for (const disposer of this.#_listenersDisposers.values()) {
      disposer();
    }
    this.#_registry.clear();
    this.#_listenersDisposers.clear();
    return this.#_scheduleRender();
  }

  /**
   * Monte la feuille de style native dans le document si ce n'est pas déjà fait.
   * @private
   */
  #_mount(): this {
    if (
      !this.#_mounted &&
      !document.adoptedStyleSheets.includes(this.#_nativeSheet)
    ) {
      document.adoptedStyleSheets = [
        ...document.adoptedStyleSheets,
        this.#_nativeSheet,
      ];
      this.#_mounted = true;
    }

    return this;
  }

  /**
   * Planifie un rendu asynchrone de la feuille de style.
   * @private
   */
  #_scheduleRender(): this {
    if (this.#_pendingUpdate) return this;
    this.#_pendingUpdate = requestAnimationFrame(() => {
      this.#_render();
      this.#_pendingUpdate = null;
    });
    return this;
  }

  /**
   * Génère le CSS et le remplace dans la feuille de style native.
   * @private
   */
  #_render(): this {
    if (this.#_registry.size === 0) {
      this.#_nativeSheet.replaceSync(EMPTY_STRING);
      return this;
    }

    const cssContent = Array.from(this.#_registry.values())
      .map((rule) => rule.toString())
      .join('\n');

    this.#_nativeSheet.replaceSync(cssContent);

    return this.#_mount();
  }

  /**
   * Génère un identifiant unique pour une nouvelle règle CSS.
   * @private
   */
  #_generateId(): string {
    do {
      var id = `bnum-stylesheet-${crypto.randomUUID().substring(0, 8)}`;
    } while (this.#_registry.has(id));
    return id;
  }
}
