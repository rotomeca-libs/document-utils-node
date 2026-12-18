/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */

import { Nullable } from "@rotomeca/utils";
import RotomecaCookies from "./RotomecaCookies";
import RotomecaMeta from "./RotomecaMeta";
import RotomecaScripts from "./RotomecaScripts";
import RotomecaStyleSheets from "./RotomecaStyleSheets";

/**
 * Singleton pour accéder aux feuilles de style dynamiques de l'application.
 */
export default class RotomecaDocument {
  /**
   * Instance unique de RotomecaDocument.
   * @private
   */
  static #_instance: Nullable<RotomecaDocument> = null;
  /**
   * Retourne l'instance unique de RotomecaDocument.
   * @deprecated Utilisez RotomecaDocument.Instance à la place.
   */
  static get instance(): RotomecaDocument {
    return this.Instance;
  }

  static get Instance(): RotomecaDocument {
    return (this.#_instance ??= new RotomecaDocument());
  }

  /**
   * Instance des feuilles de style dynamiques.
   * @private
   */
  #_styleSheets: Nullable<RotomecaStyleSheets> = null;

  /**
   * Retourne l'ensemble des feuilles de style dynamiques.
   */
  get styleSheets(): RotomecaStyleSheets {
    return (this.#_styleSheets ??= new RotomecaStyleSheets());
  }

  #_meta: Nullable<RotomecaMeta> = null;
  /**
   * Retourne l'objet de gestion des métadonnées du document.
   */
  get meta(): RotomecaMeta {
    return (this.#_meta ??= new RotomecaMeta());
  }

  #_scripts: Nullable<RotomecaScripts> = null;
  /**
   * Retourne l'objet de gestion des scripts du document.
   */
  get scripts(): RotomecaScripts {
    return (this.#_scripts ??= new RotomecaScripts());
  }

  #_cookies: Nullable<RotomecaCookies> = null;
  /**
   * Retourne l'objet de gestion des cookies du document.
   */
  get cookies(): RotomecaCookies {
    return (this.#_cookies ??= new RotomecaCookies());
  }

  /**
   * Retourne l'objet Document du navigateur.
   */
  get document(): Document {
    return document;
  }
}