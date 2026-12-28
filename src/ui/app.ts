import { quiz } from '../data/quiz';
import { hotspots } from '../data/hotspots';
import { createGame } from '../game';
import { buildProfile, parseSharedState, scorePercent } from '../scoring';
import { introScreen, questionScreen, resultScreen } from './screens';

export function mount(root: HTMLElement): void {
  const game = createGame(quiz);

  // Un lien partage ouvre directement le resultat, sans rejouer le parcours.
  const shared = parseSharedState(window.location.hash);
  if (shared) game.restore(shared);

  function render(): void {
    root.replaceChildren();
    const state = game.state;

    if (state.screen === 'intro') {
      root.className = 'is-intro';
      root.append(introScreen({ count: quiz.length, onStart: () => { game.start(); render(); } }));
      return;
    }

    root.className = '';

    if (state.screen === 'question') {
      const question = game.current;
      if (!question) {
        game.state.screen = 'result';
        render();
        return;
      }
      root.append(
        questionScreen({
          question,
          index: state.index,
          total: quiz.length,
          answeredId: state.answeredId,
          spots: hotspots[question.art] ?? [],
          onAnswer: (optionId) => { game.answer(optionId); render(); },
          onNext: () => { game.next(); render(); },
        }),
      );
      return;
    }

    const recap = quiz.map((question, index) => {
      const chosenPosition = state.choices[index];
      const chosen = chosenPosition === undefined ? null : question.options[chosenPosition];
      const expected = question.options.find((option) => option.id === question.answerId);
      return {
        scene: question.scene,
        right: chosen?.id === question.answerId,
        chosen: chosen?.label ?? '—',
        expected: expected?.label ?? '—',
      };
    });

    root.append(
      resultScreen({
        score: state.score,
        total: quiz.length,
        percent: scorePercent(state.score, quiz.length),
        ...buildProfile(state.score, quiz.length),
        recap,
        onRestart: () => { game.reset(); render(); },
        onShare: () => share(game.shareHash()),
      }),
    );
  }

  render();
}

async function share(hash: string): Promise<void> {
  const url = `${window.location.origin}${window.location.pathname}${hash}`;
  try {
    await navigator.clipboard.writeText(url);
  } catch {
    window.location.hash = hash;
  }
}