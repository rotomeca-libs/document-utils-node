/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */

export default class RotomecaScripts {
  /**
   * Cache pour ne pas charger 2 fois le même script
   * @private
   */
  #_loaded: Set<string> = new Set();

  /**
   * Charge un script externe et attend qu'il soit prêt
   * @param url URL du script à charger
   * @param options async et defer (par défaut true)
   * @returns Promise résolue quand le script est chargé
   */
  load(url: string, { async = true, defer = true } = {}): Promise<void> {
    if (this.#_loaded.has(url)) return Promise.resolve();

    // Si le script est déjà dans le DOM (ajouté manuellement)
    if (document.querySelector(`script[src="${url}"]`)) {
      this.#_loaded.add(url);
      return Promise.resolve();
    }

    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = url;
      script.async = async;
      script.defer = defer;

      script.onload = () => {
        this.#_loaded.add(url);
        resolve();
      };

      script.onerror = () => {
        reject(new Error(`RotomecaScripts: Failed to load script ${url}`));
      };

      document.head.appendChild(script);
    });
  }
}