/* This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at https://mozilla.org/MPL/2.0/. */

/**
 *  Classe pour gérer les métadonnées du document HTML (titre, balises meta).
 */
export default class RotomecaMeta {
  /**
   * Change le titre du document
   */
  set title(value: string) {
    document.title = value;
  }

  /**
   * Retourne le titre actuel du document
   */
  get title(): string {
    return document.title;
  }

  /**
   * Définit une balise meta standard (name="description")
   * @param content Contenu de la balise meta description
   */
  setDescription(content: string): this {
    return this.#_updateMeta('name', 'description', content);
  }

  /**
   * Définit une balise OpenGraph (property="og:image")
   * @param property Nom de la propriété OpenGraph (ex: "image")
   * @param content Valeur de la propriété
   */
  setOgTag(property: string, content: string): this {
    return this.#_updateMeta('property', `og:${property}`, content);
  }

  /**
   * Méthode générique interne pour créer ou mettre à jour une balise meta
   * @param attrKey "name" ou "property"
   * @param attrValue Valeur de l'attribut
   * @param content Contenu de la balise meta
   * @private
   */
  #_updateMeta(
    attrKey: 'name' | 'property',
    attrValue: string,
    content: string,
  ): this {
    let tag = document.querySelector(`meta[${attrKey}="${attrValue}"]`);

    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute(attrKey, attrValue);
      document.head.appendChild(tag);
    }

    tag.setAttribute('content', content);
    return this;
  }
}