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

/** Bouton d'option repéré par son libellé. */
function optionButton(root: HTMLElement, label: string): HTMLButtonElement {
  const button = [...root.querySelectorAll('button.option')].find((b) =>
    text(b).includes(label),
  );
  if (!button) throw new Error(`option introuvable: ${label}`);
  return button as HTMLButtonElement;
}

function optionButtonFor(root: HTMLElement, question: (typeof quiz)[number], optionId: string): HTMLButtonElement {
  const option = question.options.find((o) => o.id === optionId);
  if (!option) throw new Error(`option ${optionId} inconnue`);
  return optionButton(root, option.label);
}

function optionButtonByAnswer(root: HTMLElement, question: (typeof quiz)[number]): HTMLButtonElement {
  const expected = question.options.find((o) => o.id === question.answerId);
  if (!expected) throw new Error('aucune option attendue');
  return optionButton(root, expected.label);
}

describe('parcours utilisateur', () => {
  let root: HTMLElement;

  beforeEach(() => {
    ({ root } = setup());
  });

  it("affiche l'écran d'intro au départ", () => {
    mount(root);
    expect(text(root.querySelector('h1')).toLowerCase()).toContain('urinoir');
    expect(root.querySelectorAll('.option')).toHaveLength(0);
  });

  it('passe aux options au clic sur Commencer', () => {
    mount(root);
    click(root.querySelector('.btn'));
    expect(root.querySelectorAll('.option').length).toBe(quiz[0]!.options.length);
  });

  it('affiche une seule illustration de scène par question', () => {
    mount(root);
    click(root.querySelector('.btn'));
    const images = [...root.querySelectorAll('.scene-art img')] as HTMLImageElement[];
    expect(images).toHaveLength(1);
    expect(images[0]!.getAttribute('src')).toBe(`./illustrations/${quiz[0]!.art}.png`);
    expect(root.querySelectorAll('.option img')).toHaveLength(0);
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
    expect(root.querySelectorAll('.option').length).toBe(0);
  });

  it('chaque question pointe vers sa propre illustration', () => {
    mount(root);
    click(root.querySelector('.btn'));
    for (const question of quiz) {
      const img = root.querySelector('.scene-art img') as HTMLImageElement | null;
      expect(img?.getAttribute('src')).toBe(`./illustrations/${question.art}.png`);
      click(optionButtonByAnswer(root, question));
      const next = root.querySelector('.reveal .btn');
      if (next) click(next);
    }
  });
});