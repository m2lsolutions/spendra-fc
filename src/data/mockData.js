// src/data/mockData.js
// Dados fictícios para prototipagem visual

export const mockUser = {
  id: 'usr_001',
  name: 'Lucas Mendes',
  email: 'lucas@spendra.app',
  avatarInitials: 'LM',
}

export const mockBalance = {
  current: 12_847.39,
  currency: 'BRL',
  updatedAt: new Date().toISOString(),
}

export const mockMonthlySummary = {
  month: 'Maio 2025',
  income: {
    total: 8_500.00,
    variationPercent: 12.5,
    direction: 'up',
  },
  expense: {
    total: 3_214.88,
    variationPercent: -4.3,
    direction: 'down',
  },
}

/** @type {Array<{id:string, description:string, category:string, categoryIcon:string, amount:number, type:'income'|'expense', date:string}>} */
export const mockTransactions = [
  { id: 't01', description: 'Salário — Maio',          category: 'Renda',         categoryIcon: '💼', amount:  7_500.00, type: 'income',  date: '2025-05-05' },
  { id: 't02', description: 'Freelance Design UI',     category: 'Renda',         categoryIcon: '🎨', amount:  1_000.00, type: 'income',  date: '2025-05-08' },
  { id: 't03', description: 'Aluguel',                 category: 'Moradia',       categoryIcon: '🏠', amount:  1_800.00, type: 'expense', date: '2025-05-10' },
  { id: 't04', description: 'Supermercado Extra',      category: 'Alimentação',   categoryIcon: '🛒', amount:    438.72, type: 'expense', date: '2025-05-11' },
  { id: 't05', description: 'Netflix',                 category: 'Lazer',         categoryIcon: '🎬', amount:     55.90, type: 'expense', date: '2025-05-12' },
  { id: 't06', description: 'Academia SmartFit',       category: 'Saúde',         categoryIcon: '🏋️', amount:     99.90, type: 'expense', date: '2025-05-12' },
  { id: 't07', description: 'Rendimento CDB',          category: 'Investimentos', categoryIcon: '📈', amount:    312.44, type: 'income',  date: '2025-05-13' },
  { id: 't08', description: 'Farmácia',                category: 'Saúde',         categoryIcon: '💊', amount:     87.50, type: 'expense', date: '2025-05-14' },
  { id: 't09', description: 'Posto de Gasolina',       category: 'Transporte',    categoryIcon: '⛽', amount:    280.00, type: 'expense', date: '2025-05-14' },
  { id: 't10', description: 'Restaurante La Trattoria',category: 'Alimentação',   categoryIcon: '🍝', amount:    153.86, type: 'expense', date: '2025-05-15' },
  { id: 't11', description: 'Dividendos ITSA4',        category: 'Investimentos', categoryIcon: '📊', amount:    187.56, type: 'income',  date: '2025-05-15' },
  { id: 't12', description: 'Spotify',                 category: 'Lazer',         categoryIcon: '🎵', amount:     21.90, type: 'expense', date: '2025-05-16' },
]
