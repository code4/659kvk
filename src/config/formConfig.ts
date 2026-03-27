export type Role = 'rally_lead' | 'garrison_lead' | 'joiner';
export type Language = 'en' | 'es' | 'fr' | 'pt';

export interface Question {
  id: string;
  type: 'select' | 'text' | 'number' | 'slider' | 'multiselect';
  label: Record<Language, string>;
  options?: Record<Language, { label: string; value: string }[]>;
  dependsOn?: { field: string; value: string | string[] };
  required?: boolean;
}

const roleOptions = {
  en: [
    { label: 'Rally Lead', value: 'rally_lead' },
    { label: 'Garrison Lead', value: 'garrison_lead' },
    { label: 'Joiner', value: 'joiner' }
  ],
  es: [
    { label: 'Líder de Agrupación', value: 'rally_lead' },
    { label: 'Líder de Guarnición', value: 'garrison_lead' },
    { label: 'Participante', value: 'joiner' }
  ],
  fr: [
    { label: 'Leader de Ralliement', value: 'rally_lead' },
    { label: 'Leader de Garnison', value: 'garrison_lead' },
    { label: 'Participant', value: 'joiner' }
  ],
  pt: [
    { label: 'Líder de Rali', value: 'rally_lead' },
    { label: 'Líder de Guarnição', value: 'garrison_lead' },
    { label: 'Participante', value: 'joiner' }
  ]
};

const troopTypeOptions = {
  en: [
    { label: 'Infantry', value: 'infantry' },
    { label: 'Cavalry', value: 'cavalry' },
    { label: 'Ranged', value: 'ranged' }
  ],
  es: [
    { label: 'Infantería', value: 'infantry' },
    { label: 'Caballería', value: 'cavalry' },
    { label: 'A distancia', value: 'ranged' }
  ],
  fr: [
    { label: 'Infanterie', value: 'infantry' },
    { label: 'Cavalerie', value: 'cavalry' },
    { label: 'A distance', value: 'ranged' }
  ],
  pt: [
    { label: 'Infantaria', value: 'infantry' },
    { label: 'Cavalaria', value: 'cavalry' },
    { label: 'À distância', value: 'ranged' }
  ]
};

export const formConfig: Question[] = [
  {
    id: 'playerName',
    type: 'text',
    label: {
      en: 'In-Game Name',
      es: 'Nombre en el juego',
      fr: 'Nom en jeu',
      pt: 'Nome no jogo',
    },
    required: true,
  },
  {
    id: 'role',
    type: 'select',
    label: {
      en: 'Primary Role for KvK',
      es: 'Rol principal para KvK',
      fr: 'Rôle principal pour KvK',
      pt: 'Função principal para KvK',
    },
    options: roleOptions,
    required: true,
  },
  {
    id: 'leadTroopType',
    type: 'select',
    label: {
      en: 'Primary Lead Troop Type',
      es: 'Tipo de tropa principal liderado',
      fr: 'Type de troupe principal mené',
      pt: 'Tipo de tropa principal liderado',
    },
    options: troopTypeOptions,
    dependsOn: { field: 'role', value: ['rally_lead', 'garrison_lead'] },
    required: true,
  },
  {
    id: 'joinerTroopType',
    type: 'multiselect',
    label: {
      en: 'Which troops can you deploy?',
      es: '¿Qué tropas puedes desplegar?',
      fr: 'Quelles troupes pouvez-vous déployer?',
      pt: 'Quais tropas você pode mobilizar?',
    },
    options: troopTypeOptions,
    dependsOn: { field: 'role', value: ['joiner'] },
    required: true,
  },
  {
    id: 't5Power',
    type: 'number',
    label: {
      en: 'Approx. T5 Troop Count',
      es: 'Cantidad aprox. de tropas T5',
      fr: 'Nb approx. de troupes T5',
      pt: 'Qtd aprox. de tropas T5',
    },
    required: true,
  },
  {
    id: 'primaryHero',
    type: 'text',
    label: {
      en: 'Best Primary Hero',
      es: 'Mejor héroe principal',
      fr: 'Meilleur héros principal',
      pt: 'Melhor herói principal',
    },
    required: true,
  },
  {
    id: 'availability',
    type: 'slider',
    label: {
      en: 'Hours jouably per day',
      es: 'Horas disponibles al día',
      fr: 'Heures jouables par jour',
      pt: 'Horas disponíveis por dia',
    },
    required: true,
  }
];
