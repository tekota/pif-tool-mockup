import { NavLink } from 'react-router-dom'
import logo from '../pif-logo.png'
const navItems = [
  { to: '/',              icon: DashIcon,         label: 'Dashboard' },
  { to: '/investors',     icon: InvestorsIcon,    label: 'Investors' },
  { to: '/opportunities', icon: BriefcaseIcon,    label: 'Opportunities' },
  { to: '/matching',      icon: AIIcon,           label: 'AI Matching' },
]

export default function Sidebar() {
  return (
    <aside className="w-64 flex-shrink-0 bg-pif-green flex flex-col h-full">
      {/* Logo */}
      <div className="px-6 py-5 border-b border-pif-green-light/40">
        <div className="flex items-center gap-3">
           <img src={logo} alt="PIF Logo" className="w-12 h-12" />
          <div>
            <p className="text-white font-semibold text-sm leading-tight">Investor Portal</p>
            <p className="text-white/50 text-xs">Public Investment Fund</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <p className="px-3 text-white/40 text-xs font-semibold uppercase tracking-widest mb-3">
          Main Menu
        </p>
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 ${
                isActive
                  ? 'bg-white/15 text-white'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <Icon className="w-4 h-4 flex-shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* User */}
      <div className="px-4 py-4 border-t border-pif-green-light/40">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-pif-gold flex items-center justify-center text-pif-green font-bold text-xs">
            SR
          </div>
          <div className="min-w-0">
            <p className="text-white text-xs font-medium truncate">Sara Al-Rashidi</p>
            <p className="text-white/50 text-xs">Relationship Manager</p>
          </div>
          <button className="ml-auto text-white/40 hover:text-white/70 flex-shrink-0">
            <LogoutIcon className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  )
}

/* ── Inline SVG icons ── */
function DashIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  )
}
function InvestorsIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}
function BriefcaseIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      <line x1="12" y1="12" x2="12" y2="12" strokeWidth={3} strokeLinecap="round" />
      <path d="M2 12h20" />
    </svg>
  )
}
function AIIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <path d="M12 2a4 4 0 0 1 4 4 4 4 0 0 1-4 4 4 4 0 0 1-4-4 4 4 0 0 1 4-4z" />
      <path d="M12 14v8" />
      <path d="M8 18H4a2 2 0 0 1-2-2v-1a6 6 0 0 1 6-6h8a6 6 0 0 1 6 6v1a2 2 0 0 1-2 2h-4" />
      <circle cx="12" cy="6" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  )
}
function LogoutIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  )
}
