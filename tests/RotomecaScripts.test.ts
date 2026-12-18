import { describe, it, expect, beforeEach, vi } from 'vitest';
import RotomecaScripts from '../src/RotomecaScripts';

describe('RotomecaScripts', () => {
  let scripts: RotomecaScripts;
  beforeEach(() => {
    document.head.innerHTML = '';
    scripts = new RotomecaScripts();
    // happy-dom ne télécharge pas les scripts : le chargement est simulé en succès.
    window.happyDOM.settings.handleDisabledFileLoadingAsSuccess = true;
  });

  const find = (url: string) =>
    document.head.querySelector<HTMLScriptElement>(`script[src="${url}"]`);

  it('crée un script avec async/defer et résout au load', async () => {
    const p = scripts.load('https://x.test/a.js');
    const el = find('https://x.test/a.js')!;
    expect(el.async).toBe(true);
    expect(el.defer).toBe(true);
    await expect(p).resolves.toBeUndefined();
  });

  it('respecte les options', () => {
    void scripts.load('https://x.test/b.js', { async: false, defer: false }).catch(() => {});
    const el = find('https://x.test/b.js')!;
    expect(el.async).toBe(false);
    expect(el.defer).toBe(false);
  });

  it('rejette sur erreur', async () => {
    window.happyDOM.settings.handleDisabledFileLoadingAsSuccess = false;
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const p = scripts.load('https://x.test/c.js');
    await expect(p).rejects.toThrow('Failed to load script https://x.test/c.js');
  });

  it('ne recharge pas un script déjà chargé', async () => {
    await scripts.load('https://x.test/d.js');
    await scripts.load('https://x.test/d.js');
    expect(document.head.querySelectorAll('script')).toHaveLength(1);
  });

  it('ignore un script déjà présent dans le DOM', async () => {
    const el = document.createElement('script');
    el.src = 'https://x.test/e.js';
    document.head.appendChild(el);
    await scripts.load('https://x.test/e.js');
    expect(document.head.querySelectorAll('script')).toHaveLength(1);
  });
});
