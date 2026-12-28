import type { QuizQuestion } from '../data/types';
import type { Spot } from '../data/hotspots';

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
  spots: Spot[];
  onAnswer: (optionId: string) => void;
  onNext: () => void;
}): HTMLElement {
  const { question, index, total, answeredId, spots, onAnswer, onNext } = opts;
  const answered = answeredId !== null;
  const wasRight = answeredId === question.answerId;

  const card = el('section', { class: 'card' });

  const progress = el('div', { class: 'progress' });
  const done = index + (answered ? 1 : 0);
  const percent = Math.round((done / total) * 100);
  const fill = el('span');
  fill.style.width = `${(done / total) * 100}%`;
  progress.append(
    el('span', {}, [`${index + 1} / ${total}`]),
    el('div', { class: 'bar', role: 'presentation' }, [fill]),
    el('span', {}, [`${percent} %`]),
  );

  card.append(
    progress,
    el('p', { class: 'scene' }, [question.scene]),
    el('h1', {}, [question.prompt]),
    el('figure', { class: 'scene-art' }, [artwork(question, spots, answered, answeredId, onAnswer)]),
    answered
      ? el('p', { class: 'hint' }, ['La bonne réponse est marquée sur l’image.'])
      : el('p', { class: 'hint' }, ['Cliquez sur l’urinoir visé, directement dans l’image.']),
  );

  card.append(legend(question, answered, answeredId));

  // La zone de reponse n'existe qu'une fois la reponse donnee : pas de cadre vide.
  if (answered) {
    const live = el('div', { class: 'reveal', role: 'status', 'aria-live': 'polite' });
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
    card.append(live);
  }

  return card;
}

/** L'image avec une zone cliquable par urinoir, superposée. */
function artwork(
  question: QuizQuestion,
  spots: Spot[],
  answered: boolean,
  answeredId: string | null,
  onAnswer: (optionId: string) => void,
): HTMLElement {
  const image = el('img', {
    src: artUrl(question.art),
    alt: question.scene,
    width: '1200',
    height: '600',
    loading: 'eager',
  });

  const overlay = el('div', { class: 'hotspots' });
  question.options.forEach((option, position) => {
    const spot = spots[position];
    if (!spot) return;

    const button = el('button', {
      class: 'hotspot',
      type: 'button',
      'aria-label': `${option.label} — urinoir ${position + 1} sur ${question.options.length}`,
      title: option.label,
    });
    button.style.left = `${spot.left}%`;
    button.style.top = `${spot.top}%`;
    button.style.width = `${spot.width}%`;
    button.style.height = `${spot.height}%`;

    // L'image porte deja le numero de chaque urinoir : une pastille n'apparait
    // que sur les deux urinoirs a marquer, la bonne reponse et le mauvais choix.
    const isAnswer = option.id === question.answerId;
    const isMiss = answered && option.id === answeredId && !isAnswer;
    const badge = answered && (isAnswer || isMiss)
      ? el('span', { class: 'hotspot-num', 'aria-hidden': 'true' }, [isAnswer ? '✓' : '✕'])
      : null;
    if (answered) button.disabled = true;
    if (isAnswer) button.classList.add('correct');
    else if (isMiss) button.classList.add('wrong');
    if (!answered) button.addEventListener('click', () => onAnswer(option.id));
    if (badge) button.append(badge);
    overlay.append(button);
  });

  return el('div', { class: 'artwork' }, [image, overlay]);
}

/** Legendre numérotée : relie chaque chiffre de l'image a son libellé. */
function legend(question: QuizQuestion, answered: boolean, answeredId: string | null): HTMLElement {
  const list = el('ol', { class: 'legend' });
  question.options.forEach((option, position) => {
    const item = el('li', {});
    if (answered && option.id === question.answerId) item.classList.add('correct');
    if (answered && option.id === answeredId && option.id !== question.answerId) {
      item.classList.add('wrong');
    }
    item.append(
      el('span', { class: 'legend-num', 'aria-hidden': 'true' }, [`${position + 1}`]),
      el('span', { class: 'legend-label' }, [option.label]),
    );
    list.append(item);
  });
  return list;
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