import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts'
import { investors, statusColors } from '../data/investors'
import { opportunities } from '../data/opportunities'
import Header from '../components/Header'
import CountryBadge from '../components/CountryBadge'

/* ── Derived data ── */
const totalAum = investors.reduce((s, i) => s + i.aum, 0)
const activeCount = investors.filter(i => i.status === 'Active').length

const regionData = Object.entries(
  investors.reduce((acc, inv) => {
    acc[inv.region] = (acc[inv.region] || 0) + 1
    return acc
  }, {})
).map(([name, count]) => ({ name, count }))

const statusData = Object.entries(
  investors.reduce((acc, inv) => {
    acc[inv.status] = (acc[inv.status] || 0) + 1
    return acc
  }, {})
).map(([name, value]) => ({ name, value }))

const STATUS_PIE_COLORS = {
  Active:     '#10b981',
  'Under NDA':'#3b82f6',
  Committed:  '#C8A96E',
  Prospect:   '#a78bfa',
  Dormant:    '#6b7280',
}

const recentActivity = [...investors]
  .sort((a, b) => new Date(b.lastContact) - new Date(a.lastContact))
  .slice(0, 6)

/* ── Custom tooltip ── */
const ChartTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-white border border-pif-border rounded-lg px-3 py-2 text-xs shadow-xl">
      <p className="text-pif-muted mb-1">{label}</p>
      {payload.map(p => (
        <p key={p.name} className="text-pif-text font-medium">{p.value} investors</p>
      ))}
    </div>
  )
}

export default function Dashboard() {
  return (
    <div className="px-8">
      <Header
        title="Dashboard"
        subtitle={`Overview as of ${new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}`}
      />

      {/* KPI Stats — borderless divide-x row */}
      <div className="flex divide-x divide-slate-200/70 mb-8 bg-white border border-slate-200/70 rounded-2xl overflow-hidden"
           style={{ boxShadow: '0 20px 40px -15px rgba(0,0,0,0.05)' }}>
        <div className="flex-1 px-6 py-5 flex items-start gap-4">
          <div className="w-9 h-9 rounded-xl bg-amber-50 flex items-center justify-center flex-shrink-0 mt-0.5">
            <InvestorsIcon className="w-4.5 h-4.5 text-pif-gold" />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-pif-muted">Total Investors</p>
            <p className="text-3xl font-bold text-pif-text mt-1 leading-none">{investors.length}</p>
            <p className="text-xs text-pif-muted mt-1">tracked in portal</p>
          </div>
        </div>
        <div className="flex-1 px-6 py-5 flex items-start gap-4">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center flex-shrink-0 mt-0.5">
            <ActiveIcon className="w-4.5 h-4.5 text-emerald-600" />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-pif-muted">Active Relationships</p>
            <p className="text-3xl font-bold text-pif-text mt-1 leading-none">{activeCount}</p>
            <p className="text-xs text-pif-muted mt-1">{Math.round((activeCount / investors.length) * 100)}% of portfolio</p>
          </div>
        </div>
        <div className="flex-1 px-6 py-5 flex items-start gap-4">
          <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0 mt-0.5">
            <AumIcon className="w-4.5 h-4.5 text-blue-600" />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-pif-muted">Total AUM Tracked</p>
            <p className="text-3xl font-bold text-pif-text mt-1 leading-none">${(totalAum / 1000).toFixed(1)}T</p>
            <p className="text-xs text-pif-muted mt-1">across all investors</p>
          </div>
        </div>
        <div className="flex-1 px-6 py-5 flex items-start gap-4">
          <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center flex-shrink-0 mt-0.5">
            <OppsIcon className="w-4.5 h-4.5 text-slate-600" />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-pif-muted">Open Opportunities</p>
            <p className="text-3xl font-bold text-pif-text mt-1 leading-none">{opportunities.length}</p>
            <p className="text-xs text-pif-muted mt-1">seeking co-investment</p>
          </div>
        </div>
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
        {/* Bar chart – investors by region */}
        <div className="card lg:col-span-2">
          <h2 className="text-sm font-semibold text-pif-text mb-4">Investors by Region</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={regionData} barSize={32}>
              <XAxis dataKey="name" tick={{ fill: '#57606A', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#57606A', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} cursor={{ fill: '#ffffff08' }} />
              <Bar dataKey="count" fill="#004B37" radius={[4, 4, 0, 0]}>
                {regionData.map((_, i) => (
                  <Cell key={i} fill={i === 0 ? '#C8A96E' : '#004B37'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart – status breakdown */}
        <div className="card">
          <h2 className="text-sm font-semibold text-pif-text mb-4">Relationship Status</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="45%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
              >
                {statusData.map((entry, i) => (
                  <Cell key={i} fill={STATUS_PIE_COLORS[entry.name]} />
                ))}
              </Pie>
              <Legend
                iconType="circle"
                iconSize={8}
                formatter={(v) => <span style={{ color: '#57606A', fontSize: 11 }}>{v}</span>}
              />
              <Tooltip
                formatter={(val, name) => [val, name]}
                contentStyle={{ background: '#FFFFFF', border: '1px solid #E1E4E8', borderRadius: 8, fontSize: 12 }}
                itemStyle={{ color: '#0D1117' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card">
        <h2 className="text-sm font-semibold text-pif-text mb-4">Recent Investor Activity</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b border-pif-border">
              <th className="pb-3 text-pif-muted font-medium text-xs uppercase tracking-wider">Investor</th>
              <th className="pb-3 text-pif-muted font-medium text-xs uppercase tracking-wider">Country</th>
              <th className="pb-3 text-pif-muted font-medium text-xs uppercase tracking-wider">Relationship Manager</th>
              <th className="pb-3 text-pif-muted font-medium text-xs uppercase tracking-wider">Last Contact</th>
              <th className="pb-3 text-pif-muted font-medium text-xs uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody>
            {recentActivity.map((inv, idx) => (
              <tr key={inv.id} className="table-row fade-up" style={{ animationDelay: `${idx * 60}ms`, opacity: 0, animationFillMode: 'forwards' }}>
                <td className="py-3 pr-4 font-medium text-pif-text">
                  <span className="inline-flex items-center gap-2.5">
                    <CountryBadge code={inv.countryCode} />
                    {inv.name}
                  </span>
                </td>
                <td className="py-3 pr-4 text-pif-muted">{inv.country}</td>
                <td className="py-3 pr-4 text-pif-muted">{inv.rm}</td>
                <td className="py-3 pr-4 text-pif-muted">
                  {new Date(inv.lastContact).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                </td>
                <td className="py-3">
                  <span className={`badge ${statusColors[inv.status]}`}>{inv.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/* ── Inline icons ── */
function InvestorsIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  )
}
function ActiveIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
    </svg>
  )
}
function AumIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  )
}
function OppsIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    </svg>
  )
}
