// src/utils/api.ts

interface ImportMetaEnv {
  VITE_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

const API_URL = (import.meta as unknown as ImportMeta).env?.VITE_API_URL || 'http://localhost:3000';
const TIMEOUT = 8000;

export interface ApiResponse<T = any> {
  success: boolean;
  message?: string;
  error?: string;
  user?: T;
  users?: T[];
  workouts?: T[];
  workout?: T;
  history?: T[];
  stats?: T;
  count?: number;
  data?: T;
  database?: {
    status: string;
    name?: string;
    host?: string;
  };
  status?: string;
  server?: string;
  timestamp?: string;
}

const timeoutPromise = (ms: number): Promise<never> => {
  return new Promise((_, reject) => {
    setTimeout(() => reject(new Error('Timeout: Servidor não respondeu')), ms);
  });
};

const fetchWithTimeout = async (url: string, options?: RequestInit): Promise<Response> => {
  return Promise.race([
    fetch(url, options),
    timeoutPromise(TIMEOUT)
  ]) as Promise<Response>;
};

const parseResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    const errorText = await response.text();
    let parsed: any;
    try {
      parsed = JSON.parse(errorText);
    } catch {
      parsed = { error: errorText || `Erro ${response.status}: ${response.statusText}` };
    }
    throw new Error(parsed.error || parsed.message || `Erro ${response.status}`);
  }
  return response.json();
};

