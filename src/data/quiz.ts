import type { QuizQuestion } from './types';

/**
 * Huit scènes, quatre options chacune, une seule bonne réponse.
 * Les options sont données dans l'ordre gauche → droite de la scène :
 * l'option i correspond à la ième zone cliquable de l'illustration.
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
      'Rien ne dit que le premier de la rangée soit le mieux placé. Au fond, personne ne passe derrière vous et personne ne vous regarde arriver. L’intimité se gagne en marchant.',
  },
  {
    id: 'panne',
    scene: 'Un urinoir barré d’un panneau',
    prompt: 'L’un des urinoirs affiche « en panne ». Lequel prenez-vous ?',
    art: 'scene-panne',
    options: [
      { id: 'barre', label: 'Le barré « en panne »', note: 0 },
      { id: 'suivant', label: 'Le suivant dans la rangée', note: 3 },
      { id: 'loin', label: 'Plus loin dans la rangée', note: 2 },
      { id: 'fond', label: 'Le du fond', note: 1 },
    ],
    answerId: 'suivant',
    reveal:
      'Un panneau « en panne » a une raison, et cette raison vous concerne. Prendre le suivant coûte trois pas. Insister coûte une histoire.',
  },
  {
    id: 'voisin',
    scene: 'Voisin déjà en place au deuxième urinoir',
    prompt: 'Quelqu’un est déjà en place. Lequel choisissez-vous ?',
    art: 'scene-voisin',
    options: [
      { id: 'pres-porte', label: 'Le tout près de la porte', note: 2 },
      { id: 'cote-a-cote', label: 'Juste à côté du voisin', note: 0 },
      { id: 'autre-cote', label: 'De l’autre côté du voisin', note: 1 },
      { id: 'oppose', label: 'Au bout opposé', note: 3 },
    ],
    answerId: 'oppose',
    reveal:
      'Deux personnes côte à côte, c’est deux personnes qui se regardent. Au bout opposé, personne n’a de vue sur personne. Le temps gagné est le même.',
  },
  {
    id: 'proprete',
    scene: 'Un urinoir fissuré, un autre entartré',
    prompt: 'Les quatre sont libres, dans des états différents. Lequel ?',
    art: 'scene-proprete',
    options: [
      { id: 'fissure', label: 'Le fissuré, le plus proche', note: 0 },
      { id: 'propre-pres', label: 'Le propre, à portée de main', note: 2 },
      { id: 'entartre', label: 'L’entartré', note: 1 },
      { id: 'propre-loin', label: 'Le propre, tout au fond', note: 3 },
    ],
    answerId: 'propre-loin',
    reveal:
      'Éloigner sa main de quelques mètres ne coûte rien. Une fissure entartrée, si. La distance est le moindre des sacrifices.',
  },
  {
    id: 'cabine',
    scene: 'Cabine libre, rangée d’urinoirs délabrés',
    prompt: 'La cabine est libre. La rangée est dans cet état. Que prenez-vous ?',
    art: 'scene-cabine',
    options: [
      { id: 'cabine', label: 'La cabine', note: 3 },
      { id: 'urinoir-proche', label: 'L’urinoir le plus proche', note: 1 },
      { id: 'urinoir-milieu', label: 'L’urinoir du milieu', note: 0 },
      { id: 'urinoir-fond', label: 'L’urinoir du fond', note: 2 },
    ],
    answerId: 'cabine',
    reveal:
      'Une cabine fermée coûte le même chose qu’un urinoir, offre plus d’intimité et permet de poser quelque chose. L’habitude n’est pas un argument.',
  },
  {
    id: 'file',
    scene: 'Deux personnes attendent près de l’entrée',
    prompt: 'Deux personnes attendent aux urinoirs de l’entrée. Lequel ?',
    art: 'scene-file',
    options: [
      { id: 'occupe', label: 'L’urinoir déjà occupé', note: 0 },
      { id: 'derriere', label: 'Derrière la première en attente', note: 1 },
      { id: 'libre-pres', label: 'Le libre juste après', note: 2 },
      { id: 'fond', label: 'Le du fond, où il n’y a personne', note: 3 },
    ],
    answerId: 'fond',
    reveal:
      'Faire la queue à trois mètres de trois urinoirs vides n’est pas de la politesse, c’est de l’inertie. Le fond est libre : le seul endroit où personne n’attend.',
  },
  {
    id: 'partition',
    scene: 'Deux urinoirs collés, plus loin une cloison',
    prompt: 'Deux urinoirs collés sans séparation. Plus loin, il en est un isolé. Lequel ?',
    art: 'scene-partition',
    options: [
      { id: 'colle-gauche', label: 'Celui de gauche, collé', note: 0 },
      { id: 'colle-droite', label: 'Celui de droite, collé', note: 1 },
      { id: 'cloison', label: 'Celui avec la cloison', note: 2 },
      { id: 'isole', label: 'L’isolé, tout au fond', note: 3 },
    ],
    answerId: 'isole',
    reveal:
      'Une cloison ne règle pas la question de l’hygiène, mais elle règle celle du regard. C’est déjà beaucoup, et c’est gratuit.',
  },
  {
    id: 'nocturne',
    scene: 'WC éclair faiblement, la nuit',
    prompt: 'Vous arrivez la nuit, dans une demi-obscurité. Lequel ?',
    art: 'scene-nocturne',
    options: [
      { id: 'eclaire', label: 'Le mieux éclairé, près de la porte', note: 3 },
      { id: 'deuxieme', label: 'Le deuxième', note: 1 },
      { id: 'troisieme', label: 'Le troisième', note: 0 },
      { id: 'fond-sombre', label: 'Le du fond, dans l’ombre', note: 1 },
    ],
    answerId: 'eclaire',
    reveal:
      'La nuit, l’inconnu coûte plus cher que l’inconfort. Un urinoir mal éclairé, c’est la main qui manque la cible. La porte est plus proche, et la lumière aussi.',
  },
];