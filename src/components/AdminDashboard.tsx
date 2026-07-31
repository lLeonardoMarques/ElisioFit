import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { INITIAL_GYMPASS_CHECKINS } from '../data/mockData';
import { PRODUCTS } from '../data/products';
import { downloadBackendServerZip } from '../utils/downloadBackendZip';
import { WorkoutRoutine, Exercise, User } from '../types';
import { StudentCategoryControl } from './StudentCategoryControl';
import { 
  ShieldCheck, 
  QrCode, 
  Users, 
  CheckCircle2, 
  Plus, 
  Search, 
  RefreshCw, 
  Code, 
  Flame, 
  DollarSign, 
  Download, 
  Dumbbell, 
  Save, 
  Edit3, 
  Trash2,
  Sparkles,
  Filter,
  Copy,
  RotateCcw,
  Zap
} from 'lucide-react';

// catálogo completo de exercícios por grupo muscular
const EXERCISE_CATALOG = [
  // Peitoral & Tríceps
  { group: 'Peito/Tríceps', name: 'Supino Reto com Barra', sets: 4, reps: '10-12', weight: 40, notes: 'Cadência 2-0-2, foco no peitoral' },
  { group: 'Peito/Tríceps', name: 'Supino Inclinado c/ Halteres', sets: 4, reps: '10-12', weight: 18, notes: 'Afastar cotovelos em 45º' },
  { group: 'Peito/Tríceps', name: 'Crossover na Polia Alta', sets: 3, reps: '12-15', weight: 15, notes: 'Pausa de 1s na contração' },
  { group: 'Peito/Tríceps', name: 'Crucifixo Reto c/ Halteres', sets: 3, reps: '12', weight: 12, notes: 'Manter cotovelos levemente flexionados' },
  { group: 'Peito/Tríceps', name: 'Tríceps Pulley c/ Corda', sets: 4, reps: '12-15', weight: 25, notes: 'Abrir a corda no final do movimento' },
  { group: 'Peito/Tríceps', name: 'Tríceps Testa na Barra W', sets: 3, reps: '10-12', weight: 15, notes: 'Cotovelos fechados apontando ao teto' },
  { group: 'Peito/Tríceps', name: 'Tríceps Coice c/ Halter', sets: 3, reps: '12', weight: 8, notes: 'Extensão total do braço' },

  // Costas & Bíceps
  { group: 'Costas/Bíceps', name: 'Puxada Frontal Aberta', sets: 4, reps: '10-12', weight: 45, notes: 'Puxar até o peito, focar na grande dorsal' },
  { group: 'Costas/Bíceps', name: 'Remada Curvada c/ Barra', sets: 4, reps: '10', weight: 40, notes: 'Coluna ereta, puxada no umbigo' },
  { group: 'Costas/Bíceps', name: 'Remada Baixa c/ Triângulo', sets: 3, reps: '12', weight: 35, notes: 'Contrair as escápulas ao puxar' },
  { group: 'Costas/Bíceps', name: 'Pulldown c/ Corda', sets: 3, reps: '15', weight: 20, notes: 'Manter braços estendidos' },
  { group: 'Costas/Bíceps', name: 'Rosca Direta na Barra W', sets: 4, reps: '10-12', weight: 14, notes: 'Sem balançar o tronco' },
  { group: 'Costas/Bíceps', name: 'Rosca Martelo c/ Halteres', sets: 3, reps: '12', weight: 12, notes: 'Foco no braquiorradial' },
  { group: 'Costas/Bíceps', name: 'Rosca Concentrada', sets: 3, reps: '12', weight: 10, notes: 'Pico de contração de 1s' },

  // Pernas & Glúteos
  { group: 'Pernas/Glúteos', name: 'Agachamento Livre c/ Barra', sets: 4, reps: '10-12', weight: 50, notes: 'Agachamento profundo, joelhos para fora' },
  { group: 'Pernas/Glúteos', name: 'Leg Press 45º', sets: 4, reps: '12-15', weight: 120, notes: 'Pés na largura dos ombros, pausa de 60s' },
  { group: 'Pernas/Glúteos', name: 'Cadeira Extensora', sets: 4, reps: '12-15', weight: 35, notes: 'Pausa de 2s no topo' },
  { group: 'Pernas/Glúteos', name: 'Mesa Flexora', sets: 4, reps: '12', weight: 30, notes: 'Foco nos isquiotibiais' },
  { group: 'Pernas/Glúteos', name: 'Stiff c/ Halteres', sets: 3, reps: '12', weight: 16, notes: 'Manter costas retas, sentir posterior' },
  { group: 'Pernas/Glúteos', name: 'Elevação Pélvica', sets: 4, reps: '12-15', weight: 40, notes: 'Contrair glúteos fortemente no topo' },
  { group: 'Pernas/Glúteos', name: 'Panturrilha em Pé na Máquina', sets: 4, reps: '15-20', weight: 40, notes: 'Amplitude máxima' },

  // Ombros & Trapézio
  { group: 'Ombros/Trapézio', name: 'Desenvolvimento c/ Halteres', sets: 4, reps: '10-12', weight: 14, notes: 'Subir até quase tocar os halteres' },
  { group: 'Ombros/Trapézio', name: 'Elevação Lateral na Polia/Halter', sets: 4, reps: '12-15', weight: 8, notes: 'Sem impulso, braço levemente dobrado' },
  { group: 'Ombros/Trapézio', name: 'Elevação Frontal c/ Anilha', sets: 3, reps: '12', weight: 10, notes: 'Subir até a linha dos olhos' },
  { group: 'Ombros/Trapézio', name: 'Crucifixo Invertido no Voador', sets: 4, reps: '12-15', weight: 25, notes: 'Foco no deltoide posterior' },
  { group: 'Ombros/Trapézio', name: 'Encolhimento c/ Halteres', sets: 4, reps: '15', weight: 22, notes: 'Segurar 2s no topo' },

  // Core & Cardio
  { group: 'Core/Cardio', name: 'Abdominal Supra c/ Anilha', sets: 4, reps: '20', weight: 10, notes: 'Soltar o ar na subida' },
  { group: 'Core/Cardio', name: 'Abdominal Infra na Barra Fixa', sets: 4, reps: '15', weight: 0, notes: 'Elevação de joelhos ou pernas' },
  { group: 'Core/Cardio', name: 'Prancha Ventral Isométrica', sets: 3, reps: '45-60s', weight: 0, notes: 'Contrair abdômen e glúteos' },
  { group: 'Core/Cardio', name: 'Esteira HIIT (Tiro/Caminhada)', sets: 1, reps: '20 min', weight: 0, notes: '1min tiro (12km/h) x 1min descanso (5km/h)' },
  { group: 'Core/Cardio', name: 'Bicicleta Ergométrica', sets: 1, reps: '30 min', weight: 0, notes: 'Carga moderada a alta, ritmo constante' },
  { group: 'Core/Cardio', name: 'Simulador de Escada', sets: 1, reps: '15 min', weight: 0, notes: 'Velocidade nível 6 a 8' }
];

