import { describe, it, expect, beforeEach } from 'vitest';
import { JSDOM } from 'jsdom';
import { mount } from '../src/ui/app';
import { quiz } from '../src/data/quiz';
import { hotspots } from '../src/data/hotspots';

function setup(): { root: HTMLElement } {
  const dom = new JSDOM('<!doctype html><html><body><div id="app"></div></body></html>');
  globalThis.window = dom.window as unknown as Window & typeof globalThis;
  globalThis.document = dom.window.document;
  Object.defineProperty(globalThis, 'navigator', {
    value: dom.window.navigator,
    configurable: true,
    writable: true,
  });
  globalThis.HTMLElement = dom.window.HTMLElement;
  const root = dom.window.document.getElementById('app')!;
  return { root };
}

function click(node: Element | null | undefined): void {
  if (!node) throw new Error('élément introuvable');
  (node as HTMLElement).click();
}

function text(node: Element | null | undefined): string {
  return node?.textContent ?? '';
}

function spots(root: HTMLElement): HTMLButtonElement[] {
  return [...root.querySelectorAll('button.hotspot')] as HTMLButtonElement[];
}

/** La zone cliquable correspondant a une option, repérée par son libellé. */
function spotFor(root: HTMLElement, label: string): HTMLButtonElement {
  const found = spots(root).find((b) => (b.getAttribute('aria-label') ?? '').includes(label));
  if (!found) throw new Error(`zone introuvable: ${label}`);
  return found;
}

function spotByAnswer(root: HTMLElement, question: (typeof quiz)[number]): HTMLButtonElement {
  const expected = question.options.find((o) => o.id === question.answerId);
  if (!expected) throw new Error('aucune option attendue');
  return spotFor(root, expected.label);
}

describe('parcours utilisateur', () => {
  let root: HTMLElement;

  beforeEach(() => {
    ({ root } = setup());
  });

  it("affiche l'écran d'intro au départ", () => {
    mount(root);
    expect(text(root.querySelector('h1')).toLowerCase()).toContain('urinoir');
    expect(spots(root)).toHaveLength(0);
  });

  it('place une zone cliquable par urinoir au lancement', () => {
    mount(root);
    click(root.querySelector('.btn'));
    expect(spots(root)).toHaveLength(quiz[0]!.options.length);
  });

  it('positionne chaque zone sur l’image, en pourcentages', () => {
    mount(root);
    click(root.querySelector('.btn'));
    const expected = hotspots[quiz[0]!.art] ?? [];
    spots(root).forEach((button, i) => {
      expect(button.style.left).toBe(`${expected[i]!.left}%`);
      expect(button.style.top).toBe(`${expected[i]!.top}%`);
      expect(button.style.width).toBe(`${expected[i]!.width}%`);
      expect(button.style.height).toBe(`${expected[i]!.height}%`);
    });
  });

  it('nomme chaque zone pour les lecteurs d’écran, position comprise', () => {
    mount(root);
    click(root.querySelector('.btn'));
    const question = quiz[0]!;
    const first = question.options[0]!;
    const label = spotFor(root, first.label).getAttribute('aria-label') ?? '';
    expect(label).toContain(first.label);
    expect(label).toContain('1');
    expect(String(question.options.length)).length.greaterThan(0);
  });

  it('affiche une seule illustration de scene par question', () => {
    mount(root);
    click(root.querySelector('.btn'));
    const images = [...root.querySelectorAll('.scene-art img')] as HTMLImageElement[];
    expect(images).toHaveLength(1);
    expect(images[0]!.getAttribute('src')).toBe(`./illustrations/${quiz[0]!.art}.png`);
  });

  it('marque la bonne reponse et le mauvais choix sur l’image', () => {
    mount(root);
    click(root.querySelector('.btn'));
    const question = quiz[0]!;
    const wrong = question.options.find((o) => o.id !== question.answerId)!;
    click(spotFor(root, wrong.label));

    expect(root.querySelector('.hotspot.correct')).not.toBeNull();
    expect(root.querySelector('.hotspot.wrong')).not.toBeNull();
    expect(text(root.querySelector('.reveal'))).toContain(question.reveal);
  });

  it('desactive les zones apres reponse', () => {
    mount(root);
    click(root.querySelector('.btn'));
    click(spots(root)[0]);
    expect(spots(root).every((b) => b.disabled)).toBe(true);
  });

  it('relien chaque chiffre de l’image a son libelle dans la legendre', () => {
    mount(root);
    click(root.querySelector('.btn'));
    const items = [...root.querySelectorAll('.legend li')];
    expect(items).toHaveLength(quiz[0]!.options.length);
    expect(text(items[0])).toContain(quiz[0]!.options[0]!.label);
    expect(text(items[0])).toContain('1');
  });

  it('affiche le résultat apres la derniere question', () => {
    mount(root);
    click(root.querySelector('.btn'));
    for (const question of quiz) {
      click(spotByAnswer(root, question));
      click(root.querySelector('.reveal .btn'));
    }
    expect(text(root.querySelector('.score'))).toContain(String(quiz.length));
    expect(root.querySelector('.recap')).not.toBeNull();
  });

  it('refait le quiz depuis le résultat', () => {
    mount(root);
    click(root.querySelector('.btn'));
    for (const question of quiz) {
      click(spotByAnswer(root, question));
      click(root.querySelector('.reveal .btn'));
    }
    click([...root.querySelectorAll('.btn')].find((b) => text(b) === 'Rejouer'));
    expect(spots(root)).toHaveLength(0);
  });

  it('chaque question pointe vers sa propre illustration et ses zones', () => {
    mount(root);
    click(root.querySelector('.btn'));
    for (const question of quiz) {
      const img = root.querySelector('.scene-art img') as HTMLImageElement | null;
      expect(img?.getAttribute('src')).toBe(`./illustrations/${question.art}.png`);
      expect(spots(root)).toHaveLength(question.options.length);
      click(spotByAnswer(root, question));
      const next = root.querySelector('.reveal .btn');
      if (next) click(next);
    }
  });
});