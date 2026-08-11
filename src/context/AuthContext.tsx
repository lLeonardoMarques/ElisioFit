import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole, CartItem, Product, WorkoutRoutine } from '../types';
import { DEFAULT_WORKOUT_ROUTINES } from '../data/mockData';
import api, { ApiResponse } from '../utils/api';

interface AuthContextType {
  currentUser: User | null;
  userRole: UserRole;
  registeredUsers: User[];
  isFirstAccessOfDay: boolean;
  dismissFirstAccessBanner: () => void;
  registerUser: (
    name: string, 
    email: string, 
    pass: string, 
    role: UserRole, 
    planName?: string,
    phone?: string
  ) => Promise<{ success: boolean; message: string; user?: User }>;
  loginUser: (email: string, pass: string) => Promise<{ success: boolean; message: string; user?: User }>;
  logout: () => void;
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, delta: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  
  userWorkouts: Record<string, WorkoutRoutine[]>;
  getUserWorkouts: (userId: string) => WorkoutRoutine[];
  updateUserWorkouts: (userId: string, routines: WorkoutRoutine[]) => Promise<void>;
  addUserWorkoutRoutine: (userId: string, newRoutine: WorkoutRoutine) => Promise<void>;
  selectedAdminUserId: string | null;
  setSelectedAdminUserId: (userId: string | null) => void;
  loading: boolean;
  syncWorkoutsFromServer: (userId: string) => Promise<void>;
  syncUsersFromServer: () => Promise<void>;
  refreshUsers: () => Promise<void>;
  updateUserRole: (userId: string, newRole: UserRole, newPlanName?: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEFAULT_ADMIN: User = {
  id: 'admin-master-1',
  name: 'Elísio Santos (Gestor Master)',
  email: 'admin@elisiofitness.com.br',
  role: 'admin',
  planName: 'Proprietário & Gestor Geral',
  joinedDate: '2026-01-01',
  status: 'ativo'
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [registeredUsers, setRegisteredUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('elisiofitness_users');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [DEFAULT_ADMIN];
  });

  // Controle de identificação de Primeiro Acesso do Dia
  const [isFirstAccessOfDay, setIsFirstAccessOfDay] = useState<boolean>(() => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const lastAccess = localStorage.getItem('elisiofitness_last_access_date');
      return lastAccess !== today;
    } catch (e) {
      return true;
    }
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const lastAccess = localStorage.getItem('elisiofitness_last_access_date');

      // 🔥 REQUISITO CRÍTICO: No primeiro acesso do dia, NUNCA exibir nenhum usuário logado a princípio
      if (lastAccess !== today) {
        localStorage.setItem('elisiofitness_last_access_date', today);
        localStorage.removeItem('elisiofitness_current_user');
        return null;
      }

      const saved = localStorage.getItem('elisiofitness_current_user');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      /* ignore */
    }
    return null;
  });

  const dismissFirstAccessBanner = () => {
    setIsFirstAccessOfDay(false);
  };

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('elisiofitness_cart');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return [];
  });
  
  const [userWorkouts, setUserWorkouts] = useState<Record<string, WorkoutRoutine[]>>(() => {
    const saved = localStorage.getItem('elisiofitness_user_workouts');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return {
      'admin-master-1': DEFAULT_WORKOUT_ROUTINES
    };
  });

  const [selectedAdminUserId, setSelectedAdminUserId] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem('elisiofitness_users', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('elisiofitness_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('elisiofitness_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('elisiofitness_user_workouts', JSON.stringify(userWorkouts));
  }, [userWorkouts]);

  useEffect(() => {
    localStorage.setItem('elisiofitness_cart', JSON.stringify(cart));
  }, [cart]);

  const syncUsersFromServer = async (): Promise<void> => {
    try {
      const result = await api.admin.getUsers();
      if (result.success && result.users) {
        const users: User[] = result.users.map((u: any) => ({
          id: u.userId || u.id,
          name: u.name,
          email: u.email,
          role: u.role || 'student_direct',
          planName: u.planName,
          matriculaNumber: u.matriculaNumber,
          gympassId: u.gympassId,
          phone: u.phone || '',
          joinedDate: u.joinedDate || new Date().toISOString().split('T')[0],
          status: u.status || 'ativo'
        }));
        setRegisteredUsers(users);
        console.log('✅ Usuários sincronizados do servidor:', users.length);
      }
    } catch (error) {
      console.log('⚠️ Erro ao buscar usuários do servidor:', error);
    }
  };

  const refreshUsers = async (): Promise<void> => {
    await syncUsersFromServer();
  };

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      try {
        await syncUsersFromServer();
        if (currentUser) {
          await syncWorkoutsFromServer(currentUser.id);
        }
      } catch (error) {
        console.log('Usando dados locais (servidor indisponível)');
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  const userRole: UserRole = currentUser ? currentUser.role : 'guest';

  const syncWorkoutsFromServer = async (userId: string): Promise<void> => {
    try {
      const result = await api.workouts.get(userId);
      if (result.success && result.workouts && result.workouts.length > 0) {
        setUserWorkouts((prev) => ({
          ...prev,
          [userId]: result.workouts || [] // 🔥 CORRIGIDO: Garante que nunca seja undefined
        }));
        console.log('✅ Treinos sincronizados do servidor para:', userId);
      }
    } catch (error) {
      console.log('Usando treinos locais para usuário:', userId);
    }
  };

  const registerUser = async (
    name: string, 
    email: string, 
    pass: string, 
    role: UserRole, 
    planName?: string,
    phone?: string
  ) => {
    try {
      const result: ApiResponse = await api.auth.register({
        name,
        email,
        password: pass,
        role,
        planName: planName || (role === 'student_gympass' ? 'Wellhub Gold' : 'Plano Direto Musculação'),
        phone: phone || ''
      });

      if (!result.success) {
        return { success: false, message: result.error || 'Erro ao registrar usuário.' };
      }

      if (!result.user) {
        return { success: false, message: 'Dados do usuário não retornados.' };
      }

      const newUser: User = {
        id: result.user.id || `u-${Date.now()}`,
        name: result.user.name || name,
        email: result.user.email || email,
        role: result.user.role || role,
        planName: result.user.planName || planName || 'Plano Direto Musculação',
        matriculaNumber: result.user.matriculaNumber || `EF-${Math.floor(1000 + Math.random() * 9000)}`,
        gympassId: result.user.gympassId,
        phone: result.user.phone || phone || '',
        joinedDate: new Date().toISOString().split('T')[0],
        status: result.user.status || 'ativo'
      };

      setRegisteredUsers((prev) => [...prev, newUser]);
      setCurrentUser(newUser);

      const defaultWorkouts = DEFAULT_WORKOUT_ROUTINES.map((r) => ({
        ...r,
        id: `${r.id}-${newUser.id}`
      }));

      setUserWorkouts((prev) => ({
        ...prev,
        [newUser.id]: defaultWorkouts
      }));

      await api.workouts.save(newUser.id, defaultWorkouts);

      return { success: true, message: 'Cadastro realizado com sucesso!', user: newUser };
    } catch (err) {
      // Fallback para modo offline
      const newUserId = `u-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const newUser: User = {
        id: newUserId,
        name,
        email,
        role,
        planName: planName || (role === 'student_gympass' ? 'Wellhub Gold' : 'Plano VIP Direto'),
        matriculaNumber: `EF-${Math.floor(1000 + Math.random() * 9000)}`,
        phone: phone || '',
        joinedDate: new Date().toISOString().split('T')[0],
        status: 'ativo'
      };

      setRegisteredUsers((prev) => [...prev, newUser]);
      setCurrentUser(newUser);
      setUserWorkouts((prev) => ({
        ...prev,
        [newUserId]: DEFAULT_WORKOUT_ROUTINES
      }));

      return { success: true, message: 'Usuário cadastrado (modo offline)!', user: newUser };
    }
  };

  const loginUser = async (email: string, pass: string) => {
    try {
      const result: ApiResponse = await api.auth.login(email, pass);

      if (!result.success) {
        const foundLocal = registeredUsers.find(
          (u) => u.email.toLowerCase() === email.toLowerCase() || u.id === email
        );
        if (foundLocal) {
          setCurrentUser(foundLocal);
          return { success: true, message: 'Login efetuado com sucesso (offline)!', user: foundLocal };
        }
        return { success: false, message: result.error || 'Credenciais inválidas.' };
      }

      if (!result.user) {
        return { success: false, message: 'Dados do usuário não retornados.' };
      }

      const user: User = {
        id: result.user.id || email,
        name: result.user.name || 'Usuário',
        email: result.user.email || email,
        role: result.user.role || 'student_direct',
        planName: result.user.planName,
        matriculaNumber: result.user.matriculaNumber,
        gympassId: result.user.gympassId,
        phone: result.user.phone || '',
        joinedDate: result.user.joinedDate || new Date().toISOString().split('T')[0],
        status: result.user.status || 'ativo'
      };

      setCurrentUser(user);
      await syncWorkoutsFromServer(user.id);

      return { success: true, message: 'Login efetuado com sucesso!', user };
    } catch (err) {
      const foundLocal = registeredUsers.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() || u.id === email
      );
      if (foundLocal) {
        setCurrentUser(foundLocal);
        return { success: true, message: 'Login efetuado com sucesso (offline)!', user: foundLocal };
      }
      return { success: false, message: 'Usuário não encontrado.' };
    }
  };

  const logout = () => {
    setCurrentUser(null);
  };

  // Cart functions
  const addToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Workout functions
  const getUserWorkouts = (userId: string): WorkoutRoutine[] => {
    return userWorkouts[userId] || DEFAULT_WORKOUT_ROUTINES;
  };

  const updateUserWorkouts = async (userId: string, routines: WorkoutRoutine[]) => {
    setUserWorkouts((prev) => ({
      ...prev,
      [userId]: routines
    }));

    try {
      await api.workouts.save(userId, routines);
      console.log('✅ Treinos salvos no servidor!');
    } catch (error) {
      console.log('⚠️ Treinos salvos apenas localmente (servidor indisponível)');
    }
  };

  const addUserWorkoutRoutine = async (userId: string, newRoutine: WorkoutRoutine) => {
    const currentList = getUserWorkouts(userId);
    const updated = [...currentList, newRoutine];
    await updateUserWorkouts(userId, updated);
  };

  const updateUserRole = (userId: string, newRole: UserRole, newPlanName?: string) => {
    setRegisteredUsers((prev) =>
      prev.map((u) => {
        if (u.id === userId) {
          return {
            ...u,
            role: newRole,
            planName: newPlanName || u.planName
          };
        }
        return u;
      })
    );
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        userRole,
        registeredUsers,
        isFirstAccessOfDay,
        dismissFirstAccessBanner,
        registerUser,
        loginUser,
        logout,
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
        userWorkouts,
        getUserWorkouts,
        updateUserWorkouts,
        addUserWorkoutRoutine,
        selectedAdminUserId,
        setSelectedAdminUserId,
        loading,
        syncWorkoutsFromServer,
        syncUsersFromServer,
        refreshUsers,
        updateUserRole
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};