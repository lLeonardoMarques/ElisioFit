import { User, WorkoutRoutine, GympassCheckin } from '../types';

export const DEMO_USERS: Record<string, User> = {
  admin: {
    id: 'u-admin-1',
    name: 'Elísio Santos',
    email: 'elisio@elisiofitness.com.br',
    role: 'admin',
    profileImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    planName: 'Proprietário & Gestor Geral',
    joinedDate: '2021-01-10',
    status: 'ativo'
  },
  student_direct: {
    id: 'u-student-dir',
    name: 'Carlos Eduardo',
    email: 'carlos.eduardo@gmail.com',
    role: 'student_direct',
    profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    planName: 'Plano VIP Direto Anual',
    matriculaNumber: 'EF-2026-8842',
    joinedDate: '2025-03-15',
    status: 'ativo'
  },
  student_gympass: {
    id: 'u-student-gp',
    name: 'Fernanda Lima',
    email: 'fernanda.lima@wellhub.com',
    role: 'student_gympass',
    profileImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    planName: 'Wellhub / Gympass Gold Standard',
    gympassId: 'GP-98234107',
    joinedDate: '2026-01-10',
    status: 'ativo'
  }
};

export const DEFAULT_WORKOUT_ROUTINES: WorkoutRoutine[] = [
  {
    id: 'w-a',
    title: 'Treino A - Peitoral, Tríceps & Ombro Frontal',
    category: 'A',
    description: 'Foco em hipertrofia do peitoral e estabilização de ombros e cotovelos.',
    durationMinutes: 55,
    exercises: [
      {
        id: 'ex-1',
        name: 'Supino Reto com Barra',
        sets: 4,
        reps: '8 - 10',
        targetWeightKg: 70,
        completed: false,
        notes: 'Manter escápulas retraídas e movimento controlado na descida.'
      },
      {
        id: 'ex-2',
        name: 'Supino Inclinado com Halteres',
        sets: 3,
        reps: '10 - 12',
        targetWeightKg: 26,
        completed: false,
        notes: 'Ângulo do banco em 30 graus.'
      },
      {
        id: 'ex-3',
        name: 'Crossover na Polia Média',
        sets: 3,
        reps: '12 - 15',
        targetWeightKg: 20,
        completed: false,
        notes: 'Pausa isométrica de 1 segundo na contração máxima.'
      },
      {
        id: 'ex-4',
        name: 'Desenvolvimento com Halteres',
        sets: 4,
        reps: '10',
        targetWeightKg: 18,
        completed: false
      },
      {
        id: 'ex-5',
        name: 'Tríceps Pulley Corda',
        sets: 4,
        reps: '12 - 15',
        targetWeightKg: 35,
        completed: false,
        notes: 'Abrir a corda na extensão máxima do cotovelo.'
      }
    ]
  },
  {
    id: 'w-b',
    title: 'Treino B - Dorsais, Bíceps & Trapézio',
    category: 'B',
    description: 'Trabalho de largura e espessura das costas com pico de bíceps.',
    durationMinutes: 60,
    exercises: [
      {
        id: 'ex-b1',
        name: 'Puxada Alta Aberta no Pulley',
        sets: 4,
        reps: '10 - 12',
        targetWeightKg: 55,
        completed: false
      },
      {
        id: 'ex-b2',
        name: 'Remada Curvada com Barra',
        sets: 4,
        reps: '8 - 10',
        targetWeightKg: 60,
        completed: false,
        notes: 'Coluna neutra e cotovelos rente ao tronco.'
      },
      {
        id: 'ex-b3',
        name: 'Remada Baixa Triângulo',
        sets: 3,
        reps: '12',
        targetWeightKg: 50,
        completed: false
      },
      {
        id: 'ex-b4',
        name: 'Rosca Direta com Barra W',
        sets: 4,
        reps: '10',
        targetWeightKg: 28,
        completed: false
      },
      {
        id: 'ex-b5',
        name: 'Rosca Martelo com Halteres',
        sets: 3,
        reps: '12',
        targetWeightKg: 14,
        completed: false
      }
    ]
  },
  {
    id: 'w-c',
    title: 'Treino C - Quadríceps, Posterior & Panturrilha',
    category: 'C',
    description: 'Treino completo de membros inferiores com intensidade progressiva.',
    durationMinutes: 65,
    exercises: [
      {
        id: 'ex-c1',
        name: 'Agachamento Livre com Barra',
        sets: 4,
        reps: '8 - 10',
        targetWeightKg: 80,
        completed: false,
        notes: 'Profundidade paralela ou além de 90 graus com postura ereta.'
      },
      {
        id: 'ex-c2',
        name: 'Leg Press 45º',
        sets: 4,
        reps: '10 - 12',
        targetWeightKg: 180,
        completed: false
      },
      {
        id: 'ex-c3',
        name: 'Cadeira Extensora',
        sets: 3,
        reps: '15',
        targetWeightKg: 45,
        completed: false
      },
      {
        id: 'ex-c4',
        name: 'Mesa Flexora',
        sets: 4,
        reps: '12',
        targetWeightKg: 40,
        completed: false
      },
      {
        id: 'ex-c5',
        name: 'Gêmeos em Pé na Smith',
        sets: 4,
        reps: '15 - 20',
        targetWeightKg: 50,
        completed: false
      }
    ]
  }
];

