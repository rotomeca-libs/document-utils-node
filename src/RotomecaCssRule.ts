/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */

import { EventDelegate } from "@rotomeca/event";
import RotomecaCssProperty from "./RotomecaCssProperty";
import { Action, Nullable } from "@rotomeca/utils";

/**
 * Représente une règle CSS composée d'un sélecteur et de propriétés.
 * Permet d'ajouter ou de retirer dynamiquement des propriétés.
 */
export default class RotomecaCssRule {
  /**
   * Sélecteur CSS de la règle.
   * @private
   */
  #_selectorText: string;
  /**
   * Liste des propriétés CSS associées à la règle.
   * @private
   */
  #_properties: RotomecaCssProperty[];
  /**
   * Gestionnaire d'événements pour les changements de la règle.
   * @private
   */
  #_onUpdate: Nullable<EventDelegate<Action>> = null;

  /**
   * Événement déclenché lors d'une modification de la règle.
   */
  public get onUpdate(): EventDelegate<Action> {
    return (this.#_onUpdate ??= new EventDelegate<Action>());
  }
  /**
   * @param selectorText Sélecteur CSS de la règle.
   * @param args Propriétés CSS de la règle.
   */
  constructor(selectorText: string, ...args: RotomecaCssProperty[]) {
    this.#_selectorText = selectorText;
    this.#_properties = args;

    for (const prop of this.#_properties) {
      prop.event.push(() => this.#_notifyParent());
    }
  }

  /**
   * Retourne le sélecteur CSS de la règle.
   */
  get selectorText(): string {
    return this.#_selectorText;
  }

  /**
   * Ajoute une propriété à la règle CSS.
   * @param prop Propriété à ajouter.
   */
  public addProperty(prop: RotomecaCssProperty) {
    this.#_properties.push(prop);
    prop.event.push(() => this.#_notifyParent());
    this.#_notifyParent();

    return this;
  }

  /**
   * Retourne une propriété de la règle CSS par son index.
   * @param index Index de la propriété à récupérer.
   */
  public get(index: number): RotomecaCssProperty | undefined {
    return this.#_properties[index];
  }

  /**
   * Supprime une propriété de la règle CSS par son nom.
   * @param propName Nom de la propriété à supprimer.
   * @param options all: supprime toutes les occurrences si true.
   */
  public removeProperty(
    propName: string,
    { all = false }: { all?: boolean } = {},
  ) {
    let stop: boolean = false;
    this.#_properties = this.#_properties.filter((prop) => {
      if (stop) return true;
      if (prop.name === propName) {
        if (!all) stop = true;
        return false;
      }
      return true;
    });

    this.#_notifyParent();
    return this;
  }

  /**
   * Retourne la règle CSS sous forme de chaîne.
   */
  toString(): string {
    const props = this.#_properties
      .map((prop) => `  ${prop.toString()}`)
      .join('\n');
    return `${this.#_selectorText} {\n${props}\n}`;
  }

  /**
   * Notifie les listeners parents qu'une modification a eu lieu.
   * @private
   */
  #_notifyParent() {
    if (this.#_onUpdate && this.#_onUpdate.count() > 0) this.#_onUpdate.invoke();
  }
}