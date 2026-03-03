import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Stores() {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '', store_name: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login, signup } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (mode === 'login') {
        await login(form.email, form.password)
      } else {
        await signup(form)
      }
      navigate('/dashboard')
    } catch (err) {
      const msg =
        err.response?.data?.error ||
        err.response?.data?.email?.[0] ||
        err.response?.data?.password?.[0] ||
        'Something went wrong. Please try again.'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex">
      {/* Left panel — decorative */}
      <div
        className="hidden lg:flex lg:w-[45%] flex-col justify-between p-14 relative overflow-hidden"
        style={{ background: 'linear-gradient(145deg, #111 0%, #1a1a1a 100%)' }}
      >
        {/* Pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(#fff 1px, transparent 1px)`,
            backgroundSize: '28px 28px',
          }}
        />
        {/* Accent circle */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: '#E8521A' }}
        />

        <div className="relative">
          <Link to="/" className="font-display font-bold text-2xl text-white">
            Jump<span style={{ color: '#E8521A' }}>start</span>
          </Link>
        </div>

        <div className="relative">
          <blockquote className="text-white/70 text-xl font-light leading-relaxed mb-8 font-display italic">
            "The fastest way to get your products in front of the world."
          </blockquote>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#E8521A]/20 border border-[#E8521A]/30 flex items-center justify-center text-[#E8521A] font-bold text-sm">
              AI
            </div>
            <div>
              <p className="text-white text-sm font-semibold">AI-Powered Listings</p>
              <p className="text-white/40 text-xs">No writing required</p>
            </div>
          </div>
        </div>

        <div className="relative flex gap-4">
          {[
            { num: '2.4k+', label: 'Vendors' },
            { num: '48k+', label: 'Products' },
            { num: '< 60s', label: 'To list' },
          ].map((s) => (
            <div key={s.label} className="flex-1 bg-white/5 rounded-xl p-4 border border-white/8">
              <p className="font-display font-bold text-2xl text-white">{s.num}</p>
              <p className="text-white/40 text-xs mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-[400px]">
          {/* Mobile logo */}
          <Link to="/" className="lg:hidden font-display font-bold text-2xl text-[#111] block mb-8">
            Jump<span style={{ color: '#E8521A' }}>start</span>
          </Link>

          <h2 className="font-display font-bold text-3xl text-[#111] mb-1">
            {mode === 'login' ? 'Welcome back' : 'Create account'}
          </h2>
          <p className="text-[#999] text-sm mb-8">
            {mode === 'login' ? 'Sign in to your vendor dashboard.' : 'Start selling in under 60 seconds.'}
          </p>

          {/* Toggle */}
          <div className="flex bg-[#F0F0F0] rounded-xl p-1 mb-6">
            {['login', 'signup'].map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setError('') }}
                className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all ${
                  mode === m
                    ? 'bg-white text-[#111] shadow-sm'
                    : 'text-[#888] hover:text-[#555]'
                }`}
              >
                {m === 'login' ? 'Sign In' : 'Sign Up'}
              </button>
            ))}
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl mb-5 flex items-center gap-2">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <>
                <div>
                  <label className="block text-[#555] text-xs font-semibold mb-1.5 uppercase tracking-wide">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                    className="w-full border border-[#E0E0E0] focus:border-[#E8521A] rounded-xl px-4 py-3 text-[#111] text-sm outline-none transition-all focus:ring-2 focus:ring-[#E8521A]/10 placeholder:text-[#CCC]"
                  />
                </div>
                <div>
                  <label className="block text-[#555] text-xs font-semibold mb-1.5 uppercase tracking-wide">Store Name</label>
                  <input
                    type="text"
                    name="store_name"
                    value={form.store_name}
                    onChange={handleChange}
                    required
                    placeholder="My Awesome Store"
                    className="w-full border border-[#E0E0E0] focus:border-[#E8521A] rounded-xl px-4 py-3 text-[#111] text-sm outline-none transition-all focus:ring-2 focus:ring-[#E8521A]/10 placeholder:text-[#CCC]"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-[#555] text-xs font-semibold mb-1.5 uppercase tracking-wide">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                className="w-full border border-[#E0E0E0] focus:border-[#E8521A] rounded-xl px-4 py-3 text-[#111] text-sm outline-none transition-all focus:ring-2 focus:ring-[#E8521A]/10 placeholder:text-[#CCC]"
              />
            </div>

            <div>
              <label className="block text-[#555] text-xs font-semibold mb-1.5 uppercase tracking-wide">Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                placeholder="••••••••"
                className="w-full border border-[#E0E0E0] focus:border-[#E8521A] rounded-xl px-4 py-3 text-[#111] text-sm outline-none transition-all focus:ring-2 focus:ring-[#E8521A]/10 placeholder:text-[#CCC]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full text-white font-semibold py-3.5 rounded-xl text-sm transition-all mt-1 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 hover:-translate-y-px"
              style={{ background: '#E8521A' }}
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  {mode === 'login' ? 'Signing in...' : 'Creating...'}
                </>
              ) : (
                mode === 'login' ? 'Sign In' : 'Create Account'
              )}
            </button>
          </form>

          {mode === 'login' && (
            <div className="mt-5 p-3 bg-[#F5F5F5] rounded-xl border border-[#EBEBEB]">
              <p className="text-[#999] text-xs text-center">
                <span className="font-semibold text-[#666]">Demo:</span>{' '}
                htetminmyat@gmail.com / 123456789
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}