export const INITIAL_GYMPASS_CHECKINS: GympassCheckin[] = [
  {
    id: 'chk-101',
    studentName: 'Fernanda Lima',
    gympassId: 'GP-98234107',
    planType: 'Wellhub Gold',
    timestamp: 'Hoje, 07:15',
    status: 'Aprovado',
    token: 'WH-882190'
  },
  {
    id: 'chk-102',
    studentName: 'Lucas Mendes',
    gympassId: 'GP-44109823',
    planType: 'Wellhub Silver+',
    timestamp: 'Hoje, 07:42',
    status: 'Aprovado',
    token: 'WH-771029'
  },
  {
    id: 'chk-103',
    studentName: 'Juliana Castro',
    gympassId: 'GP-12093847',
    planType: 'Gympass Basic',
    timestamp: 'Hoje, 08:05',
    status: 'Aprovado',
    token: 'WH-339102'
  },
  {
    id: 'chk-104',
    studentName: 'Rafael Barbosa',
    gympassId: 'GP-55612093',
    planType: 'Wellhub Platinum',
    timestamp: 'Ontem, 18:30',
    status: 'Aprovado',
    token: 'WH-908123'
  }
];

export const DIRECT_STUDENTS = [
  {
    id: 'std-dir-1',
    name: 'Carlos Eduardo',
    email: 'carlos.eduardo@gmail.com',
    matricula: 'EF-2026-8842',
    plan: 'VIP Direto Anual',
    paymentStatus: 'Em Dia',
    frequency: '5x por semana',
    lastCheckin: 'Hoje às 06:45',
    workoutAssign: 'Ficha A, B, C'
  },
  {
    id: 'std-dir-2',
    name: 'Mariana Duarte',
    email: 'mariana.duarte@hotmail.com',
    matricula: 'EF-2026-9912',
    plan: 'Mensal Musculação',
    paymentStatus: 'Em Dia',
    frequency: '4x por semana',
    lastCheckin: 'Hoje às 07:30',
    workoutAssign: 'Ficha A, B'
  },
  {
    id: 'std-dir-3',
    name: 'Rodrigo Fonseca',
    email: 'rodrigo.fonseca@outlook.com',
    matricula: 'EF-2025-4421',
    plan: 'Trimestral Personal',
    paymentStatus: 'Pendente',
    frequency: '3x por semana',
    lastCheckin: 'Ontem às 19:10',
    workoutAssign: 'Ficha Hipertrofia'
  },
  {
    id: 'std-dir-4',
    name: 'Patricia Alencar',
    email: 'patricia@gmail.com',
    matricula: 'EF-2026-1102',
    plan: 'Semestral Cardio + Funcional',
    paymentStatus: 'Em Dia',
    frequency: '6x por semana',
    lastCheckin: 'Hoje às 08:12',
    workoutAssign: 'Ficha C (Pernas)'
  }
];