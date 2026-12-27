/** Types du script de rendu, pour que les tests TypeScript puissent l'importer. */

export function renderIllustration(svg: string): Promise<Buffer>;
export function renderAll(
  definitions: Record<string, string>,
): Promise<Record<string, Buffer>>;