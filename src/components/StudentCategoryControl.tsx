import React, { useState } from 'react';
import { User, UserRole, GympassCheckin } from '../types';
import { 
  Users, 
  QrCode, 
  Dumbbell, 
  Search, 
  Filter, 
  CheckCircle2, 
  Award, 
  ChevronRight, 
  Phone, 
  Mail, 
  Calendar, 
  ShieldCheck, 
  Plus, 
  UserCheck, 
  Sparkles,
  ArrowUpDown,
  RefreshCw,
  Zap,
  Info
} from 'lucide-react';

interface StudentCategoryControlProps {
  registeredUsers: User[];
  checkins: GympassCheckin[];
  onSelectStudentForWorkout: (user: User) => void;
  onUpdateUserRole?: (userId: string, newRole: UserRole, newPlan?: string) => void;
}

export const StudentCategoryControl: React.FC<StudentCategoryControlProps> = ({
  registeredUsers,
  checkins,
  onSelectStudentForWorkout,
  onUpdateUserRole
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'gympass' | 'direct' | 'admin'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'ativo' | 'pendente' | 'suspenso'>('all');
  const [selectedStudentDetail, setSelectedStudentDetail] = useState<User | null>(null);
  const [editingPlanUser, setEditingPlanUser] = useState<User | null>(null);
  const [newRole, setNewRole] = useState<UserRole>('student_gympass');
  const [newPlanName, setNewPlanName] = useState('Wellhub Gold');

  // Categorização
  const gympassStudents = registeredUsers.filter(u => u.role === 'student_gympass');
  const directStudents = registeredUsers.filter(u => u.role === 'student_direct' || u.role === 'guest');
  const adminUsers = registeredUsers.filter(u => u.role === 'admin');

  // Filtro completo
  const filteredUsers = registeredUsers.filter(user => {
    // Categoria
    if (selectedCategory === 'gympass' && user.role !== 'student_gympass') return false;
    if (selectedCategory === 'direct' && (user.role !== 'student_direct' && user.role !== 'guest')) return false;
    if (selectedCategory === 'admin' && user.role !== 'admin') return false;

    // Status
    if (statusFilter !== 'all' && (user.status || 'ativo') !== statusFilter) return false;

    // Busca
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = user.name?.toLowerCase().includes(q);
      const matchEmail = user.email?.toLowerCase().includes(q);
      const matchGympass = user.gympassId?.toLowerCase().includes(q);
      const matchMatricula = user.matriculaNumber?.toLowerCase().includes(q);
      const matchPhone = user.phone?.includes(q);
      return matchName || matchEmail || matchGympass || matchMatricula || matchPhone;
    }

    return true;
  });

  const handleApplyRoleChange = (userId: string) => {
    if (onUpdateUserRole) {
      onUpdateUserRole(userId, newRole, newPlanName);
    }
    setEditingPlanUser(null);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner Control */}
      <div className="bg-gradient-to-r from-zinc-900 via-zinc-900 to-amber-950 border border-zinc-800 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-600 text-white flex items-center justify-center shadow-lg shadow-amber-600/30 shrink-0">
              <Users className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl md:text-2xl font-black uppercase tracking-tight">Controle Geral de Alunos</h2>
                <span className="bg-amber-600 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase">
                  Gestão Por Categoria
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-1">
                Acompanhe e gerencie alunos divididos entre parceiros Wellhub/Gympass e alunos diretos da academia.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[10px] font-black uppercase text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-3.5 py-2 rounded-2xl shadow-inner shrink-0">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Sincronização Automática em Segundo Plano
          </div>
        </div>
      </div>

      {/* KPI Cards por Categoria */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`p-5 rounded-2xl border text-left transition-all relative overflow-hidden ${
            selectedCategory === 'all'
              ? 'bg-zinc-900 border-zinc-700 text-white shadow-xl ring-2 ring-red-500'
              : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold uppercase text-zinc-400">Total de Alunos</span>
            <Users className="w-5 h-5 text-red-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-black">{registeredUsers.length}</span>
            <span className="text-xs text-zinc-400 font-bold">cadastrados</span>
          </div>
          <div className="mt-2 text-[11px] font-bold text-emerald-500 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> 100% ativos no sistema
          </div>
        </button>

        <button
          onClick={() => setSelectedCategory('gympass')}
          className={`p-5 rounded-2xl border text-left transition-all relative overflow-hidden ${
            selectedCategory === 'gympass'
              ? 'bg-emerald-950/80 border-emerald-600 text-white shadow-xl ring-2 ring-emerald-500'
              : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:border-emerald-500/50'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold uppercase text-emerald-500">Alunos Wellhub / Gympass</span>
            <QrCode className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-black text-emerald-500 dark:text-emerald-400">{gympassStudents.length}</span>
            <span className="text-xs text-zinc-400 font-bold">
              ({Math.round((gympassStudents.length / (registeredUsers.length || 1)) * 100)}%)
            </span>
          </div>
          <div className="mt-2 text-[11px] font-bold text-emerald-400 flex items-center gap-1">
            <Zap className="w-3.5 h-3.5" /> Validados via Token
          </div>
        </button>

        <button
          onClick={() => setSelectedCategory('direct')}
          className={`p-5 rounded-2xl border text-left transition-all relative overflow-hidden ${
            selectedCategory === 'direct'
              ? 'bg-amber-950/80 border-amber-600 text-white shadow-xl ring-2 ring-amber-500'
              : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:border-amber-500/50'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold uppercase text-amber-500">Próprios Academia</span>
            <Award className="w-5 h-5 text-amber-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-black text-amber-500 dark:text-amber-400">{directStudents.length}</span>
            <span className="text-xs text-zinc-400 font-bold">
              ({Math.round((directStudents.length / (registeredUsers.length || 1)) * 100)}%)
            </span>
          </div>
          <div className="mt-2 text-[11px] font-bold text-amber-400 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Planos Mensal / Anual
          </div>
        </button>

        <button
          onClick={() => setSelectedCategory('admin')}
          className={`p-5 rounded-2xl border text-left transition-all relative overflow-hidden ${
            selectedCategory === 'admin'
              ? 'bg-zinc-900 border-red-600 text-white shadow-xl ring-2 ring-red-600'
              : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:border-red-500/50'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold uppercase text-red-500">Gestores & Staff</span>
            <ShieldCheck className="w-5 h-5 text-red-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-black text-red-500">{adminUsers.length}</span>
            <span className="text-xs text-zinc-400 font-bold">administradores</span>
          </div>
          <div className="mt-2 text-[11px] font-bold text-red-400 flex items-center gap-1">
            <UserCheck className="w-3.5 h-3.5" /> Acesso de Edição Total
          </div>
        </button>
      </div>

      {/* Control Panel Header & Search Filters */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-3xl shadow-sm space-y-4">
        
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase transition-all flex items-center gap-2 ${
                selectedCategory === 'all'
                  ? 'bg-red-600 text-white shadow-md shadow-red-600/30'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              Todos ({registeredUsers.length})
            </button>

            <button
              onClick={() => setSelectedCategory('gympass')}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase transition-all flex items-center gap-2 ${
                selectedCategory === 'gympass'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-emerald-500'
              }`}
            >
              <QrCode className="w-3.5 h-3.5" />
              Wellhub / Gympass ({gympassStudents.length})
            </button>

            <button
              onClick={() => setSelectedCategory('direct')}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase transition-all flex items-center gap-2 ${
                selectedCategory === 'direct'
                  ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-amber-500'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              Alunos Próprios Academia ({directStudents.length})
            </button>

            <button
              onClick={() => setSelectedCategory('admin')}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase transition-all flex items-center gap-2 ${
                selectedCategory === 'admin'
                  ? 'bg-zinc-800 text-white shadow-md'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Administradores ({adminUsers.length})
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase text-zinc-400">Exibindo:</span>
            <span className="text-xs font-black bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white px-3 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700">
              {filteredUsers.length} de {registeredUsers.length} alunos
            </span>
          </div>
        </div>

        {/* Search Bar & Status Filter */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="md:col-span-2 relative">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por nome, e-mail, matrícula, telefone ou Gympass ID..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 font-bold text-xs focus:outline-none focus:border-red-500 text-zinc-900 dark:text-white"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-xs text-zinc-400 hover:text-zinc-600 font-bold"
              >
                Limpar
              </button>
            )}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-zinc-400 shrink-0" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="w-full px-3 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 font-bold text-xs focus:outline-none focus:border-red-500 text-zinc-900 dark:text-white"
              >
                <option value="all">Todos os Status</option>
                <option value="ativo">Status: Ativo</option>
                <option value="pendente">Status: Pendente</option>
                <option value="suspenso">Status: Suspenso</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table / List of Categorized Students */}
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm mt-4">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="bg-zinc-100 dark:bg-zinc-800/90 text-zinc-500 font-extrabold uppercase text-[10px] tracking-wider border-b border-zinc-200 dark:border-zinc-800">
              <tr>
                <th className="py-3.5 px-4 min-w-[220px]">Aluno / Usuário</th>
                <th className="py-3.5 px-3 min-w-[150px]">Categoria / Parceiro</th>
                <th className="py-3.5 px-3 min-w-[140px]">Matrícula / Token</th>
                <th className="py-3.5 px-3 w-28 text-center">Status</th>
                <th className="py-3.5 px-3 min-w-[160px]">Contato</th>
                <th className="py-3.5 px-3 min-w-[200px] text-right">Ações do Gestor</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800/80 font-medium">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center bg-zinc-50 dark:bg-zinc-800/40 text-zinc-400">
                    <Users className="w-8 h-8 text-zinc-400 mx-auto mb-2" />
                    <p className="font-black text-zinc-700 dark:text-zinc-200">Nenhum aluno encontrado para os filtros selecionados.</p>
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => {
                  const isGympass = user.role === 'student_gympass';
                  const isAdmin = user.role === 'admin';
                  const isDirect = user.role === 'student_direct' || user.role === 'guest';

                  return (
                    <tr key={user.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/40 transition-colors">
                      {/* Name & Avatar */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm text-white shadow-sm shrink-0 ${
                            isGympass 
                              ? 'bg-emerald-600 shadow-emerald-600/30' 
                              : isAdmin 
                              ? 'bg-red-600 shadow-red-600/30' 
                              : 'bg-amber-600 shadow-amber-600/30'
                          }`}>
                            {user.name?.charAt(0) || 'A'}
                          </div>
                          <div>
                            <p className="font-black text-xs text-zinc-900 dark:text-white flex items-center gap-1.5">
                              {user.name}
                              {isAdmin && (
                                <span className="text-[9px] font-black uppercase bg-red-600 text-white px-1.5 py-0.2 rounded-full">
                                  Admin
                                </span>
                              )}
                            </p>
                            <p className="text-[10px] text-zinc-400 font-mono mt-0.5">{user.email}</p>
                          </div>
                        </div>
                      </td>

                      {/* Category Badge */}
                      <td className="py-3.5 px-3">
                        {isGympass ? (
                          <span className="inline-flex items-center gap-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 text-[10px] font-black px-2.5 py-1 rounded-lg uppercase">
                            <QrCode className="w-3 h-3" />
                            {user.planName || 'Wellhub Gold'}
                          </span>
                        ) : isAdmin ? (
                          <span className="inline-flex items-center gap-1 bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/30 text-[10px] font-black px-2.5 py-1 rounded-lg uppercase">
                            <ShieldCheck className="w-3 h-3" />
                            Gestor do Sistema
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30 text-[10px] font-black px-2.5 py-1 rounded-lg uppercase">
                            <Award className="w-3 h-3" />
                            {user.planName || 'Próprio VIP Academia'}
                          </span>
                        )}
                      </td>

                      {/* Matricula / Gympass Token */}
                      <td className="py-3.5 px-3 font-mono text-[11px] font-bold text-zinc-700 dark:text-zinc-300">
                        {user.gympassId || user.matriculaNumber || 'EF-2026-9001'}
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-3 text-center">
                        <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                          (user.status || 'ativo') === 'ativo'
                            ? 'bg-emerald-500/20 text-emerald-500'
                            : 'bg-red-500/20 text-red-500'
                        }`}>
                          {user.status || 'Ativo'}
                        </span>
                      </td>

                      {/* Phone / Contact */}
                      <td className="py-3.5 px-3 text-[11px] text-zinc-500 font-mono">
                        {user.phone || '(11) 98822-1044'}
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-3 text-right space-x-2">
                        <button
                          onClick={() => onSelectStudentForWorkout(user)}
                          className="bg-red-600 hover:bg-red-700 text-white text-[11px] font-black px-3 py-1.5 rounded-xl uppercase transition-all shadow-sm hover:shadow-md inline-flex items-center gap-1"
                        >
                          <Dumbbell className="w-3.5 h-3.5" />
                          Montar Treino
                        </button>

                        <button
                          onClick={() => {
                            setEditingPlanUser(user);
                            setNewRole(user.role);
                            setNewPlanName(user.planName || (isGympass ? 'Wellhub Gold' : 'Plano Anual VIP'));
                          }}
                          className="bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 text-[11px] font-black px-2.5 py-1.5 rounded-xl uppercase transition-all inline-flex items-center gap-1"
                        >
                          Alterar Categoria
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal / Drawer para Alteração de Categoria do Aluno */}
      {editingPlanUser && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
              <h3 className="font-black text-sm uppercase text-zinc-900 dark:text-white flex items-center gap-2">
                <Users className="w-4 h-4 text-amber-500" />
                Alterar Categoria do Aluno
              </h3>
              <button
                onClick={() => setEditingPlanUser(null)}
                className="text-xs font-bold text-zinc-400 hover:text-zinc-600"
              >
                ✕
              </button>
            </div>

            <div className="p-3 bg-zinc-50 dark:bg-zinc-800/60 rounded-2xl flex items-center gap-3 border border-zinc-200 dark:border-zinc-700/60">
              <div className="w-10 h-10 rounded-xl bg-amber-600 text-white font-black flex items-center justify-center">
                {editingPlanUser.name?.charAt(0)}
              </div>
              <div>
                <p className="text-xs font-black text-zinc-900 dark:text-white">{editingPlanUser.name}</p>
                <p className="text-[10px] text-zinc-400 font-mono">{editingPlanUser.email}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-[10px] font-black uppercase text-zinc-400 block mb-1">Categoria Principal</label>
                <select
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value as UserRole)}
                  className="w-full px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 font-bold text-xs focus:outline-none focus:border-red-500"
                >
                  <option value="student_gympass">Wellhub / Gympass (Parceiro)</option>
                  <option value="student_direct">Próprio Academia (Mensal/Anual)</option>
                  <option value="admin">Administrador / Treinador</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-black uppercase text-zinc-400 block mb-1">Nome do Plano / Nível</label>
                <input
                  type="text"
                  value={newPlanName}
                  onChange={(e) => setNewPlanName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 font-bold text-xs focus:outline-none focus:border-red-500"
                  placeholder="Ex: Wellhub Platinum, Plano Anual VIP, etc."
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-zinc-200 dark:border-zinc-800">
              <button
                onClick={() => setEditingPlanUser(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200"
              >
                Cancelar
              </button>
              <button
                onClick={() => handleApplyRoleChange(editingPlanUser.id)}
                className="px-5 py-2 rounded-xl text-xs font-black uppercase bg-red-600 text-white hover:bg-red-700 shadow-md shadow-red-600/30"
              >
                Salvar Categoria
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
