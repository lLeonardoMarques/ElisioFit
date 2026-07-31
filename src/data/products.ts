import { Product } from '../types';

/**
 * =========================================================================================================
 * 🛠️ GUIA DE CONFIGURAÇÃO DE IMAGENS E PRODUTOS DA VITRINE ELISIOFITNESS
 * =========================================================================================================
 * 
 * 📌 COMO ADICIONAR OU ALTERAR IMAGENS DE PRODUTOS DA VITRINE:
 * 
 * 1. ONDE ADICIONAR SUAS IMAGENS:
 *    Option A (Arquivos Locais no Projeto):
 *      - Coloque a imagem na pasta `/public/produtos/` (exemplo: `/public/produtos/meu-whey.jpg`).
 *      - No campo `image` do objeto abaixo, coloque: `image: "/produtos/meu-whey.jpg"`.
 * 
 *    Option B (URLs Externas de Imagem):
 *      - Você pode usar links diretos de fotos hospedadas em serviços como Imgur, Unsplash, AWS S3, Google Cloud,
 *        ou no próprio servidor Node.js da sua hospedagem.
 *      - Exemplo: `image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=800&q=80"`
 * 
 * 2. ESTRUTURA DO OBJETO DE PRODUTO:
 *    {
 *      id: 'prod-001',                                // ID único do produto
 *      name: 'Nome do Produto Comercial',             // Nome exibido no card e no carrinho
 *      category: 'suplementos',                       // Categoria: 'suplementos' | 'vestuario' | 'acessorios' | 'planos'
 *      price: 149.90,                                 // Preço de venda em Reais (R$)
 *      originalPrice: 189.90,                         // Preço de risco/desconto (opcional)
 *      rating: 4.9,                                   // Nota de avaliação de 1 a 5
 *      reviewsCount: 128,                             // Quantidade de avaliações
 *      image: 'URL_DA_SUA_IMAGEM_AQUI',               // <-- INSIRA O LINK DA SUA IMAGEM AQUI!
 *      description: 'Descrição completa com benefícios',
 *      details: ['100% Whey Isolate', '24g Proteína', 'Zero Açúcar'],
 *      inStock: true,                                 // true para em estoque, false para esgotado
 *      badge: 'Mais Vendido'                          // Tag de destaque (ex: "Mais Vendido", "Lançamento")
 *    }
 * 
 * 3. EXPORTAÇÃO AUTOMÁTICA:
 *    Toda alteração neste array atualiza instantaneamente a loja virtual da ElisioFitness!
 * =========================================================================================================
 */

