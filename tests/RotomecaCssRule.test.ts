import { describe, it, expect, vi } from 'vitest';
import RotomecaCssRule from '../src/RotomecaCssRule';
import RotomecaCssProperty from '../src/RotomecaCssProperty';

describe('RotomecaCssRule', () => {
  it('génère le CSS', () => {
    const rule = new RotomecaCssRule(
      '.a',
      new RotomecaCssProperty('color', 'red'),
      new RotomecaCssProperty('margin', '0', true),
    );
    expect(rule.selectorText).toBe('.a');
    expect(rule.toString()).toBe('.a {\n  color: red;\n  margin: 0 !important;\n}');
  });

  it('get retourne la propriété par index', () => {
    const p = new RotomecaCssProperty('color', 'red');
    const rule = new RotomecaCssRule('.a', p);
    expect(rule.get(0)).toBe(p);
    expect(rule.get(5)).toBeUndefined();
  });

  it('addProperty ajoute, chaîne et notifie', () => {
    const rule = new RotomecaCssRule('.a');
    const spy = vi.fn();
    rule.onUpdate.add('k', spy);
    const res = rule.addProperty(new RotomecaCssProperty('color', 'red'));
    expect(res).toBe(rule);
    expect(rule.toString()).toContain('color: red;');
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('notifie quand une propriété change', () => {
    const p = new RotomecaCssProperty('color', 'red');
    const rule = new RotomecaCssRule('.a', p);
    const spy = vi.fn();
    rule.onUpdate.add('k', spy);
    p.value = 'blue';
    expect(spy).toHaveBeenCalledTimes(1);
    expect(rule.toString()).toContain('color: blue;');
  });

  it('removeProperty retire la première occurrence par défaut', () => {
    const rule = new RotomecaCssRule(
      '.a',
      new RotomecaCssProperty('color', 'red'),
      new RotomecaCssProperty('color', 'blue'),
    );
    rule.removeProperty('color');
    expect(rule.toString()).toBe('.a {\n  color: blue;\n}');
  });

  it('removeProperty all retire toutes les occurrences', () => {
    const rule = new RotomecaCssRule(
      '.a',
      new RotomecaCssProperty('color', 'red'),
      new RotomecaCssProperty('color', 'blue'),
      new RotomecaCssProperty('margin', '0'),
    );
    const spy = vi.fn();
    rule.onUpdate.add('k', spy);
    expect(rule.removeProperty('color', { all: true })).toBe(rule);
    expect(rule.toString()).toBe('.a {\n  margin: 0;\n}');
    expect(spy).toHaveBeenCalled();
  });
});