export const api = {
  auth: {
    login: async (email: string, password: string): Promise<ApiResponse> => {
      try {
        const response = await fetchWithTimeout(`${API_URL}/api/auth/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        return await parseResponse<ApiResponse>(response);
      } catch (error) {
        return { 
          success: false, 
          error: error instanceof Error ? error.message : 'Erro na requisição' 
        };
      }
    },

    register: async (userData: {
      name: string;
      email: string;
      password: string;
      role?: string;
      planName?: string;
      gympassId?: string;
      matriculaNumber?: string;
      phone?: string;  // 🔥 NOVO CAMPO
    }): Promise<ApiResponse> => {
      try {
        const response = await fetchWithTimeout(`${API_URL}/api/auth/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(userData)
        });
        return await parseResponse<ApiResponse>(response);
      } catch (error) {
        return { 
          success: false, 
          error: error instanceof Error ? error.message : 'Erro na requisição' 
        };
      }
    },

    getUser: async (userId: string): Promise<ApiResponse> => {
      try {
        const response = await fetchWithTimeout(`${API_URL}/api/auth/me/${userId}`);
        return await parseResponse<ApiResponse>(response);
      } catch (error) {
        return { 
          success: false, 
          error: error instanceof Error ? error.message : 'Erro na requisição' 
        };
      }
    },

    updateUser: async (userId: string, data: any): Promise<ApiResponse> => {
      try {
        const response = await fetchWithTimeout(`${API_URL}/api/auth/me/${userId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        return await parseResponse<ApiResponse>(response);
      } catch (error) {
        return { 
          success: false, 
          error: error instanceof Error ? error.message : 'Erro na requisição' 
        };
      }
    }
  },

  workouts: {
    get: async (userId: string): Promise<ApiResponse> => {
      try {
        const response = await fetchWithTimeout(`${API_URL}/api/workouts/${userId}`);
        return await parseResponse<ApiResponse>(response);
      } catch (error) {
        return { 
          success: false, 
          error: error instanceof Error ? error.message : 'Erro na requisição' 
        };
      }
    },

    getByCategory: async (userId: string, category: string): Promise<ApiResponse> => {
      try {
        const response = await fetchWithTimeout(`${API_URL}/api/workouts/${userId}/${category}`);
        return await parseResponse<ApiResponse>(response);
      } catch (error) {
        return { 
          success: false, 
          error: error instanceof Error ? error.message : 'Erro na requisição' 
        };
      }
    },

    save: async (userId: string, workouts: any[]): Promise<ApiResponse> => {
      try {
        const response = await fetchWithTimeout(`${API_URL}/api/workouts/${userId}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ workouts })
        });
        return await parseResponse<ApiResponse>(response);
      } catch (error) {
        return { 
          success: false, 
          error: error instanceof Error ? error.message : 'Erro na requisição' 
        };
      }
    },

    update: async (userId: string, category: string, data: any): Promise<ApiResponse> => {
      try {
        const response = await fetchWithTimeout(`${API_URL}/api/workouts/${userId}/${category}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        return await parseResponse<ApiResponse>(response);
      } catch (error) {
        return { 
          success: false, 
          error: error instanceof Error ? error.message : 'Erro na requisição' 
        };
      }
    },

    saveHistory: async (userId: string, history: any): Promise<ApiResponse> => {
      try {
        const response = await fetchWithTimeout(`${API_URL}/api/workouts/${userId}/history`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(history)
        });
        return await parseResponse<ApiResponse>(response);
      } catch (error) {
        return { 
          success: false, 
          error: error instanceof Error ? error.message : 'Erro na requisição' 
        };
      }
    },

    getHistory: async (userId: string, limit = 30, category?: string): Promise<ApiResponse> => {
      try {
        const query = category ? `?limit=${limit}&category=${category}` : `?limit=${limit}`;
        const response = await fetchWithTimeout(`${API_URL}/api/workouts/${userId}/history${query}`);
        return await parseResponse<ApiResponse>(response);
      } catch (error) {
        return { 
          success: false, 
          error: error instanceof Error ? error.message : 'Erro na requisição' 
        };
      }
    }
  },

  admin: {
    getUsers: async (): Promise<ApiResponse> => {
      try {
        const response = await fetchWithTimeout(`${API_URL}/api/admin/users`);
        return await parseResponse<ApiResponse>(response);
      } catch (error) {
        return { 
          success: false, 
          error: error instanceof Error ? error.message : 'Erro na requisição' 
        };
      }
    },

    getUser: async (userId: string): Promise<ApiResponse> => {
      try {
        const response = await fetchWithTimeout(`${API_URL}/api/admin/users/${userId}`);
        return await parseResponse<ApiResponse>(response);
      } catch (error) {
        return { 
          success: false, 
          error: error instanceof Error ? error.message : 'Erro na requisição' 
        };
      }
    },

    updateUser: async (userId: string, data: any): Promise<ApiResponse> => {
      try {
        const response = await fetchWithTimeout(`${API_URL}/api/admin/users/${userId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        return await parseResponse<ApiResponse>(response);
      } catch (error) {
        return { 
          success: false, 
          error: error instanceof Error ? error.message : 'Erro na requisição' 
        };
      }
    },

    deleteUser: async (userId: string): Promise<ApiResponse> => {
      try {
        const response = await fetchWithTimeout(`${API_URL}/api/admin/users/${userId}`, {
          method: 'DELETE'
        });
        return await parseResponse<ApiResponse>(response);
      } catch (error) {
        return { 
          success: false, 
          error: error instanceof Error ? error.message : 'Erro na requisição' 
        };
      }
    },

    getStats: async (): Promise<ApiResponse> => {
      try {
        const response = await fetchWithTimeout(`${API_URL}/api/admin/stats`);
        return await parseResponse<ApiResponse>(response);
      } catch (error) {
        return { 
          success: false, 
          error: error instanceof Error ? error.message : 'Erro na requisição' 
        };
      }
    },

    getAllWorkouts: async (): Promise<ApiResponse> => {
      try {
        const response = await fetchWithTimeout(`${API_URL}/api/admin/workouts/all`);
        return await parseResponse<ApiResponse>(response);
      } catch (error) {
        return { 
          success: false, 
          error: error instanceof Error ? error.message : 'Erro na requisição' 
        };
      }
    }
  },

  gympass: {
    validateCheckin: async (data: { gympassId?: string; userId?: string; qrCode?: string }): Promise<ApiResponse> => {
      try {
        const response = await fetchWithTimeout(`${API_URL}/api/gympass/validate-checkin`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        return await parseResponse<ApiResponse>(response);
      } catch (error) {
        return { 
          success: false, 
          error: error instanceof Error ? error.message : 'Erro na requisição' 
        };
      }
    },

    webhook: async (data: any): Promise<ApiResponse> => {
      try {
        const response = await fetchWithTimeout(`${API_URL}/api/gympass/webhook`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data)
        });
        return await parseResponse<ApiResponse>(response);
      } catch (error) {
        return { 
          success: false, 
          error: error instanceof Error ? error.message : 'Erro na requisição' 
        };
      }
    }
  },

  health: async (): Promise<ApiResponse> => {
    try {
      const response = await fetchWithTimeout(`${API_URL}/api/health`);
      return await parseResponse<ApiResponse>(response);
    } catch (error) {
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Servidor indisponível' 
      };
    }
  }
};

export default api;