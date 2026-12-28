import { describe, it, expect } from 'vitest';
import { createGame } from '../src/game';
import { quiz } from '../src/data/quiz';

const total = quiz.length;

describe('createGame', () => {
  it('démarre sur la première question', () => {
    const game = createGame(quiz);
    expect(game.state.screen).toBe('intro');
    expect(game.state.index).toBe(0);
  });

  it('passe de l\'intro à la première question', () => {
    const game = createGame(quiz);
    game.start();
    expect(game.state.screen).toBe('question');
    expect(game.state.index).toBe(0);
  });

  it('incrémente le score quand la bonne réponse est choisie', () => {
    const game = createGame(quiz);
    game.start();
    const question = quiz[0]!;
    game.answer(question.answerId);
    expect(game.state.score).toBe(1);
  });

  it('ne change pas le score sur une mauvaise réponse', () => {
    const game = createGame(quiz);
    game.start();
    const question = quiz[0]!;
    const wrong = question.options.find((o) => o.id !== question.answerId)!;
    game.answer(wrong.id);
    expect(game.state.score).toBe(0);
  });

  it('ignore un second clic sur la même question', () => {
    const game = createGame(quiz);
    game.start();
    const question = quiz[0]!;
    game.answer(question.answerId);
    const scoreAfterFirst = game.state.score;
    game.answer(question.answerId);
    expect(game.state.score).toBe(scoreAfterFirst);
  });

  it('ignore une réponse qui n\'appartient pas à la question', () => {
    const game = createGame(quiz);
    game.start();
    game.answer('id-inexistant');
    expect(game.state.score).toBe(0);
    expect(game.state.answeredId).toBeNull();
  });

  it('avance à la question suivante', () => {
    const game = createGame(quiz);
    game.start();
    game.answer(quiz[0]!.answerId);
    game.next();
    expect(game.state.index).toBe(1);
    expect(game.state.answeredId).toBeNull();
  });

  it('affiche le résultat après la dernière question', () => {
    const game = createGame(quiz);
    game.start();
    for (let i = 0; i < total; i += 1) {
      game.answer(quiz[i]!.answerId);
      game.next();
    }
    expect(game.state.screen).toBe('result');
    expect(game.state.score).toBe(total);
  });

  it('mémorise les réponses pour le partage', () => {
    const game = createGame(quiz);
    game.start();

    const first = quiz[0]!;
    const second = quiz[1]!;
    const wrongIndex = second.options.findIndex((o) => o.id !== second.answerId);

    game.answer(first.answerId);
    game.next();
    game.answer(second.options[wrongIndex]!.id);

    // positions attendues, calculées depuis le contenu plutôt que codées en dur
    const expected = [
      first.options.findIndex((o) => o.id === first.answerId),
      wrongIndex,
    ];
    expect(game.state.choices).toEqual(expected);
  });

  it('reset revient à l\'intro', () => {
    const game = createGame(quiz);
    game.start();
    game.answer(quiz[0]!.answerId);
    game.reset();
    expect(game.state.screen).toBe('intro');
    expect(game.state.score).toBe(0);
    expect(game.state.choices).toEqual([]);
  });

  it('ne plante pas sur un quiz vide', () => {
    const game = createGame([]);
    game.start();
    expect(game.state.screen).toBe('result');
  });

  it('restaure un parcours partage, score compris', () => {
    const game = createGame(quiz);
    const choices = quiz.map((q) => q.options.findIndex((o) => o.id === q.answerId));
    game.restore(choices);
    expect(game.state.screen).toBe('result');
    expect(game.state.score).toBe(total);
    expect(game.state.choices).toEqual(choices);
  });

  it('recalcule le score a la restauration, pas dans le lien', () => {
    const game = createGame(quiz);
    const choices = quiz.map((_, i) => (i === 0 ? 0 : 1));
    game.restore(choices);
    // Le score doit correspondre aux vraies reponses, quel que soit le lien.
    const attendu = choices.reduce<number>((sum, position, index) => {
      const question = quiz[index]!;
      return question.options[position]?.id === question.answerId ? sum + 1 : sum;
    }, 0);
    expect(game.state.score).toBe(attendu);
  });

  it('ignore un parcours partage dont la longueur ne correspond pas', () => {
    const game = createGame(quiz);
    game.restore([0, 1]);
    expect(game.state.screen).toBe('intro');
    expect(game.state.choices).toEqual([]);
  });
});