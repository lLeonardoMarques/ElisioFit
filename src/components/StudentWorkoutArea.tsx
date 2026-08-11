import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { WorkoutRoutine, Exercise } from '../types';
import { 
  Dumbbell, 
  Check, 
  Calendar, 
  Flame, 
  Award, 
  RotateCcw, 
  CheckCircle, 
  RefreshCw, 
  Plus, 
  Minus,
  LogIn,
  UserPlus,
  ShieldAlert,
  Sparkles
} from 'lucide-react';

interface StudentWorkoutAreaProps {
  openLoginModal?: (mode?: 'login' | 'register') => void;
}

export const StudentWorkoutArea: React.FC<StudentWorkoutAreaProps> = ({ openLoginModal }) => {
  const { currentUser, getUserWorkouts } = useAuth();
  const userId = currentUser?.id || 'admin-master-1';
  
  const [routines, setRoutines] = useState<WorkoutRoutine[]>(() => getUserWorkouts(userId));
  const [activeCategory, setActiveCategory] = useState<'A' | 'B' | 'C' | 'D'>('A');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  // URL do backend
  const API_URL = (import.meta as any).env?.VITE_API_URL || 'https://elisiofitness-api.onrender.com';

  // Carregar treinos do backend
  const loadWorkouts = async (silent = false) => {
    if (!userId) return;

    if (!silent) setLoading(true);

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
          exercises: w.exercises.map((ex: any) => ({
            id: ex.id || `ex-${Date.now()}`,
            name: ex.name || 'Exercício',
            sets: ex.sets || 3,
            reps: ex.reps || '10-12',
            targetWeightKg: ex.targetWeightKg || 0,
            completed: ex.completed || false,
            notes: ex.notes || ''
          }))
        }));

        setRoutines(formattedRoutines);
      } else if (!silent) {
        const local = getUserWorkouts(userId);
        if (local && local.length > 0) {
          setRoutines(local);
        }
      }
    } catch (err) {
      if (!silent) {
        console.error('Erro ao carregar treinos:', err);
        const local = getUserWorkouts(userId);
        setRoutines(local || []);
      }
    } finally {
      if (!silent) setLoading(false);
    }
  };

  // Salvar treinos no backend
  const saveWorkouts = async (updatedRoutines: WorkoutRoutine[]) => {
    if (!userId) return;

    setSaving(true);
    try {
      await fetch(`${API_URL}/api/workouts/${userId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          workouts: updatedRoutines.map(r => ({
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
    } catch (err) {
      console.error('Erro ao salvar treinos:', err);
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    loadWorkouts(false);

    // Sincronização automática em segundo plano sem que o usuário perceba
    const autoSyncInterval = setInterval(() => {
      loadWorkouts(true);
    }, 5000);

    return () => clearInterval(autoSyncInterval);
  }, [userId]);

  const currentRoutine = routines.find(r => r.category === activeCategory) || routines[0];

  // Toggle exercício completo
  const toggleExercise = async (exerciseId: string) => {
    if (!currentRoutine) return;

    const updated = routines.map((r) => {
      if (r.category === currentRoutine.category) {
        return {
          ...r,
          exercises: r.exercises.map((ex) =>
            ex.id === exerciseId ? { ...ex, completed: !ex.completed } : ex
          )
        };
      }
      return r;
    });

    setRoutines(updated);
    await saveWorkouts(updated);
  };

  // Resetar todos os exercícios da aba ativa para o treino de hoje
  const resetRoutineProgress = async () => {
    if (!currentRoutine) return;

    const updated = routines.map((r) => {
      if (r.category === currentRoutine.category) {
        return {
          ...r,
          exercises: r.exercises.map((ex) => ({ ...ex, completed: false }))
        };
      }
      return r;
    });

    setRoutines(updated);
    await saveWorkouts(updated);
  };

  // Ajustar peso do exercício
  const updateWeight = async (exerciseId: string, delta: number) => {
    if (!currentRoutine) return;

    const updated = routines.map((r) => {
      if (r.category === currentRoutine.category) {
        return {
          ...r,
          exercises: r.exercises.map((ex) => {
            if (ex.id === exerciseId) {
              const currentWeight = ex.targetWeightKg || 0;
              const newWeight = Math.max(0, currentWeight + delta);
              return { ...ex, targetWeightKg: newWeight };
            }
            return ex;
          })
        };
      }
      return r;
    });

    setRoutines(updated);
    await saveWorkouts(updated);
  };

  const completedCount = currentRoutine?.exercises?.filter((ex) => ex.completed).length || 0;
  const totalExercises = currentRoutine?.exercises?.length || 1;
  const progressPercent = Math.round((completedCount / totalExercises) * 100);

  if (loading && routines.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <RefreshCw className="w-10 h-10 text-red-600 animate-spin mx-auto mb-3" />
          <p className="text-zinc-500 dark:text-zinc-400 text-sm font-bold">Carregando seus treinos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Banner para visitantes sem login */}
      {!currentUser && (
        <div className="bg-gradient-to-r from-red-950/90 via-zinc-900 to-amber-950/90 border border-red-800/60 rounded-3xl p-5 md:p-6 text-white shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center font-black shrink-0 shadow-lg shadow-red-600/40">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-black text-sm md:text-base uppercase tracking-tight">
                  Área do Aluno (Modo Visitante)
                </h3>
                <span className="bg-amber-500 text-black text-[9px] font-black px-2 py-0.5 rounded-full uppercase">
                  Demonstração
                </span>
              </div>
              <p className="text-xs text-zinc-300 mt-1">
                Acesse sua conta ou crie um cadastro gratuito para salvar seus pesos, séries concluídas e ficha personalizada.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 w-full md:w-auto">
            <button
              onClick={() => openLoginModal?.('login')}
              className="flex-1 md:flex-initial bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-2.5 rounded-xl text-xs font-black uppercase flex items-center justify-center gap-1.5 border border-zinc-700 transition-all"
            >
              <LogIn className="w-4 h-4 text-red-500" />
              Entrar
            </button>
            <button
              onClick={() => openLoginModal?.('register')}
              className="flex-1 md:flex-initial bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-xl text-xs font-black uppercase flex items-center justify-center gap-1.5 shadow-md shadow-red-600/30 transition-all"
            >
              <UserPlus className="w-4 h-4" />
              Cadastrar-se
            </button>
          </div>
        </div>
      )}

      {/* Header do Aluno */}
      <div className="bg-gradient-to-r from-zinc-900 via-zinc-900 to-red-950 text-white rounded-3xl p-6 md:p-8 border border-zinc-800 shadow-2xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-red-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center text-white text-2xl font-black shadow-xl shadow-red-600/30 shrink-0">
              {currentUser?.name?.charAt(0) || <Dumbbell className="w-8 h-8" />}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl md:text-2xl font-black uppercase tracking-tight">
                  {currentUser ? currentUser.name : 'Ficha de Treino do Aluno'}
                </h1>
                <span className="bg-red-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase">
                  {currentUser?.role === 'student_gympass' ? 'Wellhub Gold' : 'VIP Elisio'}
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-1 flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-red-500" />
                Matrícula: <strong className="text-zinc-200">{currentUser?.matriculaNumber || currentUser?.gympassId || 'EF-2026-8842'}</strong>
                {saving && <span className="text-amber-400 text-[10px] font-bold animate-pulse">• Salvando...</span>}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 text-[10px] font-black uppercase text-emerald-400 bg-emerald-950/50 border border-emerald-800/60 px-3 py-2 rounded-xl shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Auto-Sync Ativo
            </div>

            <button
              onClick={() => loadWorkouts(false)}
              className="bg-white/10 hover:bg-white/20 text-white px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border border-white/10"
            >
              <RefreshCw className="w-4 h-4" /> Atualizar
            </button>
            <div className="bg-black/40 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10 text-center">
              <span className="text-[10px] text-zinc-400 uppercase font-bold block">Frequência</span>
              <span className="text-base font-black text-amber-400 flex items-center justify-center gap-1">
                <Flame className="w-4 h-4 fill-amber-400" /> 5x /sem
              </span>
            </div>
            <div className="bg-black/40 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10 text-center">
              <span className="text-[10px] text-zinc-400 uppercase font-bold block">Concluídos</span>
              <span className="text-base font-black text-emerald-400 flex items-center justify-center gap-1">
                <Award className="w-4 h-4" /> {completedCount}/{totalExercises}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Full-Width Workout Content */}
      <div className="space-y-6">
        {/* Category Tabs */}
        <div className="flex items-center gap-2 bg-zinc-100 dark:bg-zinc-900 p-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-x-auto">
          {(['A', 'B', 'C', 'D'] as const).map((cat) => {
            const r = routines.find(item => item.category === cat);
            const exCount = r?.exercises?.length || 0;
            const isDone = exCount > 0 && r?.exercises?.every(e => e.completed);

            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-xl text-xs md:text-sm font-black uppercase transition-all flex items-center gap-2 shrink-0 ${
                  activeCategory === cat
                    ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400 bg-white dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/50'
                }`}
              >
                <span>Treino {cat}</span>
                {isDone && <CheckCircle className="w-4 h-4 text-emerald-300" />}
              </button>
            );
          })}
        </div>

        {/* Routine Title Banner */}
        {currentRoutine && (
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-3xl shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg md:text-xl font-black uppercase text-zinc-900 dark:text-white flex items-center gap-2">
                  <Dumbbell className="w-5 h-5 text-red-600" />
                  {currentRoutine.title || `Treino ${currentRoutine.category}`}
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  {currentRoutine.description || 'Ficha de treino personalizada'}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={resetRoutineProgress}
                  className="text-[11px] font-extrabold uppercase text-zinc-500 hover:text-red-600 dark:hover:text-red-400 flex items-center gap-1.5 transition-colors"
                  title="Reiniciar marcadores para novo treino"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Resetar Hoje
                </button>
                <span className="text-xs font-black text-red-600 bg-red-600/10 px-3 py-1 rounded-full">
                  {progressPercent}% Concluído
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-red-600 to-red-500 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* TABELA DE TREINO OFICIAL */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm">
          {!currentRoutine || currentRoutine.exercises.length === 0 ? (
            <div className="p-10 text-center">
              <Dumbbell className="w-12 h-12 text-zinc-300 dark:text-zinc-600 mx-auto mb-3" />
              <p className="text-zinc-700 dark:text-zinc-300 font-extrabold text-base">Nenhum exercício cadastrado neste treino.</p>
              <p className="text-xs text-zinc-400 mt-1">Seu professor adicionará a ficha em breve.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="bg-zinc-100 dark:bg-zinc-800/90 text-zinc-500 dark:text-zinc-400 font-extrabold uppercase text-[10px] tracking-wider border-b border-zinc-200 dark:border-zinc-800">
                  <tr>
                    <th className="py-3.5 px-4 w-12 text-center">#</th>
                    <th className="py-3.5 px-4 min-w-[200px]">Exercício & Orientações</th>
                    <th className="py-3.5 px-4 text-center min-w-[120px]">Séries × Reps</th>
                    <th className="py-3.5 px-4 text-center min-w-[130px]">Carga Atual</th>
                    <th className="py-3.5 px-4 text-right min-w-[120px]">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800/80 font-medium">
                  {currentRoutine.exercises.map((ex, idx) => (
                    <tr
                      key={ex.id}
                      className={`transition-colors ${
                        ex.completed
                          ? 'bg-emerald-500/5 dark:bg-emerald-950/20'
                          : 'hover:bg-zinc-50 dark:hover:bg-zinc-800/40'
                      }`}
                    >
                      {/* Order Number */}
                      <td className="py-4 px-4 text-center font-mono font-black text-zinc-400 text-xs">
                        {(idx + 1).toString().padStart(2, '0')}
                      </td>

                      {/* Exercise Name + Notes */}
                      <td className="py-4 px-4">
                        <div className={`font-black text-xs md:text-sm uppercase tracking-tight ${
                          ex.completed ? 'line-through text-zinc-400 dark:text-zinc-500' : 'text-zinc-900 dark:text-white'
                        }`}>
                          {ex.name}
                        </div>
                        {ex.notes && (
                          <div className="text-[11px] font-bold text-amber-600 dark:text-amber-400 mt-0.5 flex items-center gap-1">
                            <span>💡 {ex.notes}</span>
                          </div>
                        )}
                      </td>

                      {/* Sets x Reps */}
                      <td className="py-4 px-4 text-center">
                        <span className="inline-block bg-zinc-100 dark:bg-zinc-800 font-black text-zinc-900 dark:text-zinc-200 px-3 py-1 rounded-xl text-xs font-mono shadow-sm border border-zinc-200 dark:border-zinc-700/60">
                          {ex.sets}x {ex.reps}
                        </span>
                      </td>

                      {/* Weight Adjuster */}
                      <td className="py-4 px-4 text-center">
                        <div className="inline-flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800/80 p-1 rounded-xl border border-zinc-200 dark:border-zinc-700/60">
                          <button
                            onClick={() => updateWeight(ex.id, -2)}
                            className="w-7 h-7 rounded-lg bg-white dark:bg-zinc-700 hover:bg-red-600 hover:text-white font-black text-xs flex items-center justify-center transition-colors shadow-sm text-zinc-800 dark:text-white"
                            title="-2kg"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-mono font-black text-xs px-2 min-w-[40px] text-center text-zinc-900 dark:text-white">
                            {ex.targetWeightKg || 0}kg
                          </span>
                          <button
                            onClick={() => updateWeight(ex.id, 2)}
                            className="w-7 h-7 rounded-lg bg-white dark:bg-zinc-700 hover:bg-red-600 hover:text-white font-black text-xs flex items-center justify-center transition-colors shadow-sm text-zinc-800 dark:text-white"
                            title="+2kg"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>

                      {/* Completion Checkbox */}
                      <td className="py-4 px-4 text-right">
                        <button
                          onClick={() => toggleExercise(ex.id)}
                          className={`px-3.5 py-1.5 rounded-xl font-black text-[11px] uppercase transition-all flex items-center gap-1.5 ml-auto ${
                            ex.completed
                              ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                              : 'bg-zinc-100 dark:bg-zinc-800 hover:bg-red-600 hover:text-white text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700'
                          }`}
                        >
                          <Check className={`w-3.5 h-3.5 ${ex.completed ? 'text-white' : 'text-zinc-400'}`} />
                          <span>{ex.completed ? 'Concluído' : 'Concluir'}</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
