export type Theme = 'dark' | 'light';

export type UserRole = 'guest' | 'admin' | 'student_direct' | 'student_gympass';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  planName?: string;
  matriculaNumber?: string;
  gympassId?: string;
  phone?: string;  // 🔥 ADICIONE ESTA LINHA
  joinedDate?: string;
  status?: 'ativo' | 'inativo' | 'suspenso' | 'pendente';
  profileImage?: string;
  birthDate?: string;
  lastLogin?: string;
}


export interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  targetWeightKg: number;
  completed?: boolean;
  notes?: string;
  imageUrl?: string;
}

export interface WorkoutRoutine {
  id: string;
  title: string; // e.g. "Treino A - Peito, Tríceps & Ombros"
  category: 'A' | 'B' | 'C' | 'D' | 'Cardio';
  description: string;
  durationMinutes: number;
  exercises: Exercise[];
}

export interface Product {
  id: string;
  name: string;
  category: 'suplementos' | 'vestuario' | 'acessorios' | 'planos';
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  details?: string[];
  inStock: boolean;
  badge?: string; // e.g., "Mais Vendido", "Lançamento", "Oferta"
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface GympassCheckin {
  id: string;
  studentName: string;
  gympassId: string;
  planType: string;
  timestamp: string;
  status: 'Aprovado' | 'Pendente' | 'Rejeitado';
  token: string;
}

export interface GymImageItem {
  id: number;
  url: string;
  title: string;
  description: string;
}
