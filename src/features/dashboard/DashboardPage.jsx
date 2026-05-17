// src/features/dashboard/DashboardPage.jsx
import { mockBalance, mockMonthlySummary, mockTransactions, mockUser } from '../../data/mockData'
import { BalanceCard } from './BalanceCard'
import { SummaryCard } from './SummaryCard'
import { TransactionList } from './TransactionList'
import { Bell, Plus } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { Avatar } from '../../components/ui/Avatar'

export function DashboardPage() {
  const greetingHour = new Date().getHours()
  const greeting =
    greetingHour < 12 ? 'Bom dia' :
    greetingHour < 18 ? 'Boa tarde' : 'Boa noite'

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* ── Topbar ── */}
      <header className="flex items-center justify-between mb-8">
        <div>
          <p className="text-gray-500 text-sm">{mockMonthlySummary.month}</p>
          <h1 className="text-2xl font-bold text-white mt-0.5">
            {greeting}, {mockUser.name.split(' ')[0]} 👋
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="primary" size="sm" className="hidden sm:inline-flex">
            <Plus size={16} /> Nova Transação
          </Button>
          <button className="relative w-10 h-10 rounded-xl bg-surface-800 border border-white/5 flex items-center justify-center text-gray-400 hover:text-white transition-colors">
            <Bell size={18} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-brand-500 rounded-full ring-2 ring-surface-950" />
          </button>
          <div className="md:hidden">
            <Avatar name={mockUser.name} size="sm" />
          </div>
        </div>
      </header>

      {/* ── Cards Grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
        {/* Balance ocupa 2 colunas em lg */}
        <BalanceCard balance={mockBalance} />

        {/* Summary cards */}
        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SummaryCard type="income" data={mockMonthlySummary.income} />
          <SummaryCard type="expense" data={mockMonthlySummary.expense} />
        </div>
      </div>

      {/* ── Transaction List ── */}
      <div className="grid grid-cols-1 gap-4">
        <TransactionList transactions={mockTransactions} />
      </div>
    </div>
  )
}
