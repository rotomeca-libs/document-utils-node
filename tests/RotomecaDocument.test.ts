import { describe, it, expect } from 'vitest';
import RotomecaDocument from '../src/RotomecaDocument';
import RotomecaMeta from '../src/RotomecaMeta';
import RotomecaScripts from '../src/RotomecaScripts';
import RotomecaCookies from '../src/RotomecaCookies';

describe('RotomecaDocument', () => {
  it('est un singleton', () => {
    expect(RotomecaDocument.Instance).toBe(RotomecaDocument.Instance);
    expect(RotomecaDocument.instance).toBe(RotomecaDocument.Instance);
  });

  it('expose des sous-objets stables', () => {
    const d = RotomecaDocument.Instance;
    expect(d.meta).toBeInstanceOf(RotomecaMeta);
    expect(d.meta).toBe(d.meta);
    expect(d.scripts).toBeInstanceOf(RotomecaScripts);
    expect(d.cookies).toBeInstanceOf(RotomecaCookies);
    expect(d.styleSheets).toBe(d.styleSheets);
  });

  it('expose le document global', () => {
    expect(RotomecaDocument.Instance.document).toBe(document);
  });
});
