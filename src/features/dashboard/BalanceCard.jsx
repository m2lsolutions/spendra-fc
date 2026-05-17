// src/features/dashboard/BalanceCard.jsx
import { Eye, EyeOff, RefreshCw } from 'lucide-react'
import { useState } from 'react'
import { Card, CardContent, CardHeader } from '../../components/ui/Card'
import { formatCurrency } from '../../lib/formatters'

export function BalanceCard({ balance }) {
  const [visible, setVisible] = useState(true)

  return (
    <Card glow className="col-span-full lg:col-span-2">
      <CardHeader>
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-gray-400">Saldo em Conta Corrente</p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setVisible((v) => !v)}
              className="text-gray-500 hover:text-gray-300 transition-colors"
              title={visible ? 'Ocultar saldo' : 'Exibir saldo'}
            >
              {visible ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
            <button className="text-gray-500 hover:text-brand-400 transition-colors" title="Atualizar">
              <RefreshCw size={16} />
            </button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-end gap-4">
          <div>
            <span className="text-4xl font-bold text-white tracking-tight">
              {visible ? formatCurrency(balance.current) : 'R$ ••••••'}
            </span>
            <p className="text-xs text-gray-600 mt-1">
              Atualizado em {new Date(balance.updatedAt).toLocaleString('pt-BR', {
                day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit',
              })}
            </p>
          </div>
        </div>
        {/* Mini progress bar decorativa */}
        <div className="mt-6 h-1.5 bg-surface-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-brand-600 to-brand-400 rounded-full"
            style={{ width: '68%' }}
          />
        </div>
        <p className="mt-2 text-xs text-gray-500">
          68% do seu limite de gastos mensais utilizado
        </p>
      </CardContent>
    </Card>
  )
}
