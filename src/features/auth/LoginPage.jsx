// src/features/auth/LoginPage.jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, Wallet, TrendingUp, ShieldCheck, Layers } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import { InputField } from '../../components/ui/InputField'

const features = [
  { icon: TrendingUp,   label: 'Acompanhe seu patrimônio em tempo real' },
  { icon: Layers,       label: 'Categorize e organize suas movimentações' },
  { icon: ShieldCheck,  label: 'Seus dados protegidos com criptografia' },
]

export function LoginPage() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})

  function validate() {
    const e = {}
    if (!form.email) e.email = 'E-mail é obrigatório'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'E-mail inválido'
    if (!form.password) e.password = 'Senha é obrigatória'
    return e
  }

  async function handleSubmit(evt) {
    evt.preventDefault()
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    setErrors({})
    setLoading(true)
    // Simula delay de autenticação
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen flex">
      {/* ── Painel esquerdo: Branding ── */}
      <div className="hidden lg:flex flex-col justify-between w-[480px] xl:w-[520px] bg-surface-900 border-r border-white/5 p-10 shrink-0 relative overflow-hidden">
        {/* Gradiente de fundo decorativo */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-brand-600/20 blur-3xl" />
          <div className="absolute -bottom-40 -right-20 w-80 h-80 rounded-full bg-brand-500/10 blur-3xl" />
        </div>

        {/* Logo */}
        <div className="relative flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-brand-500 flex items-center justify-center shadow-glow">
            <Wallet size={18} className="text-white" />
          </div>
          <span className="text-xl font-bold text-white tracking-tight">Spendra</span>
        </div>

        {/* Copy central */}
        <div className="relative space-y-8">
          <div>
            <h1 className="text-4xl font-bold text-white leading-tight mb-4">
              Controle total das suas<br />
              <span className="text-brand-400">finanças pessoais</span>
            </h1>
            <p className="text-gray-400 text-base leading-relaxed">
              Visualize entradas, saídas e investimentos em um só lugar. Tome decisões financeiras com clareza.
            </p>
          </div>

          <ul className="space-y-4">
            {features.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 text-gray-300 text-sm">
                <div className="w-8 h-8 rounded-lg bg-brand-500/15 border border-brand-500/20 flex items-center justify-center shrink-0">
                  <Icon size={15} className="text-brand-400" />
                </div>
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* Footer */}
        <p className="relative text-xs text-gray-600">
          © {new Date().getFullYear()} Spendra. Todos os direitos reservados.
        </p>
      </div>

      {/* ── Painel direito: Formulário ── */}
      <div className="flex-1 flex items-center justify-center p-6 bg-surface-950">
        <div className="w-full max-w-md animate-slide-up">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-10 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center shadow-glow">
              <Wallet size={16} className="text-white" />
            </div>
            <span className="text-lg font-bold text-white">Spendra</span>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-1">Bem-vindo de volta 👋</h2>
            <p className="text-gray-500 text-sm">
              Não tem uma conta?{' '}
              <button className="text-brand-400 hover:text-brand-300 font-medium transition-colors">
                Criar conta grátis
              </button>
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <InputField
              id="email"
              label="E-mail"
              type="email"
              placeholder="seuemail@exemplo.com"
              leftIcon={Mail}
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              error={errors.email}
              autoComplete="email"
            />

            <InputField
              id="password"
              label="Senha"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              leftIcon={Lock}
              rightIcon={() => (
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="text-gray-500 hover:text-gray-300 transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              )}
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
              error={errors.password}
              autoComplete="current-password"
            />

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-400 cursor-pointer select-none">
                <input type="checkbox" className="accent-brand-500 rounded" />
                Lembrar-me
              </label>
              <button type="button" className="text-brand-400 hover:text-brand-300 transition-colors font-medium">
                Esqueci minha senha
              </button>
            </div>

            <Button type="submit" loading={loading} className="w-full mt-2">
              {loading ? 'Entrando…' : 'Entrar'}
            </Button>
          </form>

          <p className="mt-8 text-center text-xs text-gray-600">
            Ao continuar, você concorda com nossos{' '}
            <span className="text-gray-500 hover:text-white cursor-pointer transition-colors">Termos de Uso</span>
            {' '}e{' '}
            <span className="text-gray-500 hover:text-white cursor-pointer transition-colors">Política de Privacidade</span>.
          </p>
        </div>
      </div>
    </div>
  )
}