interface AdminDashboardProps {
  openGuideModal: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ openGuideModal }) => {
  const { registeredUsers, getUserWorkouts, updateUserWorkouts, updateUserRole, refreshUsers } = useAuth();
  const [activeTab, setActiveTab] = useState<'workouts' | 'wellhub' | 'direct' | 'stock'>('workouts');
  const [checkins, setCheckins] = useState(INITIAL_GYMPASS_CHECKINS);
  const [gympassInputToken, setGympassInputToken] = useState('');
  const [validationResult, setValidationResult] = useState<any>(null);
  const [isValidating, setIsValidating] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  // URL do backend
  const API_URL = (import.meta as any).env?.VITE_API_URL || 'https://elisiofitness-api.onrender.com';

  // Admin Workout Management State
  const [selectedUser, setSelectedUser] = useState<User>(registeredUsers[0] || {
    id: 'admin-master-1',
    name: 'Elísio Santos',
    email: 'admin@elisiofitness.com.br',
    role: 'admin'
  });

  const [editingRoutines, setEditingRoutines] = useState<WorkoutRoutine[]>([]);
  const [activeCategory, setActiveCategory] = useState<'A' | 'B' | 'C' | 'D'>('A');
  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [userSearchQuery, setUserSearchQuery] = useState('');

  // Catalog search & filter state
  const [catalogFilterGroup, setCatalogFilterGroup] = useState<string>('Todos');
  const [catalogSearch, setCatalogSearch] = useState<string>('');
  const [showCatalogModal, setShowCatalogModal] = useState<boolean>(false);

  const filteredUsers = registeredUsers.filter((u) => {
    if (!userSearchQuery.trim()) return true;
    const q = userSearchQuery.toLowerCase();
    return (
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      (u.matriculaNumber && u.matriculaNumber.toLowerCase().includes(q)) ||
      (u.phone && u.phone.includes(q))
    );
  });

  // Carregar treinos do backend quando selecionar um usuário
  const loadUserWorkouts = async (userId: string) => {
    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/workouts/${userId}`);
      const data = await response.json();

      if (data.success && data.workouts && data.workouts.length > 0) {
        const formattedRoutines = data.workouts.map((w: any) => ({
          id: w._id || w.id,
          title: w.title || `Treino ${w.category}`,
          category: w.category || 'A',
          description: w.description || '',
          durationMinutes: w.durationMinutes || 50,
          exercises: (w.exercises || []).map((ex: any) => ({
            id: ex.id || `ex-${Date.now()}-${Math.random()}`,
            name: ex.name || 'Exercício',
            sets: ex.sets || 3,
            reps: ex.reps || '10-12',
            targetWeightKg: ex.targetWeightKg || 0,
            completed: ex.completed || false,
            notes: ex.notes || ''
          }))
        }));
        setEditingRoutines(formattedRoutines);
      } else {
        // Criar treinos padrão se não existir
        const defaultRoutines: WorkoutRoutine[] = [
          { id: 'r-A', category: 'A', title: 'Treino A - Peitoral & Tríceps', description: 'Hipertrofia de Peito, Tríceps e Deltoide Anterior', durationMinutes: 50, exercises: [] },
          { id: 'r-B', category: 'B', title: 'Treino B - Costas & Bíceps', description: 'Dorsal, Bíceps e Trapézio', durationMinutes: 50, exercises: [] },
          { id: 'r-C', category: 'C', title: 'Treino C - Pernas & Glúteos', description: 'Membros Inferiores Completos e Panturrilhas', durationMinutes: 50, exercises: [] },
          { id: 'r-D', category: 'D', title: 'Treino D - Ombros, Core & Cardio', description: 'Deltoides, Abdominais e Condicionamento', durationMinutes: 45, exercises: [] }
        ];
        setEditingRoutines(defaultRoutines);
      }
    } catch (error) {
      console.error('Erro ao carregar treinos:', error);
      // Fallback para treinos locais
      const userRoutines = getUserWorkouts(userId);
      setEditingRoutines(userRoutines.length > 0 ? userRoutines : []);
    } finally {
      setLoading(false);
    }
  };

  // Handle user change
  const handleSelectUserToEdit = (u: User) => {
    setSelectedUser(u);
    loadUserWorkouts(u.id);
    setSaveSuccessMsg('');
  };

  // Salvar treinos no backend
  const handleSaveWorkouts = async () => {
    if (!selectedUser) return;

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/workouts/${selectedUser.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          workouts: editingRoutines.map(r => ({
            title: r.title,
            category: r.category,
            description: r.description || '',
            durationMinutes: r.durationMinutes || 50,
            exercises: r.exercises.map(ex => ({
              id: ex.id,
              name: ex.name,
              sets: ex.sets,
              reps: ex.reps,
              targetWeightKg: ex.targetWeightKg || 0,
              completed: ex.completed || false,
              notes: ex.notes || ''
            }))
          }))
        })
      });

      const data = await response.json();
      if (data.success) {
        setSaveSuccessMsg(`✅ Treinos de ${selectedUser.name} salvos no servidor com sucesso!`);
        updateUserWorkouts(selectedUser.id, editingRoutines);
        setTimeout(() => setSaveSuccessMsg(''), 4000);
      } else {
        setSaveSuccessMsg(`❌ Erro ao salvar: ${data.error || 'Tente novamente'}`);
      }
    } catch (error) {
      console.error('Erro ao salvar treinos:', error);
      setSaveSuccessMsg('⚠️ Treinos salvos em modo offline/local.');
      updateUserWorkouts(selectedUser.id, editingRoutines);
      setTimeout(() => setSaveSuccessMsg(''), 4000);
    } finally {
      setLoading(false);
    }
  };

  // Add exercise to active routine
  const handleAddExercise = (customEx?: Partial<Exercise>) => {
    const activeRoutine = editingRoutines.find((r) => r.category === activeCategory);
    if (!activeRoutine) return;

    const newEx: Exercise = {
      id: `ex-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      name: customEx?.name || 'Novo Exercício',
      sets: customEx?.sets || 3,
      reps: customEx?.reps || '10-12',
      targetWeightKg: customEx?.targetWeightKg ?? 10,
      completed: false,
      notes: customEx?.notes || ''
    };

    setEditingRoutines((prev) =>
      prev.map((r) =>
        r.category === activeCategory
          ? { ...r, exercises: [...r.exercises, newEx] }
          : r
      )
    );
  };

  // Aplicar modelo pronto completo
  const applyPresetFullWorkout = (type: 'hipertrofia' | 'iniciante' | 'emagrecimento') => {
    let newRoutines: WorkoutRoutine[] = [];

    if (type === 'hipertrofia') {
      newRoutines = [
        {
          id: 'r-A',
          category: 'A',
          title: 'Treino A - Peitoral, Tríceps & Ombro Frontal',
          description: 'Foco em hipertrofia do peitoral e tríceps com cargas progressivas',
          durationMinutes: 50,
          exercises: [
            { id: 'ex-1', name: 'Supino Reto c/ Barra', sets: 4, reps: '10-12', targetWeightKg: 40, completed: false, notes: 'Cadência 2-0-2, foco no peitoral' },
            { id: 'ex-2', name: 'Supino Inclinado c/ Halteres', sets: 4, reps: '10', targetWeightKg: 18, completed: false, notes: 'Afastar cotovelos em 45º' },
            { id: 'ex-3', name: 'Crossover na Polia Alta', sets: 3, reps: '12-15', targetWeightKg: 15, completed: false, notes: 'Pausa de 1s na contração' },
            { id: 'ex-4', name: 'Tríceps Pulley c/ Corda', sets: 4, reps: '12', targetWeightKg: 25, completed: false, notes: 'Abrir a corda no final' },
            { id: 'ex-5', name: 'Tríceps Testa na Barra W', sets: 3, reps: '10', targetWeightKg: 15, completed: false, notes: 'Cotovelos fechados' }
          ]
        },
        {
          id: 'r-B',
          category: 'B',
          title: 'Treino B - Costas, Bíceps & Trapézio',
          description: 'Desenvolvimento de largura e espessura das costas',
          durationMinutes: 50,
          exercises: [
            { id: 'ex-6', name: 'Puxada Frontal Aberta', sets: 4, reps: '10-12', targetWeightKg: 45, completed: false, notes: 'Puxar até a linha do peito' },
            { id: 'ex-7', name: 'Remada Curvada c/ Barra', sets: 4, reps: '10', targetWeightKg: 40, completed: false, notes: 'Coluna ereta, puxar no umbigo' },
            { id: 'ex-8', name: 'Remada Baixa c/ Triângulo', sets: 3, reps: '12', targetWeightKg: 35, completed: false, notes: 'Contrair escápulas' },
            { id: 'ex-9', name: 'Rosca Direta na Barra W', sets: 4, reps: '10', targetWeightKg: 14, completed: false, notes: 'Sem balançar o tronco' },
            { id: 'ex-10', name: 'Rosca Martelo c/ Halteres', sets: 3, reps: '12', targetWeightKg: 12, completed: false, notes: 'Foco no braquiorradial' }
          ]
        },
        {
          id: 'r-C',
          category: 'C',
          title: 'Treino C - Pernas Completas & Glúteos',
          description: 'Treino intenso de membros inferiores',
          durationMinutes: 55,
          exercises: [
            { id: 'ex-11', name: 'Agachamento Livre c/ Barra', sets: 4, reps: '10-12', targetWeightKg: 50, completed: false, notes: 'Agachamento profundo' },
            { id: 'ex-12', name: 'Leg Press 45º', sets: 4, reps: '12-15', targetWeightKg: 120, completed: false, notes: 'Pausa de 60s entre séries' },
            { id: 'ex-13', name: 'Cadeira Extensora', sets: 4, reps: '12', targetWeightKg: 35, completed: false, notes: 'Pausa de 2s no topo' },
            { id: 'ex-14', name: 'Mesa Flexora', sets: 4, reps: '12', targetWeightKg: 30, completed: false, notes: 'Foco nos isquiotibiais' },
            { id: 'ex-15', name: 'Panturrilha em Pé na Máquina', sets: 4, reps: '15-20', targetWeightKg: 40, completed: false, notes: 'Amplitude total' }
          ]
        },
        {
          id: 'r-D',
          category: 'D',
          title: 'Treino D - Deltoides, Abdominais & HIIT',
          description: 'Escultura de ombros e fortalecimento do core',
          durationMinutes: 45,
          exercises: [
            { id: 'ex-16', name: 'Desenvolvimento c/ Halteres', sets: 4, reps: '10-12', targetWeightKg: 14, completed: false, notes: 'Postura firme' },
            { id: 'ex-17', name: 'Elevação Lateral c/ Halteres', sets: 4, reps: '12-15', targetWeightKg: 8, completed: false, notes: 'Sem impulso' },
            { id: 'ex-18', name: 'Abdominal Supra c/ Anilha', sets: 4, reps: '20', targetWeightKg: 10, completed: false, notes: 'Soltar ar na sobida' },
            { id: 'ex-19', name: 'Prancha Ventral Isométrica', sets: 3, reps: '45-60s', targetWeightKg: 0, completed: false, notes: 'Manter abdômen contraído' },
            { id: 'ex-20', name: 'Esteira HIIT (Tiro/Caminhada)', sets: 1, reps: '20 min', targetWeightKg: 0, completed: false, notes: '1min tiro x 1min leve' }
          ]
        }
      ];
    } else if (type === 'iniciante') {
      newRoutines = [
        {
          id: 'r-A',
          category: 'A',
          title: 'Treino A - Adaptação Superior (Iniciante)',
          description: 'Aprendizado motor e resistência muscular geral',
          durationMinutes: 40,
          exercises: [
            { id: 'ex-101', name: 'Supino Vertical na Máquina', sets: 3, reps: '12-15', targetWeightKg: 20, completed: false, notes: 'Movimento controlado' },
            { id: 'ex-102', name: 'Puxada Articulada', sets: 3, reps: '12-15', targetWeightKg: 25, completed: false, notes: 'Manter peito aberto' },
            { id: 'ex-103', name: 'Desenvolvimento na Máquina', sets: 3, reps: '12', targetWeightKg: 10, completed: false, notes: 'Coluna apoiada' },
            { id: 'ex-104', name: 'Abdominal Infra no Colchonete', sets: 3, reps: '15', targetWeightKg: 0, completed: false, notes: 'Respiração cadenciada' }
          ]
        },
        {
          id: 'r-B',
          category: 'B',
          title: 'Treino B - Adaptação Inferior & Cardio (Iniciante)',
          description: 'Fortalecimento de pernas e capacidade aeróbica',
          durationMinutes: 40,
          exercises: [
            { id: 'ex-105', name: 'Leg Press Horizontal', sets: 3, reps: '12-15', targetWeightKg: 50, completed: false, notes: 'Sem travar joelhos' },
            { id: 'ex-106', name: 'Cadeira Extensora', sets: 3, reps: '12', targetWeightKg: 25, completed: false, notes: 'Ritmo constante' },
            { id: 'ex-107', name: 'Mesa Flexora', sets: 3, reps: '12', targetWeightKg: 20, completed: false, notes: 'Ajustar apoio no tornozelo' },
            { id: 'ex-108', name: 'Caminhada/Esteira Moderada', sets: 1, reps: '25 min', targetWeightKg: 0, completed: false, notes: 'Velocidade 5.5 a 6.5 km/h' }
          ]
        },
        { id: 'r-C', category: 'C', title: 'Treino C - Descanso Ativo / Alongamento', description: 'Caminhada leve e recuperação', durationMinutes: 30, exercises: [] },
        { id: 'r-D', category: 'D', title: 'Treino D - Reforço e Mobilidade', description: 'Exercícios de mobilidade articular', durationMinutes: 30, exercises: [] }
      ];
    } else {
      // Emagrecimento / HIIT
      newRoutines = [
        {
          id: 'r-A',
          category: 'A',
          title: 'Treino A - Full Body HIIT & Metcon',
          description: 'Circuito metabólico para queima máxima de calorias',
          durationMinutes: 45,
          exercises: [
            { id: 'ex-201', name: 'Agachamento com Salto', sets: 4, reps: '20', targetWeightKg: 0, completed: false, notes: 'Aterrissagem suave' },
            { id: 'ex-202', name: 'Flexão de Braços na Fita/Solo', sets: 4, reps: '12-15', targetWeightKg: 0, completed: false, notes: 'Ritmo rápido' },
            { id: 'ex-203', name: 'Remada TRX / Fita de Suspensão', sets: 4, reps: '15', targetWeightKg: 0, completed: false, notes: 'Manter tronco firme' },
            { id: 'ex-204', name: 'Esteira HIIT (Sprints)', sets: 1, reps: '20 min', targetWeightKg: 0, completed: false, notes: '30s tiros x 30s descanso' }
          ]
        },
        {
          id: 'r-B',
          category: 'B',
          title: 'Treino B - Queima de Gordura & Core',
          description: 'Aceleração do metabolismo e fortalecimento abdominal',
          durationMinutes: 45,
          exercises: [
            { id: 'ex-205', name: 'Mountain Climbers', sets: 4, reps: '45 segundos', targetWeightKg: 0, completed: false, notes: 'Ritmo acelerado' },
            { id: 'ex-206', name: 'Kettlebell Swing', sets: 4, reps: '15-20', targetWeightKg: 12, completed: false, notes: 'Extensão de quadril potente' },
            { id: 'ex-207', name: 'Bicicleta Ergométrica HIIT', sets: 1, reps: '20 min', targetWeightKg: 0, completed: false, notes: 'Intervalos de alta intensidade' }
          ]
        },
        { id: 'r-C', category: 'C', title: 'Treino C - Cardio Z2 Longo', description: 'Exercício aeróbico contínuo', durationMinutes: 45, exercises: [] },
        { id: 'r-D', category: 'D', title: 'Treino D - Mobilidade & Abs', description: 'Core e flexibilidade', durationMinutes: 30, exercises: [] }
      ];
    }

    setEditingRoutines(newRoutines);
    setSaveSuccessMsg(`🚀 Ficha modelo "${type.toUpperCase()}" aplicada! Lembre-se de clicar em "Salvar Ficha".`);
    setTimeout(() => setSaveSuccessMsg(''), 5000);
  };

  // Update exercise field
  const handleUpdateExerciseField = (exId: string, field: keyof Exercise, value: any) => {
    setEditingRoutines((prev) =>
      prev.map((r) => {
        if (r.category === activeCategory) {
          return {
            ...r,
            exercises: r.exercises.map((ex) =>
              ex.id === exId ? { ...ex, [field]: value } : ex
            )
          };
        }
        return r;
      })
    );
  };

  // Delete exercise
  const handleDeleteExercise = (exId: string) => {
    setEditingRoutines((prev) =>
      prev.map((r) => {
        if (r.category === activeCategory) {
          return {
            ...r,
            exercises: r.exercises.filter((ex) => ex.id !== exId)
          };
        }
        return r;
      })
    );
  };

  // Limpar categoria atual
  const clearCurrentCategory = () => {
    if (!window.confirm(`Tem certeza que deseja apagar os exercícios do Treino ${activeCategory}?`)) return;
    setEditingRoutines((prev) =>
      prev.map((r) => (r.category === activeCategory ? { ...r, exercises: [] } : r))
    );
  };

  const handleDownloadServer = async () => {
    setIsDownloading(true);
    try {
      await downloadBackendServerZip();
    } finally {
      setTimeout(() => setIsDownloading(false), 1000);
    }
  };

  const handleValidateToken = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gympassInputToken) return;
    setIsValidating(true);
    setValidationResult(null);

    try {
      const res = await fetch(`${API_URL}/api/gympass/validate-checkin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ gympassId: gympassInputToken, token: gympassInputToken })
      });
      const data = await res.json();
      setValidationResult(data);

      if (data.success) {
        setCheckins((prev) => [
          {
            id: `chk-${Date.now()}`,
            studentName: data.studentName || 'Aluno Wellhub',
            gympassId: data.gympassId || gympassInputToken,
            planType: data.plan || 'Wellhub Gold',
            timestamp: new Date().toLocaleTimeString(),
            status: 'Aprovado',
            token: gympassInputToken
          },
          ...prev
        ]);
      }
    } catch (err) {
      setValidationResult({ success: false, error: 'Erro ao conectar ao servidor de validação.' });
    } finally {
      setIsValidating(false);
    }
  };

  useEffect(() => {
    if (selectedUser) {
      loadUserWorkouts(selectedUser.id);
    }

    // Auto-sincronização em segundo plano dos dados de usuários e treinos
    const bgSyncInterval = setInterval(() => {
      if (refreshUsers) {
        refreshUsers();
      }
    }, 6000);

    return () => clearInterval(bgSyncInterval);
  }, []);

  const currentRoutineToEdit = editingRoutines.find((r) => r.category === activeCategory) || editingRoutines[0];

  // Exercises filtered in catalog modal/panel
  const filteredCatalog = EXERCISE_CATALOG.filter((ex) => {
    const matchesGroup = catalogFilterGroup === 'Todos' || ex.group === catalogFilterGroup;
    const matchesSearch = !catalogSearch.trim() || ex.name.toLowerCase().includes(catalogSearch.toLowerCase());
    return matchesGroup && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-zinc-900 border border-zinc-800 text-white rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-red-600 text-white flex items-center justify-center shadow-lg shadow-red-600/30 shrink-0">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl md:text-3xl font-black uppercase tracking-tight">Painel do Gestor</h1>
              <span className="bg-red-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase">
                Admin
              </span>
            </div>
            <p className="text-xs text-zinc-400 mt-1">
              Monte fichas de treino completas para alunos, valide catraca Wellhub e administre o sistema.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleDownloadServer}
            disabled={isDownloading}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 rounded-xl font-black text-xs uppercase flex items-center gap-2 transition-all shadow-lg shadow-emerald-600/30"
          >
            <Download className="w-4 h-4" />
            <span>{isDownloading ? 'Gerando .zip...' : 'Baixar Servidor'}</span>
          </button>

          <button
            onClick={openGuideModal}
            className="bg-zinc-800 hover:bg-red-600 text-white px-4 py-3 rounded-xl border border-zinc-700 text-xs font-black uppercase flex items-center gap-2 transition-all shrink-0"
          >
            <Code className="w-4 h-4 text-red-400" />
            <span>Instruções</span>
          </button>
        </div>
      </div>

      {/* Admin KPI Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 rounded-2xl shadow-sm">
          <span className="text-[10px] font-extrabold uppercase text-zinc-400 block">Usuários Registrados</span>
          <div className="flex items-center justify-between mt-1">
            <span className="text-2xl font-black text-zinc-900 dark:text-white">{registeredUsers.length}</span>
            <Users className="w-6 h-6 text-red-600" />
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 rounded-2xl shadow-sm">
          <span className="text-[10px] font-extrabold uppercase text-zinc-400 block">Check-ins Hoje</span>
          <div className="flex items-center justify-between mt-1">
            <span className="text-2xl font-black text-emerald-500">{checkins.length}</span>
            <QrCode className="w-6 h-6 text-emerald-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 rounded-2xl shadow-sm">
          <span className="text-[10px] font-extrabold uppercase text-zinc-400 block">Servidor de Dados</span>
          <div className="flex items-center justify-between mt-1">
            <span className="text-xl font-black text-amber-500">Node + MongoDB</span>
            <Flame className="w-6 h-6 text-amber-500" />
          </div>
        </div>

        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 rounded-2xl shadow-sm">
          <span className="text-[10px] font-extrabold uppercase text-zinc-400 block">Vitrine</span>
          <div className="flex items-center justify-between mt-1">
            <span className="text-2xl font-black text-zinc-900 dark:text-white">{PRODUCTS.length}</span>
            <DollarSign className="w-6 h-6 text-emerald-500" />
          </div>
        </div>
      </div>

      {/* Navigation Subtabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2">
        <button
          onClick={() => setActiveTab('workouts')}
          className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase transition-all flex items-center gap-2 ${
            activeTab === 'workouts'
              ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
              : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-red-600'
          }`}
        >
          <Dumbbell className="w-4 h-4" />
          Montar Fichas de Treinos
        </button>

        <button
          onClick={() => setActiveTab('wellhub')}
          className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase transition-all flex items-center gap-2 ${
            activeTab === 'wellhub'
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/30'
              : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-emerald-500'
          }`}
        >
          <QrCode className="w-4 h-4" />
          Validador Wellhub
        </button>

        <button
          onClick={() => setActiveTab('direct')}
          className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase transition-all flex items-center gap-2 ${
            activeTab === 'direct'
              ? 'bg-amber-600 text-white shadow-lg shadow-amber-600/30'
              : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-amber-500'
          }`}
        >
          <Users className="w-4 h-4" />
          Alunos Cadastrados ({registeredUsers.length})
        </button>

        <button
          onClick={() => setActiveTab('stock')}
          className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase transition-all flex items-center gap-2 ${
            activeTab === 'stock'
              ? 'bg-zinc-800 text-white shadow-lg'
              : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400'
          }`}
        >
          <Code className="w-4 h-4" />
          Estoque
        </button>
      </div>

      {/* TAB 0: ADMIN WORKOUT MANAGEMENT */}
      {activeTab === 'workouts' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-3xl shadow-sm space-y-6">
            
            {/* Student Selector Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
              <div>
                <h3 className="font-black uppercase text-base text-zinc-900 dark:text-white flex items-center gap-2">
                  <Edit3 className="w-5 h-5 text-red-600" />
                  Gerenciador de Treinos dos Alunos
                </h3>
                <p className="text-xs text-zinc-500 mt-1">
                  Selecione o aluno e monte a ficha A/B/C/D personalizada ou aplique modelos em 1 clique.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-2">
                  <label className="text-xs font-black uppercase text-zinc-400 shrink-0">Aluno Alvo:</label>
                  <select
                    value={selectedUser.id}
                    onChange={(e) => {
                      const u = registeredUsers.find((usr) => usr.id === e.target.value);
                      if (u) handleSelectUserToEdit(u);
                    }}
                    className="bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 px-4 py-2.5 rounded-xl font-bold text-xs focus:outline-none focus:border-red-500 min-w-[220px]"
                  >
                    {registeredUsers.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.name} ({u.role === 'admin' ? 'Admin' : u.planName || 'Aluno'})
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  onClick={handleSaveWorkouts}
                  disabled={loading}
                  className="bg-red-600 hover:bg-red-700 text-white font-black px-6 py-2.5 rounded-xl uppercase text-xs flex items-center gap-2 shadow-lg shadow-red-600/30 disabled:opacity-50 shrink-0"
                >
                  <Save className="w-4 h-4" />
                  {loading ? 'Salvando...' : 'Salvar Ficha no Servidor'}
                </button>
              </div>
            </div>

            {/* Selected User Info Banner */}
            <div className="bg-zinc-50 dark:bg-zinc-800/60 p-4 rounded-2xl flex flex-wrap items-center justify-between gap-4 border border-zinc-200 dark:border-zinc-700/60">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-600 text-white font-black flex items-center justify-center text-sm shadow-md">
                  {selectedUser.name?.charAt(0)}
                </div>
                <div>
                  <p className="text-xs font-black text-zinc-900 dark:text-white">{selectedUser.name}</p>
                  <p className="text-[10px] text-zinc-400 font-mono">ID: {selectedUser.id} | Email: {selectedUser.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300 px-3 py-1 rounded-full">
                  Ficha do Aluno
                </span>
                <span className="text-[10px] font-black uppercase bg-emerald-500/10 text-emerald-500 px-3 py-1 rounded-full border border-emerald-500/20">
                  Total Exercícios: {editingRoutines.reduce((acc, r) => acc + (r.exercises?.length || 0), 0)}
                </span>
              </div>
            </div>

            {saveSuccessMsg && (
              <div className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2 ${
                saveSuccessMsg.includes('✅') || saveSuccessMsg.includes('🚀')
                  ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-500'
                  : 'bg-amber-500/10 border border-amber-500/30 text-amber-500'
              }`}>
                <CheckCircle2 className="w-4 h-4" />
                <span>{saveSuccessMsg}</span>
              </div>
            )}

            {/* QUICK TEMPLATES / MODELOS DE FICHA PRONTA */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-red-950/20 via-zinc-900/40 to-zinc-900/20 border border-red-900/30 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase text-red-500 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> Gerador Inteligente - Fichas Prontas de 1-Clique:
                </span>
                <span className="text-[10px] text-zinc-400 uppercase font-bold hidden sm:inline">Preenche A, B, C, D instantaneamente</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  onClick={() => applyPresetFullWorkout('hipertrofia')}
                  className="bg-zinc-800 hover:bg-red-600 text-white p-3 rounded-xl border border-zinc-700 text-left transition-all group shadow-sm"
                >
                  <div className="font-black text-xs uppercase flex items-center justify-between">
                    <span>💪 Hipertrofia ABC+D</span>
                    <Zap className="w-3.5 h-3.5 text-amber-400 group-hover:text-white" />
                  </div>
                  <p className="text-[10px] text-zinc-400 group-hover:text-zinc-100 mt-1">
                    Divisão clássica de massa muscular (Peito, Costas, Pernas, Ombros)
                  </p>
                </button>

                <button
                  onClick={() => applyPresetFullWorkout('iniciante')}
                  className="bg-zinc-800 hover:bg-emerald-600 text-white p-3 rounded-xl border border-zinc-700 text-left transition-all group shadow-sm"
                >
                  <div className="font-black text-xs uppercase flex items-center justify-between">
                    <span>🌱 Adaptação Iniciante</span>
                    <Zap className="w-3.5 h-3.5 text-emerald-400 group-hover:text-white" />
                  </div>
                  <p className="text-[10px] text-zinc-400 group-hover:text-zinc-100 mt-1">
                    Máquinas e exercícios guiados para quem está começando
                  </p>
                </button>

                <button
                  onClick={() => applyPresetFullWorkout('emagrecimento')}
                  className="bg-zinc-800 hover:bg-amber-600 text-white p-3 rounded-xl border border-zinc-700 text-left transition-all group shadow-sm"
                >
                  <div className="font-black text-xs uppercase flex items-center justify-between">
                    <span>🔥 Definição & HIIT</span>
                    <Zap className="w-3.5 h-3.5 text-amber-400 group-hover:text-white" />
                  </div>
                  <p className="text-[10px] text-zinc-400 group-hover:text-zinc-100 mt-1">
                    Fullbody, treino metabólico e condicionamento rápido
                  </p>
                </button>
              </div>
            </div>

            {/* CATEGORY SELECTOR & ACTION BAR */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-3">
              <div className="flex items-center gap-2">
                {(['A', 'B', 'C', 'D'] as const).map((cat) => {
                  const count = editingRoutines.find(r => r.category === cat)?.exercises?.length || 0;
                  return (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-black uppercase transition-all flex items-center gap-1.5 ${
                        activeCategory === cat
                          ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                          : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                      }`}
                    >
                      <span>Treino {cat}</span>
                      <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                        activeCategory === cat ? 'bg-black/30 text-white' : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-500'
                      }`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowCatalogModal(true)}
                  className="bg-amber-600 hover:bg-amber-700 text-white px-3.5 py-2 rounded-xl text-xs font-black uppercase flex items-center gap-1.5 shadow-sm transition-all"
                >
                  <Filter className="w-3.5 h-3.5" />
                  Biblioteca de Exercícios ({EXERCISE_CATALOG.length})
                </button>

                <button
                  onClick={clearCurrentCategory}
                  className="bg-zinc-100 dark:bg-zinc-800 hover:bg-red-600 hover:text-white text-zinc-500 px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1"
                  title="Limpar exercícios desta categoria"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Limpar {activeCategory}
                </button>
              </div>
            </div>

            {/* Routine Title & Description Inputs */}
            {currentRoutineToEdit && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 bg-zinc-50 dark:bg-zinc-800/40 p-3 rounded-2xl border border-zinc-200 dark:border-zinc-800">
                <div className="md:col-span-1">
                  <label className="text-[10px] font-bold uppercase text-zinc-400 block mb-1">Título da Ficha ({activeCategory})</label>
                  <input
                    type="text"
                    value={currentRoutineToEdit.title}
                    onChange={(e) => {
                      const val = e.target.value;
                      setEditingRoutines((prev) =>
                        prev.map((r) => (r.category === activeCategory ? { ...r, title: val } : r))
                      );
                    }}
                    className="w-full px-3 py-1.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 font-black text-xs focus:outline-none focus:border-red-500"
                    placeholder="Ex: Treino A - Peitoral e Tríceps"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="text-[10px] font-bold uppercase text-zinc-400 block mb-1">Orientações & Foco do Professor</label>
                  <input
                    type="text"
                    value={currentRoutineToEdit.description || ''}
                    onChange={(e) => {
                      const val = e.target.value;
                      setEditingRoutines((prev) =>
                        prev.map((r) => (r.category === activeCategory ? { ...r, description: val } : r))
                      );
                    }}
                    className="w-full px-3 py-1.5 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 font-bold text-xs focus:outline-none focus:border-red-500"
                    placeholder="Ex: Foco em hipertrofia com carga moderada e descanso de 45 a 60 segundos"
                  />
                </div>
              </div>
            )}

            {/* Exercises List */}
            {currentRoutineToEdit ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-black text-sm uppercase text-zinc-900 dark:text-white flex items-center gap-2">
                    <Dumbbell className="w-4 h-4 text-red-600" />
                    Exercícios do {currentRoutineToEdit.title} ({currentRoutineToEdit.exercises.length})
                  </h4>
                  <button
                    onClick={() => handleAddExercise()}
                    className="bg-red-600 hover:bg-red-700 text-white px-3.5 py-1.5 rounded-xl text-xs font-extrabold uppercase flex items-center gap-1 shadow-md shadow-red-600/20"
                  >
                    <Plus className="w-4 h-4" /> Adicionar Exercício Manual
                  </button>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm">
                  {currentRoutineToEdit.exercises.length === 0 ? (
                    <div className="p-8 text-center bg-zinc-50 dark:bg-zinc-800/40">
                      <Dumbbell className="w-10 h-10 text-zinc-400 mx-auto mb-2" />
                      <p className="text-sm font-black text-zinc-700 dark:text-zinc-200">Nenhum exercício neste treino.</p>
                      <p className="text-xs text-zinc-400 mt-1 max-w-md mx-auto">
                        Clique em "Biblioteca de Exercícios" para escolher ou clique no botão acima em "Gerador Inteligente" para preencher automaticamente.
                      </p>
                    </div>
                  ) : (
                    <table className="w-full text-left border-collapse text-xs">
                      <thead className="bg-zinc-100 dark:bg-zinc-800/90 text-zinc-500 font-extrabold uppercase text-[10px] tracking-wider border-b border-zinc-200 dark:border-zinc-800">
                        <tr>
                          <th className="py-3.5 px-3 w-10 text-center">#</th>
                          <th className="py-3.5 px-3 min-w-[200px]">Nome do Exercício</th>
                          <th className="py-3.5 px-3 min-w-[120px] text-center">Séries × Reps</th>
                          <th className="py-3.5 px-3 w-28 text-center">Carga (kg)</th>
                          <th className="py-3.5 px-3 min-w-[220px]">Orientações do Professor</th>
                          <th className="py-3.5 px-3 w-12 text-center">Ação</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800/80 font-medium">
                        {currentRoutineToEdit.exercises.map((ex, idx) => (
                          <tr key={ex.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors">
                            <td className="py-3 px-3 text-center font-mono font-black text-zinc-400 text-xs">
                              {(idx + 1).toString().padStart(2, '0')}
                            </td>
                            <td className="py-3 px-3">
                              <input
                                type="text"
                                value={ex.name}
                                onChange={(e) => handleUpdateExerciseField(ex.id, 'name', e.target.value)}
                                className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 font-black text-xs focus:outline-none focus:border-red-500"
                                placeholder="Nome do exercício"
                              />
                            </td>
                            <td className="py-3 px-3 text-center">
                              <input
                                type="text"
                                value={ex.reps}
                                onChange={(e) => handleUpdateExerciseField(ex.id, 'reps', e.target.value)}
                                className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 font-bold text-xs text-center focus:outline-none focus:border-red-500"
                                placeholder="4x10-12"
                              />
                            </td>
                            <td className="py-3 px-3 text-center">
                              <input
                                type="number"
                                value={ex.targetWeightKg || 0}
                                onChange={(e) => handleUpdateExerciseField(ex.id, 'targetWeightKg', Number(e.target.value))}
                                className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 font-black text-xs text-center focus:outline-none focus:border-red-500"
                                placeholder="0"
                              />
                            </td>
                            <td className="py-3 px-3">
                              <input
                                type="text"
                                value={ex.notes || ''}
                                onChange={(e) => handleUpdateExerciseField(ex.id, 'notes', e.target.value)}
                                className="w-full px-2.5 py-1.5 rounded-lg bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/30 text-[11px] font-bold text-amber-700 dark:text-amber-400 focus:outline-none focus:border-amber-500"
                                placeholder="💡 Dicas/Cadência (ex: Pausa 45s)"
                              />
                            </td>
                            <td className="py-3 px-3 text-center">
                              <button
                                onClick={() => handleDeleteExercise(ex.id)}
                                className="p-2 rounded-lg bg-red-500/10 hover:bg-red-600 text-red-500 hover:text-white transition-colors"
                                title="Remover exercício"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            ) : (
              <p className="text-xs text-zinc-400">Carregando treinos...</p>
            )}
          </div>
        </div>
      )}

      {/* MODAL / DRAWER DA BIBLIOTECA DE EXERCÍCIOS */}
      {showCatalogModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl w-full max-w-3xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <div>
                <h3 className="font-black uppercase text-base text-zinc-900 dark:text-white flex items-center gap-2">
                  <Dumbbell className="w-5 h-5 text-red-600" />
                  Biblioteca de Exercícios Acadêmicos
                </h3>
                <p className="text-xs text-zinc-500">
                  Clique em um exercício para incluir no Treino {activeCategory} do aluno selecionado.
                </p>
              </div>

              <button
                onClick={() => setShowCatalogModal(false)}
                className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:text-red-600 font-black text-sm flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            {/* Filter Tabs */}
            <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 space-y-3 bg-zinc-50 dark:bg-zinc-800/50">
              <div className="flex items-center gap-2 overflow-x-auto text-xs pb-1">
                {['Todos', 'Peito/Tríceps', 'Costas/Bíceps', 'Pernas/Glúteos', 'Ombros/Trapézio', 'Core/Cardio'].map((grp) => (
                  <button
                    key={grp}
                    onClick={() => setCatalogFilterGroup(grp)}
                    className={`px-3 py-1.5 rounded-xl font-bold uppercase text-[11px] shrink-0 transition-all ${
                      catalogFilterGroup === grp
                        ? 'bg-red-600 text-white'
                        : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-300'
                    }`}
                  >
                    {grp}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Pesquisar exercício por nome (ex: Supino, Puxada, Agachamento)..."
                  value={catalogSearch}
                  onChange={(e) => setCatalogSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-xs font-bold focus:outline-none focus:border-red-500"
                />
              </div>
            </div>

            {/* Catalog List */}
            <div className="flex-1 overflow-y-auto p-4 divide-y divide-zinc-200 dark:divide-zinc-800/60">
              {filteredCatalog.length === 0 ? (
                <div className="p-8 text-center text-zinc-400 text-xs font-bold">
                  Nenhum exercício encontrado.
                </div>
              ) : (
                filteredCatalog.map((ex, idx) => (
                  <div
                    key={idx}
                    className="py-3 flex items-center justify-between hover:bg-zinc-50 dark:hover:bg-zinc-800/30 px-2 rounded-xl transition-colors gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-black text-xs text-zinc-900 dark:text-white">{ex.name}</span>
                        <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-500">
                          {ex.group}
                        </span>
                      </div>
                      <p className="text-[11px] text-amber-600 dark:text-amber-400 mt-0.5">
                        Séries: <strong>{ex.sets}x {ex.reps}</strong> • Carga padrão: <strong>{ex.weight}kg</strong> • {ex.notes}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        handleAddExercise({
                          name: ex.name,
                          sets: ex.sets,
                          reps: ex.reps,
                          targetWeightKg: ex.weight,
                          notes: ex.notes
                        });
                      }}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-xl font-black text-xs uppercase flex items-center gap-1 shrink-0 shadow-sm"
                    >
                      <Plus className="w-3.5 h-3.5" /> Adicionar
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 flex items-center justify-between text-xs">
              <span className="text-zinc-400 font-bold">Mostrando {filteredCatalog.length} de {EXERCISE_CATALOG.length} exercícios</span>
              <button
                onClick={() => setShowCatalogModal(false)}
                className="bg-zinc-800 text-white font-bold px-4 py-2 rounded-xl uppercase text-xs"
              >
                Concluir
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 1: WELLHUB VALIDATOR */}
      {activeTab === 'wellhub' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-3xl shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-black uppercase text-base text-zinc-900 dark:text-white flex items-center gap-2">
                  <QrCode className="w-5 h-5 text-emerald-500" />
                  Validador Wellhub / Gympass
                </h3>
                <p className="text-xs text-zinc-500">
                  Insira o token do aluno para liberar acesso na catraca.
                </p>
              </div>
            </div>

            <form onSubmit={handleValidateToken} className="flex flex-col sm:flex-row items-center gap-3">
              <input
                type="text"
                placeholder="Token do Aluno (Ex: GP-98234107)"
                value={gympassInputToken}
                onChange={(e) => setGympassInputToken(e.target.value)}
                className="flex-1 w-full px-4 py-3 rounded-2xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-bold focus:outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                disabled={isValidating}
                className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-2xl font-black text-xs uppercase flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30 shrink-0"
              >
                {isValidating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                Validar Token
              </button>
            </form>

            {validationResult && (
              <div
                className={`p-4 rounded-2xl border text-xs font-bold ${
                  validationResult.success
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600'
                    : 'bg-red-500/10 border-red-500/30 text-red-600'
                }`}
              >
                {validationResult.message || validationResult.error}
              </div>
            )}
          </div>

          {/* Check-in History */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm">
            <div className="p-5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <h3 className="font-black text-sm uppercase text-zinc-900 dark:text-white">Histórico de Check-ins</h3>
              <span className="text-xs text-zinc-400">Total: {checkins.length}</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-100 dark:bg-zinc-800/80 text-zinc-500 font-extrabold uppercase text-[10px]">
                  <tr>
                    <th className="p-4">Aluno</th>
                    <th className="p-4">ID</th>
                    <th className="p-4">Plano</th>
                    <th className="p-4">Token</th>
                    <th className="p-4">Horário</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 font-medium">
                  {checkins.map((chk) => (
                    <tr key={chk.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                      <td className="p-4 font-black text-zinc-900 dark:text-white">{chk.studentName}</td>
                      <td className="p-4 font-mono">{chk.gympassId}</td>
                      <td className="p-4 text-emerald-600 font-bold">{chk.planType}</td>
                      <td className="p-4 font-mono font-bold text-zinc-500">{chk.token}</td>
                      <td className="p-4 text-zinc-400">{chk.timestamp}</td>
                      <td className="p-4">
                        <span className="bg-emerald-500/10 text-emerald-500 px-2.5 py-1 rounded-full font-black text-[10px] uppercase">
                          {chk.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: STUDENT CATEGORY CONTROL */}
      {activeTab === 'direct' && (
        <StudentCategoryControl
          registeredUsers={registeredUsers}
          checkins={checkins}
          onSelectStudentForWorkout={(user) => {
            handleSelectUserToEdit(user);
            setActiveTab('workouts');
          }}
          onUpdateUserRole={(userId, newRole, newPlan) => {
            if (updateUserRole) {
              updateUserRole(userId, newRole, newPlan);
            }
          }}
        />
      )}

      {/* TAB 3: STOCK */}
      {activeTab === 'stock' && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-black uppercase text-base text-zinc-900 dark:text-white">
                Vitrine - Produtos em Estoque
              </h3>
              <p className="text-xs text-zinc-500 mt-1">
                Produtos disponíveis no catálogo da academia.
              </p>
            </div>
            <button
              onClick={openGuideModal}
              className="bg-red-600 text-white px-5 py-2.5 rounded-xl font-black text-xs uppercase flex items-center gap-2 shrink-0 shadow-md"
            >
              Ver Instruções
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {PRODUCTS.map((prod) => (
              <div
                key={prod.id}
                className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center gap-4"
              >
                <img src={prod.image} alt={prod.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-black text-xs truncate text-zinc-900 dark:text-white">{prod.name}</p>
                  <p className="text-[10px] text-zinc-400 uppercase font-bold mt-0.5">{prod.category}</p>
                  <p className="text-xs font-black text-red-600 dark:text-red-400 mt-1">
                    R$ {prod.price.toFixed(2)}
                  </p>
                </div>
                <span className="text-[10px] font-black bg-emerald-500/10 text-emerald-500 px-2 py-1 rounded-lg">
                  Em Estoque
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
