import type { QuizQuestion } from './types';

/**
 * Huit scènes, quatre options chacune, une seule bonne réponse.
 * Une illustration de scène par question (format large 2:1), comme le format original.
 */
export const quiz: QuizQuestion[] = [
  {
    id: 'rangee',
    scene: 'Urinoirs alignés, tout au fond du WC',
    prompt: 'Quatre urinoirs, tous libres. Vous en prenez lequel ?',
    art: 'scene-rangee',
    options: [
      { id: 'porte', label: 'Le premier, celui de l’entrée', note: 0 },
      { id: 'deuxieme', label: 'Le deuxième', note: 1 },
      { id: 'troisieme', label: 'Le troisième', note: 2 },
      { id: 'fond', label: 'Le du fond, le plus isolé', note: 3 },
    ],
    answerId: 'fond',
    reveal:
      'Rien ne dit que le premier arrivé est le mieux placé. Au fond, personne ne passe derrière vous et personne ne vous regarde arriver. L’intimité se gagne en marchant.',
  },
  {
    id: 'panne',
    scene: 'Un urinoir barré d’un panneau',
    prompt: 'L’un des urinoirs affiche « en panne ». Les autres sont libres.',
    art: 'scene-panne',
    options: [
      { id: 'panne-quand-me', label: 'Le barré : le panneau ne prouve rien', note: 0 },
      { id: 'suivant', label: 'Le suivant dans la rangée', note: 3 },
      { id: 'attendre', label: 'Attendre la réparation', note: 1 },
      { id: 'demander', label: 'Demander où est le problème', note: 2 },
    ],
    answerId: 'suivant',
    reveal:
      'Un panneau « en panne » posé là a une raison d’être, et cette raison vous concerne. Prendre le suivant coûte trois pas. Insister coûte une histoire.',
  },
  {
    id: 'voisin',
    scene: 'Voisin déjà en place au urinoir central',
    prompt: 'Quelqu’un est déjà en place au milieu. Le reste est libre.',
    art: 'scene-voisin',
    options: [
      { id: 'cote-a-cote', label: 'Juste à côté, pour gagner du temps', note: 0 },
      { id: 'oppose', label: 'Au bout opposé', note: 3 },
      { id: 'attendre-libre', label: 'Attendre qu’il libère le central', note: 1 },
      { id: 'se-tordre', label: 'Se pencher au-dessus du central', note: 0 },
    ],
    answerId: 'oppose',
    reveal:
      'Deux personnes côte à côte, c’est deux personnes qui se regardent. Au bout opposé, personne n’a de vue sur personne. Le temps gagné est le même.',
  },
  {
    id: 'proprete',
    scene: 'Un urinoir propre, un autre entartré',
    prompt: 'L’un est propre, l’autre est entartré et fissuré. Les deux sont libres.',
    art: 'scene-proprete',
    options: [
      { id: 'propre-loin', label: 'Le propre, même plus loin', note: 3 },
      { id: 'sale-pres', label: 'Le sale, parce qu’il est plus proche', note: 0 },
      { id: 'les-deux', label: 'Les deux, au cas où', note: 1 },
      { id: 'renoncer', label: 'Renoncer et rentrer', note: 2 },
    ],
    answerId: 'propre-loin',
    reveal:
      'Éloigner sa main de quelques mètres ne coûte rien. Une fissure entartrée, si. La distance est le moindre des sacrifices.',
  },
  {
    id: 'cabine',
    scene: 'Cabine libre, rangée d’urinoirs négligée',
    prompt: 'La cabine est libre. La rangée d’urinoirs est négligée.',
    art: 'scene-cabine',
    options: [
      { id: 'urinoir-etre', label: 'L’urinoir, par habitude', note: 1 },
      { id: 'cabine', label: 'La cabine', note: 3 },
      { id: 'urinoir-pres', label: 'L’urinoir le plus proche de la cabine', note: 0 },
      { id: 'attendre-cabine', label: 'Attendre que la cabine soit « plus utile »', note: 2 },
    ],
    answerId: 'cabine',
    reveal:
      'Une cabine fermée coûte la même chose qu’un urinoir, offre plus d’intimité et permet de poser quelque chose. L’habitude n’est pas un argument.',
  },
  {
    id: 'file',
    scene: 'Deux personnes attendent près de l’entrée',
    prompt: 'Deux personnes attendent aux urinoirs de l’entrée. Vous arrivez.',
    art: 'scene-file',
    options: [
      { id: 'derriere', label: 'Derrière elles, par politesse', note: 1 },
      { id: 'fond-file', label: 'Aller au fond, où il n’y a personne', note: 3 },
      { id: 'demander-file', label: 'Demander s’il y a de la place au fond', note: 2 },
      { id: 'sortir', label: 'Sortir du WC', note: 0 },
    ],
    answerId: 'fond-file',
    reveal:
      'Faire la queue à trois mètres de trois urinoirs vides n’est pas de la politesse, c’est de l’inertie. Le fond est déjà libre : c’est le seul endroit où personne n’attend.',
  },
  {
    id: 'partition',
    scene: 'Deux urinoirs sans séparation',
    prompt: 'Deux urinoirs collés, sans séparation. Plus loin, il y en a un avec une cloison.',
    art: 'scene-partition',
    options: [
      { id: 'colle', label: 'Celle du milieu, la plus pratique', note: 0 },
      { id: 'cloison', label: 'Celle avec la cloison, plus isolée', note: 3 },
      { id: 'les-deux-partition', label: 'Les deux, en alternant', note: 1 },
      { id: 'cloison-pres', label: 'Celle juste à côté de la cloison', note: 2 },
    ],
    answerId: 'cloison',
    reveal:
      'Une cloison ne règle pas la question de l’hygiène, mais elle règle celle du regard. C’est déjà beaucoup, et c’est gratuit.',
  },
  {
    id: 'nocturne',
    scene: 'WC éclair faiblement, la nuit',
    prompt: 'Vous arrivez la nuit, dans une demi-obscurité. Tous les urinoirs sont libres.',
    art: 'scene-nocturne',
    options: [
      { id: 'obscur-fond', label: 'Le plus sombre, au fond', note: 1 },
      { id: 'clair-pres', label: 'Le mieux éclairé, près de la porte', note: 3 },
      { id: 'tatonner', label: 'Tâter le premier venu', note: 0 },
      { id: 'retenir', label: 'Retenir et remettre au matin', note: 2 },
    ],
    answerId: 'clair-pres',
    reveal:
      'La nuit, l’inconnu coûte plus cher que l’inconfort. Un urinoir mal éclairé, c’est la main qui manque la cible. La porte est plus proche, et la lumière est là.',
  },
];