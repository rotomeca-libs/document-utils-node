/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */

import { EMPTY_STRING, Nullable } from "@rotomeca/utils";

export default class RotomecaCookies {
  /**
   * Récupère la valeur d'un cookie par son nom
   * @param name Nom du cookie
   * @returns Valeur du cookie ou null si absent
   */
  get(name: string): Nullable<string> {
    const match = document.cookie.match(
      new RegExp('(^| )' + name + '=([^;]+)'),
    );
    return match ? decodeURIComponent(match[2]) : null;
  }

  /**
   * Définit un cookie
   * @param name Nom du cookie
   * @param value Valeur du cookie
   * @param options Options : nombre de jours de validité et chemin
   */
set(
    name: string,
    value: string,
    options: { days?: number; path?: string; secure?: boolean; sameSite?: 'Lax' | 'Strict' | 'None' } = {}
  ): void {
    const { 
      days, 
      path = '/', 
      secure = true, 
      sameSite = 'Lax' 
    } = options;

    let expires = EMPTY_STRING;
    if (days) {
      const date = new Date();
      date.setTime(date.getTime() + days * 86_400_000); 
      expires = `; expires=${date.toUTCString()}`;
    }

    // Protection contre l'injection via encodeURIComponent et attributs de sécurité
    const cookieString = `${encodeURIComponent(name)}=${encodeURIComponent(value)}${expires}; path=${path}; SameSite=${sameSite}${secure ? '; Secure' : EMPTY_STRING}`;
    document.cookie = cookieString;
  }


  /**
   * Supprime un cookie
   * @param name Nom du cookie à supprimer
   */
  delete(name: string): void {
    this.set(name, '', { days: -1 });
  }
}