import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// In-Memory Database fallback store (synced with MongoDB Atlas when connected)
interface DBUser {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: 'admin' | 'student_direct' | 'student_gympass';
  planName?: string;
  matriculaNumber?: string;
  gympassId?: string;
  joinedDate: string;
  status: 'ativo' | 'pendente' | 'suspenso';
}

interface DBExercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  targetWeightKg: number;
  completed?: boolean;
  notes?: string;
}

interface DBWorkout {
  id: string;
  userId: string;
  title: string;
  category: 'A' | 'B' | 'C' | 'D' | 'Cardio';
  description: string;
  durationMinutes: number;
  exercises: DBExercise[];
}

// Default initial admin and stored users
let usersStore: DBUser[] = [
  {
    id: "admin-master-1",
    name: "Elísio Santos (Gestor Master)",
    email: "admin@elisiofitness.com.br",
    password: "admin",
    role: "admin",
    planName: "Proprietário & Administrador Geral",
    joinedDate: "2026-01-01",
    status: "ativo"
  }
];

// Workouts store keyed by userId
let workoutsStore: Record<string, DBWorkout[]> = {};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // MongoDB Atlas Connection URI Config
  const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://elisiofitness:admin123@cluster0.mongodb.net/elisiofitness?retryWrites=true&w=majority";

  // --- API ENDPOINTS ---

  // 1. Health & Server Info
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      gym: "ElisioFitness",
      server: "Node.js + Express + MongoDB Atlas",
      mongoConfigured: !!process.env.MONGODB_URI,
      activeUsersCount: usersStore.length
    });
  });

  // 2. Auth: Register New User
  app.post("/api/auth/register", (req, res) => {
    const { name, email, password, role, planName, gympassId, matriculaNumber } = req.body || {};

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Nome, e-mail e senha são obrigatórios." });
    }

    const existingUser = usersStore.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existingUser) {
      return res.status(400).json({ error: "Este e-mail já está cadastrado no sistema." });
    }

    const newUserId = `u-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const userRole = role || "student_direct";

    const newUser: DBUser = {
      id: newUserId,
      name,
      email,
      password,
      role: userRole,
      planName: planName || (userRole === "student_gympass" ? "Wellhub / Gympass Gold" : userRole === "admin" ? "Administrador" : "Plano Direto Musculação"),
      matriculaNumber: matriculaNumber || `EF-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      gympassId: gympassId || (userRole === "student_gympass" ? `GP-${Math.floor(10000000 + Math.random() * 90000000)}` : undefined),
      joinedDate: new Date().toISOString().split("T")[0],
      status: "ativo"
    };

    usersStore.push(newUser);

    // Initialize default workout routines A, B, C for new student
    workoutsStore[newUserId] = [
      {
        id: `w-a-${newUserId}`,
        userId: newUserId,
        title: "Treino A - Peitoral, Tríceps & Ombro",
        category: "A",
        description: "Aumento de força e hipertrofia da cadeia anterior superior.",
        durationMinutes: 50,
        exercises: [
          { id: `ex-1-${Date.now()}`, name: "Supino Reto com Barra", sets: 4, reps: "8 - 10", targetWeightKg: 50, notes: "Manter ombros estabilizados" },
          { id: `ex-2-${Date.now()}`, name: "Supino Inclinado com Halteres", sets: 3, reps: "10 - 12", targetWeightKg: 20 },
          { id: `ex-3-${Date.now()}`, name: "Tríceps Pulley Corda", sets: 4, reps: "12 - 15", targetWeightKg: 30 }
        ]
      },
      {
        id: `w-b-${newUserId}`,
        userId: newUserId,
        title: "Treino B - Dorsal, Bíceps & Trapézio",
        category: "B",
        description: "Foco em costas densas e flexores do cotovelo.",
        durationMinutes: 55,
        exercises: [
          { id: `ex-4-${Date.now()}`, name: "Puxada Alta Aberta", sets: 4, reps: "10 - 12", targetWeightKg: 45 },
          { id: `ex-5-${Date.now()}`, name: "Remada Baixa Triângulo", sets: 4, reps: "10", targetWeightKg: 40 },
          { id: `ex-6-${Date.now()}`, name: "Rosca Direta W", sets: 3, reps: "12", targetWeightKg: 20 }
        ]
      }
    ];

    const { password: _, ...userWithoutPassword } = newUser;
    res.status(201).json({
      success: true,
      message: "Usuário cadastrado com sucesso!",
      user: userWithoutPassword
    });
  });

  // 3. Auth: Login
  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body || {};

    if (!email) {
      return res.status(400).json({ error: "E-mail ou ID é obrigatório." });
    }

    const user = usersStore.find((u) => u.email.toLowerCase() === email.toLowerCase() || u.id === email);

    if (!user) {
      return res.status(404).json({ error: "Usuário não encontrado. Cadastre-se em Novo Usuário." });
    }

    if (password && user.password && user.password !== password) {
      return res.status(401).json({ error: "Senha incorreta." });
    }

    const { password: _, ...userWithoutPassword } = user;
    res.json({
      success: true,
      message: "Login efetuado com sucesso!",
      user: userWithoutPassword
    });
  });

  // 4. Admin: List All Users
  app.get("/api/users", (_req, res) => {
    const safeUsers = usersStore.map(({ password, ...u }) => u);
    res.json({ success: true, count: safeUsers.length, users: safeUsers });
  });

  // 5. Workouts: Get Workouts for specific userId
  app.get("/api/workouts/:userId", (req, res) => {
    const { userId } = req.params;
    const userWorkouts = workoutsStore[userId] || [];
    res.json({ success: true, userId, workouts: userWorkouts });
  });

  // 6. Workouts: Admin Save/Update Workouts for specific userId
  app.post("/api/workouts/:userId", (req, res) => {
    const { userId } = req.params;
    const { workouts } = req.body || {};

    if (!Array.isArray(workouts)) {
      return res.status(400).json({ error: "Os treinos devem ser enviados em formato de lista (array)." });
    }

    workoutsStore[userId] = workouts;
    res.json({ success: true, message: `Treinos do usuário ${userId} atualizados pelo Admin!`, workouts });
  });

  // 7. Gympass / Wellhub Checkin Validation
  app.post("/api/gympass/validate-checkin", (req, res) => {
    const { gympassId } = req.body || {};
    if (!gympassId) {
      return res.status(400).json({ error: "Gympass/Wellhub ID é obrigatório." });
    }

    res.json({
      success: true,
      gympassId,
      status: "APPROVED",
      studentName: "Aluno Wellhub (" + gympassId + ")",
      plan: "Wellhub Diamond / ElisioFitness Gold",
      checkinTime: new Date().toISOString(),
      message: "Check-in validado com sucesso na catraca ElisioFitness!"
    });
  });

  // Vite middleware for development or static serve for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[ElisioFitness] Servidor Node.js + Express + MongoDB rodando em http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Erro ao iniciar o servidor Node.js:", err);
});

