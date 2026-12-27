import type { QuizQuestion } from '../data/types';

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attributes: Record<string, string> = {},
  children: Array<Node | string> = [],
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attributes)) {
    node.setAttribute(key, value);
  }
  for (const child of children) {
    node.append(child);
  }
  return node;
}

export function artUrl(art: string): string {
  return `./illustrations/${encodeURIComponent(art)}.png`;
}

export function introScreen(opts: {
  onStart: () => void;
  count: number;
}): HTMLElement {
  const card = el('section', { class: 'card' });
  card.append(
    el('p', { class: 'scene' }, ['Quiz d’étiquette']),
    el('h1', {}, ['Quel urinoir prendre ?']),
    el('p', { class: 'lede' }, [
      `${opts.count} scènes de WC. Quatre options chacune. Une seule est la bonne — et souvent la raison est moins évidente qu'on croit.`,
    ]),
  );
  const start = el('button', { class: 'btn', type: 'button' }, ['Commencer']);
  start.addEventListener('click', opts.onStart);
  const actions = el('div', { class: 'actions' }, [start]);
  card.append(actions);
  return card;
}

export function questionScreen(opts: {
  question: QuizQuestion;
  index: number;
  total: number;
  answeredId: string | null;
  onAnswer: (optionId: string) => void;
  onNext: () => void;
}): HTMLElement {
  const { question, index, total, answeredId, onAnswer, onNext } = opts;
  const answered = answeredId !== null;
  const wasRight = answeredId === question.answerId;

  const card = el('section', { class: 'card' });

  const progress = el('div', { class: 'progress' });
  const fill = el('span');
  fill.style.width = `${((index + (answered ? 1 : 0)) / total) * 100}%`;
  progress.append(
    el('span', {}, [`${index + 1} / ${total}`]),
    el('div', { class: 'bar', role: 'presentation' }, [fill]),
    el('span', {}, [`${Math.round((index / total) * 100)} %`]),
  );

  card.append(
    progress,
    el('p', { class: 'scene' }, [question.scene]),
    el('h1', {}, [question.prompt]),
    el('figure', { class: 'scene-art' }, [
      el('img', {
        src: artUrl(question.art),
        alt: question.scene,
        width: '1200',
        height: '600',
        loading: index === 0 ? 'eager' : 'lazy',
      }),
    ]),
  );

  const list = el('ul', { class: 'options' });
  for (const option of question.options) {
    const button = el('button', { class: 'option', type: 'button' });
    button.append(el('span', { class: 'label' }, [option.label]));

    if (answered) {
      button.disabled = true;
      if (option.id === question.answerId) {
        button.classList.add('correct');
        button.append(el('span', { class: 'mark', 'aria-hidden': 'true' }, ['✓']));
      } else if (option.id === answeredId) {
        button.classList.add('wrong');
        button.append(el('span', { class: 'mark', 'aria-hidden': 'true' }, ['✕']));
      }
    } else {
      button.addEventListener('click', () => onAnswer(option.id));
    }
    list.append(el('li', {}, [button]));
  }

  card.append(list);

  const live = el('div', { class: 'reveal', role: 'status', 'aria-live': 'polite' });
  if (answered) {
    live.append(
      el('p', { class: `verdict ${wasRight ? 'good' : 'bad'}` }, [
        wasRight ? 'Bon choix.' : 'Raté.',
      ]),
      el('p', {}, [question.reveal]),
    );
    const next = el('button', { class: 'btn', type: 'button' }, [
      index === total - 1 ? 'Voir le résultat' : 'Question suivante',
    ]);
    next.addEventListener('click', onNext);
    live.append(el('div', { class: 'actions' }, [next]));
  }
  card.append(live);

  return card;
}

export function resultScreen(opts: {
  score: number;
  total: number;
  title: string;
  blurb: string;
  percent: number;
  recap: Array<{ scene: string; right: boolean; chosen: string; expected: string }>;
  onRestart: () => void;
  onShare: () => void;
}): HTMLElement {
  const { score, total, title, blurb, percent, recap, onRestart, onShare } = opts;

  const card = el('section', { class: 'card' });
  card.append(
    el('p', { class: 'scene' }, ['Résultat']),
    el('p', { class: 'score' }, [
      `${score}`,
      el('small', {}, [` / ${total} — ${percent} %`]),
    ]),
    el('h1', {}, [title]),
    el('p', { class: 'lede' }, [blurb]),
  );

  if (recap.length > 0) {
    const list = el('ul', { class: 'recap' });
    for (const item of recap) {
      list.append(
        el(
          'li',
          {},
          [
            el('span', { class: `dot ${item.right ? 'good' : 'bad'}` }, [item.right ? '✓' : '✕']),
            el('span', {}, [
              item.right
                ? `${item.scene} — bon choix.`
                : `${item.scene} — vous avez choisi « ${item.chosen} », la bonne réponse était « ${item.expected} ».`,
            ]),
          ],
        ),
      );
    }
    card.append(list);
  }

  const restart = el('button', { class: 'btn', type: 'button' }, ['Rejouer']);
  restart.addEventListener('click', onRestart);
  const share = el('button', { class: 'btn ghost', type: 'button' }, ['Copier le lien']);
  share.addEventListener('click', onShare);
  const toast = el('p', { class: 'toast', role: 'status', 'aria-live': 'polite' });

  share.addEventListener('click', () => {
    toast.textContent = 'Lien copié.';
  });

  card.append(el('div', { class: 'actions' }, [restart, share]), toast);
  return card;
}