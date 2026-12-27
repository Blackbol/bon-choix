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
    game.answer(quiz[0]!.answerId);
    game.next();
    game.answer(quiz[1]!.options.find((o) => o.id !== quiz[1]!.answerId)!.id);
    expect(game.state.choices).toEqual([0, 1]);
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
});