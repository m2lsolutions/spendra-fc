// src/features/dashboard/TransactionList.jsx
import { ArrowUpRight, ArrowDownRight, Search } from 'lucide-react'
import { useState } from 'react'
import { Card, CardHeader, CardContent } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { formatCurrency, formatDate } from '../../lib/formatters'

export function TransactionList({ transactions }) {
  const [search, setSearch] = useState('')

  const filtered = transactions.filter((t) =>
    t.description.toLowerCase().includes(search.toLowerCase()) ||
    t.category.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <Card className="col-span-full">
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-white">Últimas Movimentações</h2>
            <p className="text-xs text-gray-500 mt-0.5">{transactions.length} transações este mês</p>
          </div>
          {/* Search */}
          <div className="relative w-full sm:w-60">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
            <input
              type="search"
              placeholder="Buscar…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-field pl-9 text-sm py-2"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-0 pb-0">
        {filtered.length === 0 ? (
          <p className="text-center text-gray-500 text-sm py-10">Nenhuma transação encontrada.</p>
        ) : (
          <ul className="divide-y divide-white/5">
            {filtered.map((tx, idx) => (
              <li
                key={tx.id}
                className="flex items-center gap-4 px-6 py-4 hover:bg-white/[0.02] transition-colors group"
                style={{ animationDelay: `${idx * 30}ms` }}
              >
                {/* Icon */}
                <div className="w-10 h-10 rounded-xl bg-surface-700 flex items-center justify-center text-lg shrink-0 border border-white/5">
                  {tx.categoryIcon}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{tx.description}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant={tx.type === 'income' ? 'income' : 'expense'}>
                      {tx.category}
                    </Badge>
                    <span className="text-xs text-gray-600">{formatDate(tx.date)}</span>
                  </div>
                </div>

                {/* Amount */}
                <div className="flex items-center gap-2 shrink-0">
                  <div className={`flex items-center gap-1 text-sm font-semibold ${
                    tx.type === 'income' ? 'text-brand-400' : 'text-red-400'
                  }`}>
                    {tx.type === 'income'
                      ? <ArrowUpRight size={16} />
                      : <ArrowDownRight size={16} />
                    }
                    {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        {filtered.length > 0 && (
          <div className="px-6 py-4 border-t border-white/5">
            <button className="text-sm text-brand-400 hover:text-brand-300 font-medium transition-colors">
              Ver todas as transações →
            </button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
