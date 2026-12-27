import { describe, it, expect, beforeEach } from 'vitest';
import { JSDOM } from 'jsdom';
import { mount } from '../src/ui/app';
import { quiz } from '../src/data/quiz';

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

function text(node: Element | null): string {
  return node?.textContent ?? '';
}

/** Bouton d'option correspondant à un id d'option, via l'illustration de cette option. */
function optionButtonByAnswer(root: HTMLElement, question: (typeof quiz)[number]): HTMLButtonElement {
  const expected = question.options.find((o) => o.id === question.answerId);
  if (!expected) throw new Error('aucune option attendue');
  return optionButton(root, expected.art);
}

/** Bouton d'option pour un id d'option donné. */
function optionButtonFor(root: HTMLElement, question: (typeof quiz)[number], optionId: string): HTMLButtonElement {
  const option = question.options.find((o) => o.id === optionId);
  if (!option) throw new Error(`option ${optionId} inconnue`);
  return optionButton(root, option.art);
}
function optionButton(root: HTMLElement, art: string): HTMLButtonElement {
  const image = root.querySelector(`.option img[src="./illustrations/${art}.png"]`);
  const button = image?.closest('button.option');
  if (!(button instanceof root.ownerDocument.defaultView!.HTMLElement)) {
    throw new Error(`option introuvable pour ${art}`);
  }
  return button as HTMLButtonElement;
}

describe('parcours utilisateur', () => {
  let root: HTMLElement;

  beforeEach(() => {
    ({ root } = setup());
  });

  it('affiche l\'écran d\'intro au départ', () => {
    mount(root);
    expect(text(root.querySelector('h1'))).toContain('Le Bon Choix');
    expect(root.querySelectorAll('.option')).toHaveLength(0);
  });

  it('passe aux options au clic sur Commencer', () => {
    mount(root);
    click(root.querySelector('.btn'));
    expect(root.querySelectorAll('.option').length).toBe(quiz[0]!.options.length);
  });

  it('révèle la bonne réponse et le commentaire après un clic', () => {
    mount(root);
    click(root.querySelector('.btn'));
    const question = quiz[0]!;
    const wrong = question.options.find((o) => o.id !== question.answerId)!;
    click(optionButtonFor(root, question, wrong.id));

    expect(root.querySelector('.option.correct')).not.toBeNull();
    expect(root.querySelector('.option.wrong')).not.toBeNull();
    expect(text(root.querySelector('.reveal'))).toContain(question.reveal);
  });

  it('désactive les options après réponse', () => {
    mount(root);
    click(root.querySelector('.btn'));
    click(root.querySelector('.option'));
    const buttons = [...root.querySelectorAll('.option')] as HTMLButtonElement[];
    expect(buttons.every((b) => b.disabled)).toBe(true);
  });

  it('affiche le résultat après la dernière question', () => {
    mount(root);
    click(root.querySelector('.btn'));
    for (const question of quiz) {
      click(optionButtonByAnswer(root, question));
      click(root.querySelector('.reveal .btn'));
    }
    expect(text(root.querySelector('.score'))).toContain(String(quiz.length));
    expect(root.querySelector('.recap')).not.toBeNull();
  });

  it('refait le quiz depuis le résultat', () => {
    mount(root);
    click(root.querySelector('.btn'));
    for (const question of quiz) {
      click(optionButtonByAnswer(root, question));
      click(root.querySelector('.reveal .btn'));
    }
    const replay = [...root.querySelectorAll('.btn')].find((b) => text(b) === 'Rejouer');
    click(replay);
    expect(text(root.querySelector('h1'))).toContain('Le Bon Choix');
    expect(root.querySelectorAll('.option').length).toBe(0);
  });

  it('chaque option pointe vers une illustration existante', () => {
    mount(root);
    click(root.querySelector('.btn'));
    const images = [...root.querySelectorAll('.option img')] as HTMLImageElement[];
    expect(images.length).toBe(quiz[0]!.options.length);
    for (const img of images) {
      expect(img.getAttribute('src')).toMatch(/^\.\/illustrations\/.+\.png$/);
    }
  });
});