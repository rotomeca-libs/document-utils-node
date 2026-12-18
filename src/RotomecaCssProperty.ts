/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */

import { EventDelegate } from "@rotomeca/event";
import { Action, EMPTY_STRING, Nullable } from "@rotomeca/utils";

/**
 * Représente une propriété CSS (nom, valeur, important).
 * Permet de notifier les changements de valeur.
 */
export default class RotomecaCssProperty {
  /**
   * Nom de la propriété CSS.
   * @private
   */
  #_name: string;
  /**
   * Valeur de la propriété CSS.
   * @private
   */
  #_value: string;
  /**
   * Indique si la propriété est !important.
   * @private
   */
  #_important: boolean;

  /**
   * Gestionnaire d'événements pour les changements de la propriété.
   * @private
   */
  #_listeners: Nullable<EventDelegate<Action>> = null;
  /**
   * Événement déclenché lors d'une modification de la propriété.
   */
  public get event(): EventDelegate<Action> {
    return (this.#_listeners ??= new EventDelegate<Action>());
  }

  /**
   * @param name Nom de la propriété CSS.
   * @param value Valeur de la propriété CSS.
   * @param important Indique si la propriété est !important.
   */
  constructor(name: string, value: string, important: boolean = false) {
    this.#_name = name;
    this.#_value = value;
    this.#_important = important;
  }

  /**
   * Modifie la valeur de la propriété CSS.
   */
  public set value(value: string) {
    if (this.#_value !== value) {
      this.#_value = value;
      this.#_notify();
    }
  }

  /**
   * Modifie l'état important de la propriété CSS.
   */
  public set important(important: boolean) {
    if (this.#_important !== important) {
      this.#_important = important;
      this.#_notify();
    }
  }

  /**
   * Modifie le nom de la propriété CSS.
   */
  public set name(name: string) {
    if (this.#_name !== name) {
      this.#_name = name;
      this.#_notify();
    }
  }

  /**
   * Retourne la valeur de la propriété CSS.
   */
  public get value(): string {
    return this.#_value;
  }

  /**
   * Retourne le nom de la propriété CSS.
   */
  public get name(): string {
    return this.#_name;
  }

  /**
   * Retourne si la propriété est !important.
   */
  public get important(): boolean {
    return this.#_important;
  }

  /**
   * Retourne la propriété CSS sous forme de chaîne.
   */
  toString(): string {
    return `${this.#_name}: ${this.#_value}${this.#_important ? ' !important' : EMPTY_STRING};`;
  }

  /**
   * Notifie les listeners qu'une modification a eu lieu.
   * @private
   */
  #_notify(): void {
    if (this.#_listeners) this.#_listeners.call();
  }
}