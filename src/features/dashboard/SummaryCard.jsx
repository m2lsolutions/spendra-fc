// src/features/dashboard/SummaryCard.jsx
import { TrendingUp, TrendingDown } from 'lucide-react'
import { Card, CardContent, CardHeader } from '../../components/ui/Card'
import { formatCurrency } from '../../lib/formatters'

export function SummaryCard({ type, data }) {
  const isIncome = type === 'income'
  const isUp = data.direction === 'up'

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-gray-400">
            {isIncome ? 'Entradas' : 'Saídas'} do mês
          </p>
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center ${
              isIncome
                ? 'bg-brand-500/15 text-brand-400'
                : 'bg-red-500/15 text-red-400'
            }`}
          >
            {isIncome ? <TrendingUp size={18} /> : <TrendingDown size={18} />}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className={`text-2xl font-bold ${isIncome ? 'text-brand-400' : 'text-red-400'}`}>
          {isIncome ? '+' : '-'} {formatCurrency(data.total)}
        </p>
        <div className="flex items-center gap-1.5 mt-2">
          <span
            className={`inline-flex items-center gap-0.5 text-xs font-medium px-1.5 py-0.5 rounded-md ${
              isUp
                ? 'bg-brand-500/15 text-brand-400'
                : 'bg-red-500/15 text-red-400'
            }`}
          >
            {isUp ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
            {Math.abs(data.variationPercent)}%
          </span>
          <span className="text-xs text-gray-600">vs. mês anterior</span>
        </div>
      </CardContent>
    </Card>
  )
}
