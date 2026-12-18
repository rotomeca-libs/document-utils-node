import { describe, it, expect, vi } from 'vitest';
import RotomecaCssProperty from '../src/RotomecaCssProperty';

describe('RotomecaCssProperty', () => {
  it('expose les valeurs du constructeur', () => {
    const p = new RotomecaCssProperty('color', 'red');
    expect(p.name).toBe('color');
    expect(p.value).toBe('red');
    expect(p.important).toBe(false);
  });

  it('toString gère !important', () => {
    expect(new RotomecaCssProperty('color', 'red').toString()).toBe('color: red;');
    expect(new RotomecaCssProperty('color', 'red', true).toString()).toBe(
      'color: red !important;',
    );
  });

  it.each([
    ['value', 'blue'],
    ['name', 'background'],
    ['important', true],
  ] as const)('notifie lors du changement de %s', (key, val) => {
    const p = new RotomecaCssProperty('color', 'red');
    const spy = vi.fn();
    p.event.push(spy);
    (p as any)[key] = val;
    expect((p as any)[key]).toBe(val);
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('ne notifie pas si la valeur est identique', () => {
    const p = new RotomecaCssProperty('color', 'red');
    const spy = vi.fn();
    p.event.push(spy);
    p.value = 'red';
    p.name = 'color';
    p.important = false;
    expect(spy).not.toHaveBeenCalled();
  });

  it('ne plante pas sans listener', () => {
    const p = new RotomecaCssProperty('a', 'b');
    expect(() => (p.value = 'c')).not.toThrow();
  });
});
