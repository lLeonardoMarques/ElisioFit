import React, { useState, useMemo } from 'react';
import { EXERCISES_LIBRARY, CATEGORY_LABELS, ExerciseTemplate } from '../data/exercises';
import { X, Search, Plus, Check, Dumbbell, Filter } from 'lucide-react';

interface ExerciseLibraryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddExercise: (exercise: ExerciseTemplate) => void;
  existingExerciseNames?: string[];
}

export const ExerciseLibraryModal: React.FC<ExerciseLibraryModalProps> = ({
  isOpen,
  onClose,
  onAddExercise,
  existingExerciseNames = [],
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredExercises = useMemo(() => {
    return EXERCISES_LIBRARY.filter((ex) => {
      const matchesSearch =
        ex.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ex.muscleGroup.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (ex.equipment && ex.equipment.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesCategory = selectedCategory === 'all' || ex.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-zinc-50 dark:bg-zinc-900/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-red-600/10 dark:bg-red-500/20 text-red-600 dark:text-red-400 flex items-center justify-center font-black">
              <Dumbbell className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black uppercase text-zinc-900 dark:text-white tracking-tight">
                Biblioteca de Exercícios
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Selecione um exercício pré-configurado para adicionar ao treino
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filters and Search */}
        <div className="p-4 sm:p-6 border-b border-zinc-200 dark:border-zinc-800 space-y-4 bg-white dark:bg-zinc-900">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              placeholder="Buscar por nome do exercício, grupo muscular ou equipamento..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-zinc-100 dark:bg-zinc-800/80 text-zinc-900 dark:text-white rounded-2xl text-xs font-medium border border-transparent focus:border-red-500 outline-none transition-all"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase whitespace-nowrap transition-all ${
                selectedCategory === 'all'
                  ? 'bg-red-600 text-white shadow-sm'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              Todos ({EXERCISES_LIBRARY.length})
            </button>
            {Object.entries(CATEGORY_LABELS).map(([catKey, label]) => (
              <button
                key={catKey}
                onClick={() => setSelectedCategory(catKey)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black uppercase whitespace-nowrap transition-all ${
                  selectedCategory === catKey
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Exercise List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
          {filteredExercises.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <Filter className="w-10 h-10 text-zinc-400 mx-auto opacity-50" />
              <p className="text-sm font-bold text-zinc-500">
                Nenhum exercício encontrado com os filtros aplicados.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredExercises.map((ex) => {
                const isAlreadyAdded = existingExerciseNames.some(
                  (name) => name.toLowerCase() === ex.name.toLowerCase()
                );

                return (
                  <div
                    key={ex.id}
                    className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                      isAlreadyAdded
                        ? 'bg-zinc-50 dark:bg-zinc-900/30 border-zinc-200 dark:border-zinc-800/50 opacity-60'
                        : 'bg-zinc-50 dark:bg-zinc-800/40 border-zinc-200 dark:border-zinc-700/60 hover:border-red-500/50 hover:bg-zinc-100 dark:hover:bg-zinc-800/80'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-black text-sm text-zinc-900 dark:text-white leading-tight">
                          {ex.name}
                        </h4>
                        <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-red-500/10 text-red-600 dark:text-red-400 shrink-0">
                          {ex.muscleGroup}
                        </span>
                      </div>
                      {ex.description && (
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2">
                          {ex.description}
                        </p>
                      )}
                      <div className="flex items-center gap-3 mt-3 text-[11px] font-semibold text-zinc-500 dark:text-zinc-400">
                        <span>Séries: <strong className="text-zinc-800 dark:text-zinc-200">{ex.defaultSets}</strong></span>
                        <span>Reps: <strong className="text-zinc-800 dark:text-zinc-200">{ex.defaultReps}</strong></span>
                        {ex.equipment && (
                          <span className="truncate">Equip: <strong className="text-zinc-800 dark:text-zinc-200">{ex.equipment}</strong></span>
                        )}
                      </div>
                    </div>

                    <button
                      disabled={isAlreadyAdded}
                      onClick={() => {
                        onAddExercise(ex);
                      }}
                      className={`mt-4 w-full py-2 px-3 rounded-xl text-xs font-black uppercase flex items-center justify-center gap-2 transition-all ${
                        isAlreadyAdded
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 cursor-not-allowed'
                          : 'bg-red-600 hover:bg-red-700 text-white shadow-md active:scale-98'
                      }`}
                    >
                      {isAlreadyAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          Já Adicionado
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4" />
                          Adicionar ao Treino
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-white font-black text-xs uppercase hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
