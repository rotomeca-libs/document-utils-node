import { describe, it, expect, beforeEach } from 'vitest';
import RotomecaCookies from '../src/RotomecaCookies';

describe('RotomecaCookies', () => {
  const cookies = new RotomecaCookies();

  beforeEach(() => {
    window.happyDOM.setURL('https://example.com/');
    for (const c of document.cookie.split(';')) {
      const name = c.split('=')[0].trim();
      if (name) document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    }
  });

  it('get retourne null si absent', () => {
    expect(cookies.get('nope')).toBeNull();
  });

  it('set puis get', () => {
    cookies.set('a', 'b');
    expect(cookies.get('a')).toBe('b');
  });

  it('encode et décode les valeurs', () => {
    cookies.set('a', 'x y;z=é');
    expect(cookies.get('a')).toBe('x y;z=é');
  });

  it('supporte days', () => {
    cookies.set('a', 'b', { days: 1 });
    expect(cookies.get('a')).toBe('b');
  });

  it('delete supprime le cookie', () => {
    cookies.set('a', 'b');
    cookies.delete('a');
    expect(cookies.get('a')).toBeNull();
  });

  it('construit la chaîne avec les options', () => {
    const writes: string[] = [];
    Object.defineProperty(document, 'cookie', {
      configurable: true,
      get: () => '',
      set: (v: string) => writes.push(v),
    });
    try {
      cookies.set('n', 'v', { path: '/p', secure: false, sameSite: 'Strict' });
      cookies.set('n', 'v');
    } finally {
      delete (document as any).cookie;
    }
    expect(writes[0]).toBe('n=v; path=/p; SameSite=Strict');
    expect(writes[1]).toBe('n=v; path=/; SameSite=Lax; Secure');
  });
});
