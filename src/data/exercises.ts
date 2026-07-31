// src/data/exercises.ts

export interface ExerciseTemplate {
  id: string;
  name: string;
  category: 'peito' | 'costas' | 'pernas' | 'ombros' | 'bracos' | 'abdomen' | 'cardio' | 'alongamento';
  muscleGroup: string;
  equipment?: string;
  description?: string;
  defaultSets: number;
  defaultReps: string;
  defaultWeight?: number;
}

export const EXERCISES_LIBRARY: ExerciseTemplate[] = [
  // === PEITO ===
  {
    id: 'ex-001',
    name: 'Supino Reto com Barra',
    category: 'peito',
    muscleGroup: 'Peitoral Maior',
    equipment: 'Barra / Halteres',
    description: 'Deitado no banco, empurre a barra para cima',
    defaultSets: 4,
    defaultReps: '10-12'
  },
  {
    id: 'ex-002',
    name: 'Supino Inclinado com Halteres',
    category: 'peito',
    muscleGroup: 'Peitoral Superior',
    equipment: 'Halteres',
    description: 'Banco inclinado 45°, eleve os halteres',
    defaultSets: 4,
    defaultReps: '10-12'
  },
  {
    id: 'ex-003',
    name: 'Crucifixo Reto',
    category: 'peito',
    muscleGroup: 'Peitoral Maior',
    equipment: 'Halteres / Polia',
    description: 'Abra os braços lateralmente',
    defaultSets: 3,
    defaultReps: '12-15'
  },
  {
    id: 'ex-004',
    name: 'Peck Deck (Voador)',
    category: 'peito',
    muscleGroup: 'Peitoral Maior',
    equipment: 'Máquina Peck Deck',
    description: 'Unir os braços na frente do corpo',
    defaultSets: 3,
    defaultReps: '12-15'
  },
  {
    id: 'ex-005',
    name: 'Supino Declinado',
    category: 'peito',
    muscleGroup: 'Peitoral Inferior',
    equipment: 'Barra / Halteres',
    description: 'Banco declinado, empurre a barra',
    defaultSets: 3,
    defaultReps: '10-12'
  },
  {
    id: 'ex-006',
    name: 'Crossover na Polia',
    category: 'peito',
    muscleGroup: 'Peitoral',
    equipment: 'Polia',
    description: 'Puxar os cabos cruzando na frente',
    defaultSets: 3,
    defaultReps: '12-15'
  },

  // === COSTAS ===
  {
    id: 'ex-007',
    name: 'Remada Curvada com Barra',
    category: 'costas',
    muscleGroup: 'Grande Dorsal',
    equipment: 'Barra',
    description: 'Curvado, puxe a barra em direção ao abdômen',
    defaultSets: 4,
    defaultReps: '8-10'
  },
  {
    id: 'ex-008',
    name: 'Puxada Frontal na Polia',
    category: 'costas',
    muscleGroup: 'Grande Dorsal',
    equipment: 'Polia',
    description: 'Puxe a barra até a altura do peito',
    defaultSets: 4,
    defaultReps: '10-12'
  },
  {
    id: 'ex-009',
    name: 'Remada Sentada (Baixa)',
    category: 'costas',
    muscleGroup: 'Grande Dorsal',
    equipment: 'Polia',
    description: 'Puxe o cabo em direção ao abdômen',
    defaultSets: 3,
    defaultReps: '10-12'
  },
  {
    id: 'ex-010',
    name: 'Puxada Triângulo',
    category: 'costas',
    muscleGroup: 'Grande Dorsal',
    equipment: 'Polia',
    description: 'Puxe o triângulo em direção ao peito',
    defaultSets: 3,
    defaultReps: '10-12'
  },
  {
    id: 'ex-011',
    name: 'Remada Unilateral com Halter',
    category: 'costas',
    muscleGroup: 'Grande Dorsal',
    equipment: 'Halter',
    description: 'Apoie joelho e mão no banco, puxe o halter',
    defaultSets: 3,
    defaultReps: '10-12'
  },
  {
    id: 'ex-012',
    name: 'Pullover com Halter',
    category: 'costas',
    muscleGroup: 'Grande Dorsal',
    equipment: 'Halter',
    description: 'Deitado, leve o halter de trás da cabeça até o peito',
    defaultSets: 3,
    defaultReps: '10-12'
  },

  // === PERNAS ===
  {
    id: 'ex-013',
    name: 'Agachamento Livre',
    category: 'pernas',
    muscleGroup: 'Quadríceps, Glúteos',
    equipment: 'Barra',
    description: 'Com barra nas costas, desça até 90°',
    defaultSets: 4,
    defaultReps: '8-10',
    defaultWeight: 40
  },
  {
    id: 'ex-014',
    name: 'Leg Press 45°',
    category: 'pernas',
    muscleGroup: 'Quadríceps, Glúteos',
    equipment: 'Máquina Leg Press',
    description: 'Empurre a plataforma com os pés',
    defaultSets: 4,
    defaultReps: '10-12',
    defaultWeight: 80
  },
  {
    id: 'ex-015',
    name: 'Cadeira Extensora',
    category: 'pernas',
    muscleGroup: 'Quadríceps',
    equipment: 'Máquina Extensora',
    description: 'Estenda as pernas contra resistência',
    defaultSets: 3,
    defaultReps: '12-15',
    defaultWeight: 30
  },
  {
    id: 'ex-016',
    name: 'Cadeira Flexora',
    category: 'pernas',
    muscleGroup: 'Isquiotibiais',
    equipment: 'Máquina Flexora',
    description: 'Flexione as pernas contra resistência',
    defaultSets: 3,
    defaultReps: '12-15',
    defaultWeight: 25
  },
  {
    id: 'ex-017',
    name: 'Agachamento Búlgaro',
    category: 'pernas',
    muscleGroup: 'Quadríceps, Glúteos',
    equipment: 'Halter',
    description: 'Com um pé elevado atrás, agache',
    defaultSets: 3,
    defaultReps: '10-12'
  },
  {
    id: 'ex-018',
    name: 'Stiff com Barra',
    category: 'pernas',
    muscleGroup: 'Isquiotibiais, Glúteos',
    equipment: 'Barra',
    description: 'Com pernas esticadas, incline o tronco',
    defaultSets: 3,
    defaultReps: '10-12'
  },
  {
    id: 'ex-019',
    name: 'Gêmeos em Pé',
    category: 'pernas',
    muscleGroup: 'Panturrilha',
    equipment: 'Máquina',
    description: 'Levante os calcanhares',
    defaultSets: 4,
    defaultReps: '15-20',
    defaultWeight: 60
  },

  // === OMBROS ===
  {
    id: 'ex-020',
    name: 'Desenvolvimento com Barra',
    category: 'ombros',
    muscleGroup: 'Deltóide',
    equipment: 'Barra',
    description: 'Empurre a barra acima da cabeça',
    defaultSets: 4,
    defaultReps: '8-10'
  },
  {
    id: 'ex-021',
    name: 'Elevação Lateral com Halteres',
    category: 'ombros',
    muscleGroup: 'Deltóide Lateral',
    equipment: 'Halteres',
    description: 'Eleve os halteres lateralmente',
    defaultSets: 3,
    defaultReps: '12-15'
  },
  {
    id: 'ex-022',
    name: 'Elevação Frontal com Halteres',
    category: 'ombros',
    muscleGroup: 'Deltóide Anterior',
    equipment: 'Halteres',
    description: 'Eleve os halteres à frente',
    defaultSets: 3,
    defaultReps: '12-15'
  },
  {
    id: 'ex-023',
    name: 'Desenvolvimento com Halteres',
    category: 'ombros',
    muscleGroup: 'Deltóide',
    equipment: 'Halteres',
    description: 'Empurre os halteres acima da cabeça',
    defaultSets: 3,
    defaultReps: '10-12'
  },
  {
    id: 'ex-024',
    name: 'Crucifixo Invertido (Voador)',
    category: 'ombros',
    muscleGroup: 'Deltóide Posterior',
    equipment: 'Halteres',
    description: 'Deitado de bruços, abra os braços',
    defaultSets: 3,
    defaultReps: '12-15'
  },

  // === BRAÇOS ===
  {
    id: 'ex-025',
    name: 'Rosca Direta com Barra',
    category: 'bracos',
    muscleGroup: 'Bíceps',
    equipment: 'Barra',
    description: 'Flexione os cotovelos, suba a barra',
    defaultSets: 3,
    defaultReps: '10-12'
  },
  {
    id: 'ex-026',
    name: 'Rosca Martelo',
    category: 'bracos',
    muscleGroup: 'Bíceps, Braquial',
    equipment: 'Halteres',
    description: 'Com pegada neutra, flexione',
    defaultSets: 3,
    defaultReps: '10-12'
  },
  {
    id: 'ex-027',
    name: 'Rosca Scot (Banco Scott)',
    category: 'bracos',
    muscleGroup: 'Bíceps',
    equipment: 'Banco Scott',
    description: 'Braços apoiados, flexione',
    defaultSets: 3,
    defaultReps: '10-12'
  },
  {
    id: 'ex-028',
    name: 'Tríceps na Polia (Pulldown)',
    category: 'bracos',
    muscleGroup: 'Tríceps',
    equipment: 'Polia',
    description: 'Empurre a barra para baixo',
    defaultSets: 3,
    defaultReps: '12-15'
  },
  {
    id: 'ex-029',
    name: 'Tríceps Testa com Barra',
    category: 'bracos',
    muscleGroup: 'Tríceps',
    equipment: 'Barra',
    description: 'Deitado, leve a barra até a testa',
    defaultSets: 3,
    defaultReps: '10-12'
  },
  {
    id: 'ex-030',
    name: 'Tríceps Coice (Kickback)',
    category: 'bracos',
    muscleGroup: 'Tríceps',
    equipment: 'Halteres',
    description: 'Curvado, estenda os braços para trás',
    defaultSets: 3,
    defaultReps: '12-15'
  },

  // === ABDÔMEN ===
  {
    id: 'ex-031',
    name: 'Abdominal Supra (Flexão)',
    category: 'abdomen',
    muscleGroup: 'Reto Abdominal',
    equipment: 'Colchonete',
    description: 'Deitado, eleve o tronco',
    defaultSets: 3,
    defaultReps: '15-20'
  },
  {
    id: 'ex-032',
    name: 'Prancha Isométrica',
    category: 'abdomen',
    muscleGroup: 'Core',
    equipment: 'Colchonete',
    description: 'Mantenha a posição de prancha',
    defaultSets: 3,
    defaultReps: '30-60 seg'
  },
  {
    id: 'ex-033',
    name: 'Elevação de Pernas',
    category: 'abdomen',
    muscleGroup: 'Abdômen Inferior',
    equipment: 'Banco',
    description: 'Elevar as pernas estendidas',
    defaultSets: 3,
    defaultReps: '12-15'
  },
  {
    id: 'ex-034',
    name: 'Abdominal Oblíquo (Torção)',
    category: 'abdomen',
    muscleGroup: 'Oblíquos',
    equipment: 'Colchonete',
    description: 'Toque o cotovelo no joelho oposto',
    defaultSets: 3,
    defaultReps: '12-15 cada'
  },
  {
    id: 'ex-035',
    name: 'Roda Abdominal',
    category: 'abdomen',
    muscleGroup: 'Core',
    equipment: 'Roda Abdominal',
    description: 'Role a roda à frente e retorne',
    defaultSets: 3,
    defaultReps: '10-12'
  },

  // === CARDIO ===
  {
    id: 'ex-036',
    name: 'Esteira (Corrida)',
    category: 'cardio',
    muscleGroup: 'Cardiorrespiratório',
    equipment: 'Esteira',
    description: 'Corra ou caminhe na esteira',
    defaultSets: 1,
    defaultReps: '20-30 min'
  },
  {
    id: 'ex-037',
    name: 'Bicicleta Ergométrica',
    category: 'cardio',
    muscleGroup: 'Cardiorrespiratório',
    equipment: 'Bicicleta',
    description: 'Pedale com resistência moderada',
    defaultSets: 1,
    defaultReps: '20-30 min'
  },
  {
    id: 'ex-038',
    name: 'Elíptico',
    category: 'cardio',
    muscleGroup: 'Cardiorrespiratório',
    equipment: 'Elíptico',
    description: 'Movimento de caminhada no ar',
    defaultSets: 1,
    defaultReps: '15-20 min'
  },
  {
    id: 'ex-039',
    name: 'Remo Ergométrico',
    category: 'cardio',
    muscleGroup: 'Cardiorrespiratório',
    equipment: 'Remo',
    description: 'Remada com alta intensidade',
    defaultSets: 1,
    defaultReps: '15-20 min'
  },
  {
    id: 'ex-040',
    name: 'Escada (Step)',
    category: 'cardio',
    muscleGroup: 'Cardiorrespiratório',
    equipment: 'Degrau',
    description: 'Suba e desça o step',
    defaultSets: 3,
    defaultReps: '15-20 min'
  },

  // === ALONGAMENTO ===
  {
    id: 'ex-041',
    name: 'Alongamento de Isquiotibiais',
    category: 'alongamento',
    muscleGroup: 'Isquiotibiais',
    equipment: 'Colchonete',
    description: 'Sentado, alcance os pés',
    defaultSets: 3,
    defaultReps: '30 seg'
  },
  {
    id: 'ex-042',
    name: 'Alongamento de Quadríceps',
    category: 'alongamento',
    muscleGroup: 'Quadríceps',
    equipment: 'Colchonete',
    description: 'Em pé, puxe o pé em direção ao glúteo',
    defaultSets: 3,
    defaultReps: '30 seg'
  },
  {
    id: 'ex-043',
    name: 'Alongamento de Peitoral',
    category: 'alongamento',
    muscleGroup: 'Peitoral',
    equipment: 'Parede',
    description: 'Apoie o braço na parede e gire o tronco',
    defaultSets: 3,
    defaultReps: '30 seg'
  }
];

// Agrupar por categoria para facilitar
export const EXERCISES_BY_CATEGORY = EXERCISES_LIBRARY.reduce((acc, ex) => {
  if (!acc[ex.category]) acc[ex.category] = [];
  acc[ex.category].push(ex);
  return acc;
}, {} as Record<string, ExerciseTemplate[]>);

// Mapeamento de categoria para legenda
export const CATEGORY_LABELS: Record<string, string> = {
  'peito': '🏋️ Peito',
  'costas': '💪 Costas',
  'pernas': '🦵 Pernas',
  'ombros': '🎯 Ombros',
  'bracos': '💪 Braços',
  'abdomen': '🔥 Abdômen',
  'cardio': '❤️ Cardio',
  'alongamento': '🧘 Alongamento'
};