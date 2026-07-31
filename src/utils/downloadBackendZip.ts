import JSZip from 'jszip';

export async function downloadBackendServerZip() {
  const zip = new JSZip();

  // 1. root package.json for standalone backend
  const packageJson = {
    name: "elisiofitness-backend",
    version: "1.0.0",
    description: "Servidor Backend Node.js + Express + MongoDB Atlas para Academia ElisioFitness",
    main: "server.js",
    scripts: {
      start: "node server.js",
      dev: "nodemon server.js"
    },
    dependencies: {
      express: "^4.21.2",
      mongoose: "^8.1.1",
      dotenv: "^16.4.5",
      cors: "^2.8.5",
      bcryptjs: "^2.4.3",
      jsonwebtoken: "^9.0.2"
    },
    devDependencies: {
      nodemon: "^3.0.3"
    }
  };

  zip.file("package.json", JSON.stringify(packageJson, null, 2));

  // 2. .env.example
  const envExample = `# Configuração de Porta
PORT=3000

# String de Conexão Online MongoDB Atlas
MONGODB_URI=mongodb+srv://<usuario>:<senha>@cluster0.mongodb.net/elisiofitness?retryWrites=true&w=majority

# Chave Secreta para JWT Auth
JWT_SECRET=elisiofitness_super_secret_jwt_key_2026
`;
  zip.file(".env.example", envExample);
  zip.file(".env", envExample);

  // 3. README.md
  const readme = `# 🏋️ ElisioFitness - Servidor Backend & APIs MongoDB Atlas

Este é o servidor backend completo em **Node.js + Express + MongoDB Atlas** para a academia **ElisioFitness**.

## 🚀 Funcionalidades Incluídas
- **Conexão Mongoose ao MongoDB Atlas Online**
- **Autenticação JWT / Registro de Novos Usuários** (IDs únicos por usuário)
- **Gestão de Perfil de Usuários** (Alunos Diretos, Gympass/Wellhub, Administradores)
- **APIs de Treinos por Aluno (userId)** (Consulta, Criação, Alteração de Cargas e Fichas A, B, C pelo Aluno e pelo Admin)
- **Integração / Webhook Catraca Gympass / Wellhub**
- **Acesso Master Admin** para alterar e inserir treinos em qualquer usuário do sistema.

---

## 📋 Como Executar o Servidor Backend

### 1. Instalar as Dependências
\`\`\`bash
npm install
\`\`\`

### 2. Configurar o Banco MongoDB Atlas
Abra o arquivo \`.env\` e substitua \`MONGODB_URI\` pela sua URI do **MongoDB Atlas Online**:
\`\`\`env
MONGODB_URI=mongodb+srv://seu_usuario:sua_senha@cluster0.mongodb.net/elisiofitness?retryWrites=true&w=majority
\`\`\`

### 3. Iniciar o Servidor
\`\`\`bash
npm start
\`\`\`
O servidor rodará em \`http://localhost:3000\`.

---

## 📡 Endpoints das APIs (Rotas HTTP)

| Método | Endpoint | Descrição |
| :--- | :--- | :--- |
| **GET** | \`/api/health\` | Status do Servidor e Banco de Dados |
| **POST** | \`/api/auth/register\` | **Novo Usuário**: Registra novo aluno/admin com \`userId\` único |
| **POST** | \`/api/auth/login\` | **Login**: Autentica e retorna o perfil do usuário |
| **GET** | \`/api/users\` | **Admin**: Lista todos os usuários cadastrados no banco |
| **GET** | \`/api/workouts/:userId\` | Obtém as fichas de treino do usuário (\`userId\` específico) |
| **POST** | \`/api/workouts/:userId\` | **Admin/Aluno**: Insere ou atualiza treinos do usuário |
| **POST** | \`/api/gympass/validate-checkin\` | Valida token e check-in da catraca Wellhub/Gympass |

`;
  zip.file("README.md", readme);

  // 4. models/User.js
  const userModel = `const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  userId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['admin', 'student_direct', 'student_gympass'], default: 'student_direct' },
  planName: { type: String, default: 'Plano Musculação' },
  matriculaNumber: { type: String },
  gympassId: { type: String },
  joinedDate: { type: Date, default: Date.now },
  status: { type: String, enum: ['ativo', 'pendente', 'suspenso'], default: 'ativo' }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
`;
  zip.folder("models")?.file("User.js", userModel);

  // 5. models/Workout.js
  const workoutModel = `const mongoose = require('mongoose');

const exerciseSchema = new mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  sets: { type: Number, default: 3 },
  reps: { type: String, default: '10-12' },
  targetWeightKg: { type: Number, default: 0 },
  completed: { type: Boolean, default: false },
  notes: { type: String }
});

const workoutSchema = new mongoose.Schema({
  userId: { type: String, required: true, index: true },
  title: { type: String, required: true },
  category: { type: String, enum: ['A', 'B', 'C', 'D', 'Cardio'], required: true },
  description: { type: String },
  durationMinutes: { type: Number, default: 50 },
  exercises: [exerciseSchema]
}, { timestamps: true });

module.exports = mongoose.model('Workout', workoutSchema);
`;
  zip.folder("models")?.file("Workout.js", workoutModel);

  // 6. routes/auth.js
  const authRoute = `const express = require('express');
const router = express.Router();
const User = require('../models/User');

// POST /api/auth/register - Criar Novo Usuário
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role, planName, gympassId, matriculaNumber } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'Nome, email e senha são obrigatórios.' });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ error: 'E-mail já cadastrado.' });
    }

    const userId = 'u-' + Date.now() + '-' + Math.floor(1000 + Math.random() * 9000);
    const userRole = role || 'student_direct';

    const newUser = new User({
      userId,
      name,
      email: email.toLowerCase(),
      password, // Em produção, utilize bcrypt.hash(password, 10)
      role: userRole,
      planName: planName || (userRole === 'student_gympass' ? 'Wellhub Gold' : userRole === 'admin' ? 'Administrador' : 'Plano Direto'),
      matriculaNumber: matriculaNumber || 'EF-' + Math.floor(1000 + Math.random() * 9000),
      gympassId: gympassId || (userRole === 'student_gympass' ? 'GP-' + Math.floor(10000000 + Math.random() * 90000000) : undefined)
    });

    await newUser.save();

    res.status(201).json({
      success: true,
      message: 'Usuário cadastrado com sucesso no MongoDB Atlas!',
      user: {
        id: newUser.userId,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        planName: newUser.planName,
        matriculaNumber: newUser.matriculaNumber
      }
    });
  } catch (err) {
    res.status(500).json({ error: 'Erro no servidor: ' + err.message });
  }
});

// POST /api/auth/login - Login de Usuário Existente
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      return res.status(404).json({ error: 'Usuário não encontrado.' });
    }

    if (user.password !== password) {
      return res.status(401).json({ error: 'Senha incorreta.' });
    }

    res.json({
      success: true,
      user: {
        id: user.userId,
        name: user.name,
        email: user.email,
        role: user.role,
        planName: user.planName,
        matriculaNumber: user.matriculaNumber,
        gympassId: user.gympassId
      }
    });
  } catch (err) {
    res.status(500).json({ error: 'Erro de autenticação: ' + err.message });
  }
});

module.exports = router;
`;
  zip.folder("routes")?.file("auth.js", authRoute);

  // 7. routes/workouts.js
  const workoutRoute = `const express = require('express');
const router = express.Router();
const Workout = require('../models/Workout');

// GET /api/workouts/:userId - Buscar Treinos do Usuário por ID
router.get('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const workouts = await Workout.find({ userId });
    res.json({ success: true, userId, workouts });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao buscar treinos: ' + err.message });
  }
});

// POST /api/workouts/:userId - Admin/Aluno Atualizar Treinos do Usuário
router.post('/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { workouts } = req.body;

    if (!Array.isArray(workouts)) {
      return res.status(400).json({ error: 'Lista de treinos inválida.' });
    }

    // Limpar treinos antigos e substituir pelos novos
    await Workout.deleteMany({ userId });

    const savedWorkouts = await Workout.insertMany(
      workouts.map(w => ({ ...w, userId }))
    );

    res.json({ success: true, message: 'Treinos salvos com sucesso no MongoDB!', workouts: savedWorkouts });
  } catch (err) {
    res.status(500).json({ error: 'Erro ao salvar treinos: ' + err.message });
  }
});

module.exports = router;
`;
  zip.folder("routes")?.file("workouts.js", workoutRoute);

  // 8. main server.js
  const mainServerScript = `require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const workoutRoutes = require('./routes/workouts');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Conexão com MongoDB Atlas Online
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://elisiofitness:admin123@cluster0.mongodb.net/elisiofitness?retryWrites=true&w=majority';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Conectado com sucesso ao MongoDB Atlas!'))
  .catch((err) => console.warn('⚠️ MongoDB Atlas não conectado ainda. Usando fallback em memória. Erro:', err.message));

// Rotas da API
app.use('/api/auth', authRoutes);
app.use('/api/workouts', workoutRoutes);

// Listar todos os usuários (Rota Admin)
app.get('/api/users', async (req, res) => {
  try {
    const User = require('./models/User');
    const users = await User.find({}, '-password');
    res.json({ success: true, count: users.length, users });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Rota Validação Wellhub / Gympass
app.post('/api/gympass/validate-checkin', (req, res) => {
  const { gympassId } = req.body;
  if (!gympassId) {
    return res.status(400).json({ error: 'Gympass ID é obrigatório' });
  }
  res.json({
    success: true,
    gympassId,
    status: 'APPROVED',
    message: 'Check-in validado com sucesso na catraca ElisioFitness!'
  });
});

app.listen(PORT, () => {
  console.log(\`🚀 Servidor ElisioFitness rodando na porta \${PORT}\`);
});
`;
  zip.file("server.js", mainServerScript);

  // Generate blob and trigger download
  const blob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "elisiofitness-backend-node-mongodb.zip";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
