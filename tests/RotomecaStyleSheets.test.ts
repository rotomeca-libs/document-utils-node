import { describe, it, expect, beforeEach, afterEach, vi, type MockInstance } from 'vitest';
import RotomecaStyleSheets from '../src/RotomecaStyleSheets';
import RotomecaCssRule from '../src/RotomecaCssRule';
import RotomecaCssProperty from '../src/RotomecaCssProperty';

describe('RotomecaStyleSheets', () => {
  let sheets: RotomecaStyleSheets;
  let replaceSync: MockInstance;
  const rule = (sel = '.a') =>
    new RotomecaCssRule(sel, new RotomecaCssProperty('color', 'red'));

  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) =>
      setTimeout(() => cb(0), 0) as unknown as number,
    );
    replaceSync = vi.fn();
    replaceSync = vi.spyOn(CSSStyleSheet.prototype, 'replaceSync');
    document.adoptedStyleSheets = [];
    sheets = new RotomecaStyleSheets();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  const flush = () => vi.runAllTimers();
  const lastCss = () => replaceSync.mock.calls.at(-1)?.[0];

  it('add rend la règle de façon différée et monte la feuille', () => {
    sheets.add('r1', rule());
    expect(replaceSync).not.toHaveBeenCalled();
    flush();
    expect(lastCss()).toBe('.a {\n  color: red;\n}');
    expect(document.adoptedStyleSheets).toHaveLength(1);
  });

  it('regroupe plusieurs modifications en un seul rendu', () => {
    sheets.add('r1', rule('.a')).add('r2', rule('.b'));
    flush();
    expect(replaceSync).toHaveBeenCalledTimes(1);
    expect(lastCss()).toContain('.b');
  });

  it('refuse un id déjà utilisé', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    sheets.add('r1', rule('.a')).add('r1', rule('.b'));
    flush();
    expect(warn).toHaveBeenCalled();
    expect(lastCss()).not.toContain('.b');
  });

  it('push retourne un id généré', () => {
    const id = sheets.push(rule());
    expect(id).toMatch(/^bnum-stylesheet-[0-9a-f]{8}$/);
    flush();
    expect(lastCss()).toContain('.a');
  });

  it('addMultiples ajoute toutes les règles', () => {
    sheets.addMultiples(rule('.a'), rule('.b'), rule('.c'));
    flush();
    const css = lastCss();
    expect(css).toContain('.a');
    expect(css).toContain('.b');
    expect(css).toContain('.c');
  });

  it('remove retire la règle et son listener', () => {
    const r = rule();
    sheets.add('r1', r);
    flush();
    sheets.remove('r1');
    flush();
    expect(lastCss()).toBe('');
    replaceSync.mockClear();
    r.addProperty(new RotomecaCssProperty('margin', '0'));
    flush();
    expect(replaceSync).not.toHaveBeenCalled();
  });

  it('remove d\'un id inconnu est sans effet', () => {
    expect(sheets.remove('zzz')).toBe(sheets);
    flush();
    expect(replaceSync).not.toHaveBeenCalled();
  });

  it('clear vide tout', () => {
    sheets.addMultiples(rule('.a'), rule('.b'));
    flush();
    sheets.clear();
    flush();
    expect(lastCss()).toBe('');
  });

  it('re-rend quand une règle est modifiée', () => {
    const r = rule();
    sheets.add('r1', r);
    flush();
    r.get(0)!.value = 'blue';
    flush();
    expect(lastCss()).toContain('color: blue;');
  });

  it('ne monte la feuille qu\'une fois', () => {
    sheets.add('r1', rule());
    flush();
    sheets.add('r2', rule('.b'));
    flush();
    expect(document.adoptedStyleSheets).toHaveLength(1);
  });
});
