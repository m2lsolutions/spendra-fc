// src/lib/formatters.js

/**
 * Formata um número como moeda BRL
 * @param {number} value
 * @returns {string}
 */
export function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

/**
 * Formata uma string de data ISO como data curta pt-BR
 * @param {string} dateStr — ex: "2025-05-10"
 * @returns {string}
 */
export function formatDate(dateStr) {
  return new Date(`${dateStr}T12:00:00`).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}
