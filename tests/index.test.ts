import { describe, it, expect } from 'vitest';
import Default, { RotomecaDocument, RotomecaCssRule, RotomecaCssProperty } from '../index';

describe('index', () => {
  it('exporte l\'API publique', () => {
    expect(Default).toBe(RotomecaDocument);
    expect(RotomecaCssRule).toBeTypeOf('function');
    expect(RotomecaCssProperty).toBeTypeOf('function');
  });
});
