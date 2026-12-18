import { describe, it, expect, beforeEach } from 'vitest';
import RotomecaMeta from '../src/RotomecaMeta';

describe('RotomecaMeta', () => {
  const meta = new RotomecaMeta();
  beforeEach(() => {
    document.head.innerHTML = '';
    document.title = '';
  });

  it('title get/set', () => {
    meta.title = 'Hello';
    expect(document.title).toBe('Hello');
    expect(meta.title).toBe('Hello');
  });

  it('setDescription crée puis met à jour une seule balise', () => {
    expect(meta.setDescription('a')).toBe(meta);
    meta.setDescription('b');
    const tags = document.head.querySelectorAll('meta[name="description"]');
    expect(tags).toHaveLength(1);
    expect(tags[0].getAttribute('content')).toBe('b');
  });

  it('setOgTag préfixe og:', () => {
    meta.setOgTag('image', 'x.png').setOgTag('image', 'y.png');
    const tags = document.head.querySelectorAll('meta[property="og:image"]');
    expect(tags).toHaveLength(1);
    expect(tags[0].getAttribute('content')).toBe('y.png');
  });
});