export const PRODUCTS: Product[] = [
  {
    id: 'prod-001',
    name: '100% Whey Isolate Elisio Red Label 900g',
    category: 'suplementos',
    price: 149.90,
    originalPrice: 189.90,
    rating: 4.9,
    reviewsCount: 184,
    image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=800&q=80',
    description: 'Whey Protein Isolado de altíssima pureza com rápida absorção. Desenvolvido para a máxima recuperação muscular dos alunos ElisioFitness.',
    details: ['27g de Proteína por dose', 'Zero Glúten e Baixo Sódio', 'Adoçado com Stévia natural', 'Sabores: Baunilha, Chocolate Suíço e Morango'],
    inStock: true,
    badge: 'Mais Vendido'
  },
  {
    id: 'prod-002',
    name: 'Creatina Creapure Pure 300g Elisio',
    category: 'suplementos',
    price: 99.90,
    originalPrice: 129.90,
    rating: 5.0,
    reviewsCount: 230,
    image: 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&w=800&q=80',
    description: 'Creatina 100% pura micronizada com selo Creapure®. Ganho de força exponencial e aumento de volume muscular anaeróbico.',
    details: ['3000mg de Creatina pura por dose', '100 Doses concentradas', 'Solubilidade instantânea'],
    inStock: true,
    badge: 'Destaque'
  },
  {
    id: 'prod-003',
    name: 'Pré-Treino Ignis Fire Red 300g',
    category: 'suplementos',
    price: 119.90,
    originalPrice: 149.90,
    rating: 4.8,
    reviewsCount: 96,
    image: 'https://images.unsplash.com/photo-1546483875-ad9014c88eba?auto=format&fit=crop&w=800&q=80',
    description: 'Fórmula ultra concentrada de pré-treino com Cafeína anidra, Beta-Alanina e Arginina para vasodilatação e foco extremo.',
    details: ['400mg Cafeína', '2000mg Beta Alanina', 'PUMP Muscular intenso e energia sustentada'],
    inStock: true,
    badge: 'Energia Max'
  },
  {
    id: 'prod-004',
    name: 'Regata Cavada Elisio Pro Performance Black/Red',
    category: 'vestuario',
    price: 69.90,
    originalPrice: 89.90,
    rating: 4.9,
    reviewsCount: 112,
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80',
    description: 'Tecido Dry-Fit respirável com elastano de alta tecnologia. Caimento impecável que valoriza os ombros e dorsais.',
    details: ['Tecnologia Anti-odor', 'Corte cavado estilo Bodybuilding', 'Tamanhos: P, M, G, GG, XGG'],
    inStock: true,
    badge: 'Coleção 2026'
  },
  {
    id: 'prod-005',
    name: 'Shorts Dry-Fit Elisio Stealth com Bolso Interno',
    category: 'vestuario',
    price: 79.90,
    originalPrice: 99.90,
    rating: 4.7,
    reviewsCount: 78,
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=800&q=80',
    description: 'Shorts de treino de dupla camada com compressão interna e bolso seguro para celular e chaves enquanto se treina na academia.',
    details: ['Camada interna de compressão', 'Bolso para smartphone', 'Passador para toalha de treino'],
    inStock: true
  },
  {
    id: 'prod-006',
    name: 'Galão Térmico de Água ElisioFitness 2.2L Matte Black',
    category: 'acessorios',
    price: 49.90,
    originalPrice: 65.00,
    rating: 4.9,
    reviewsCount: 310,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=800&q=80',
    description: 'Galão livre de BPA com alça ergonômica reforçada e tampa rosqueável antivazamento. Hidratação ideal para todo o treino.',
    details: ['Capacidade 2200ml', 'Livre de BPA (BPA FREE)', 'Alça de transporte super resistente'],
    inStock: true,
    badge: 'Essencial'
  },
  {
    id: 'prod-007',
    name: 'Coqueteleira Inox Elisio Red Shaker 750ml',
    category: 'acessorios',
    price: 59.90,
    originalPrice: 79.90,
    rating: 4.8,
    reviewsCount: 142,
    image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
    description: 'Coqueteleira em aço inoxidável cirúrgico que mantém seu suplemento gelado e sem odores residuais.',
    details: ['Aço Inoxidável Premium', 'Mola misturadora em inox incluída', 'Marcador de volume interno'],
    inStock: true
  },
  {
    id: 'prod-008',
    name: 'Luvas de Musculação Profissional + Strap LPO Elisio',
    category: 'acessorios',
    price: 64.90,
    originalPrice: 85.00,
    rating: 4.9,
    reviewsCount: 88,
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    description: 'Par de luvas com munhequeira de neoprene + par de straps reforçados para cargas pesadas em remadas e levantamento terra.',
    details: ['Proteção antiderrapante na palma', 'Munhequeira ajustável com velcro', 'Previne calos e lesões'],
    inStock: true
  },
  {
    id: 'prod-009',
    name: 'Plano Anual Elisio VIP Direto (Recorrência sem Limite)',
    category: 'planos',
    price: 119.90,
    originalPrice: 159.90,
    rating: 5.0,
    reviewsCount: 420,
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80',
    description: 'Acesso total e ilimitado 7 dias por semana a todas as modalidades, avaliação física bimestral grátis e armário exclusivo.',
    details: ['Musculação + Cardio', 'Aulas de Spin & Funcional', 'Zero taxa de cancelamento após 12m', 'Avaliação Física InBody sem custo'],
    inStock: true,
    badge: 'Melhor Custo'
  },
  {
    id: 'prod-010',
    name: 'Passe Avulso / Diária Treino Livre (Direct ou Gympass)',
    category: 'planos',
    price: 25.00,
    rating: 4.8,
    reviewsCount: 64,
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
    description: 'Acesso válido para 1 dia completo de treino com direito a vestiário com chuveiro quente e área de musculação.',
    details: ['Sem contrato nem fidelidade', 'Uso imediato na recepção', 'Aceita cartão ou PIX instantâneo'],
    inStock: true
  }
];
