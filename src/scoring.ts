export interface Profile {
  title: string;
  blurb: string;
}

const PROFILES: Array<{ minPercent: number; title: string; blurb: string }> = [
  {
    minPercent: 90,
    title: 'File magistrate',
    blurb: 'Vous tranchez en une seconde et vous avez rarement tort. Redoutez les gens qui hésitent : ils vous rendent nerveux.',
  },
  {
    minPercent: 70,
    title: 'Bon orienteur',
    blurb: 'Vous voyez juste la majorité du temps. Une ou deux décisions vous échappent, mais rien de grave.',
  },
  {
    minPercent: 45,
    title: 'Ça passe',
    blurb: 'Vous alternez entre l\'intuition et le doute. Le résultat serait meilleur si vous vous arrêtiez une seconde de plus.',
  },
  {
    minPercent: 0,
    title: 'À refaire',
    blurb: 'Vous avez pris des chemins compliqués là où un chemin simple existait. Relisez les commentaires, ce n\'est pas grave.',
  },
];

function clampScore(score: number, total: number): number {
  if (total <= 0) return 0;
  if (!Number.isFinite(score)) return 0;
  return Math.min(Math.max(Math.trunc(score), 0), total);
}

export function scorePercent(score: number, total: number): number {
  if (total <= 0) return 0;
  const percent = (clampScore(score, total) / total) * 100;
  return Math.round(percent);
}

export function buildProfile(score: number, total: number): Profile {
  const percent = scorePercent(score, total);
  const match = PROFILES.find((profile) => percent >= profile.minPercent);
  return match ? { title: match.title, blurb: match.blurb } : { title: PROFILES[PROFILES.length - 1]!.title, blurb: PROFILES[PROFILES.length - 1]!.blurb };
}

export function parseSharedState(hash: string): number[] | null {
  const match = /^#r=([0-9]+)$/.exec(hash);
  if (!match) return null;
  const digits = match[1]!;
  if (digits.length === 0) return null;
  const choices: number[] = [];
  for (const char of digits) {
    const value = Number(char);
    if (value < 0 || value > 3) return null;
    choices.push(value);
  }
  return choices;
}