import { useState } from 'react'
import { investors, statusColors } from '../data/investors'
import Header from '../components/Header'
import CountryBadge from '../components/CountryBadge'

const REGIONS   = ['All', 'GCC', 'Europe', 'Asia', 'Americas', 'Africa']
const STATUSES  = ['All', 'Active', 'Under NDA', 'Committed', 'Prospect', 'Dormant']
const AUM_TIERS = ['All', '< $50B', '$50–500B', '$500B+']

function aumTierMatch(aum, tier) {
  if (tier === 'All') return true
  if (tier === '< $50B')    return aum < 50
  if (tier === '$50–500B')  return aum >= 50 && aum < 500
  return aum >= 500
}

export default function Investors() {
  const [search, setSearch]     = useState('')
  const [region, setRegion]     = useState('All')
  const [status, setStatus]     = useState('All')
  const [aumTier, setAumTier]   = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered = investors.filter(inv => {
    const q = search.toLowerCase()
    return (
      (inv.name.toLowerCase().includes(q) || inv.country.toLowerCase().includes(q)) &&
      (region === 'All' || inv.region === region) &&
      (status === 'All' || inv.status === status) &&
      aumTierMatch(inv.aum, aumTier)
    )
  })

  return (
    <div className="px-8">
      <Header
        title="Investor Database"
        subtitle={`${filtered.length} of ${investors.length} investors`}
      />

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-52">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-pif-muted" />
          <input
            className="input pl-9"
            placeholder="Search by name or country…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <FilterSelect label="Region"  value={region}  onChange={setRegion}  options={REGIONS} />
        <FilterSelect label="Status"  value={status}  onChange={setStatus}  options={STATUSES} />
        <FilterSelect label="AUM"     value={aumTier} onChange={setAumTier} options={AUM_TIERS} />
      </div>

      {/* Table + detail panel */}
      <div className="flex gap-4">
        <div className={`card p-0 flex-1 overflow-auto transition-all ${selected ? 'min-w-0' : ''}`}>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b border-pif-border">
                {['Investor', 'Region', 'AUM', 'Ticket Range', 'Sectors', 'Status', 'RM', 'Last Contact'].map(h => (
                  <th key={h} className="px-4 py-3 text-pif-muted font-medium text-xs uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(inv => (
                <tr
                  key={inv.id}
                  onClick={() => setSelected(selected?.id === inv.id ? null : inv)}
                  className={`table-row ${selected?.id === inv.id ? 'bg-pif-green/10' : ''}`}
                >
                  <td className="px-4 py-3 font-medium text-pif-text whitespace-nowrap">
                    <span className="inline-flex items-center gap-2.5">
                      <CountryBadge code={inv.countryCode} />
                      {inv.name}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-pif-muted whitespace-nowrap">{inv.region}</td>
                  <td className="px-4 py-3 text-pif-muted whitespace-nowrap">${inv.aum.toLocaleString()}B</td>
                  <td className="px-4 py-3 text-pif-muted whitespace-nowrap">${inv.ticketMin}–${inv.ticketMax}M</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {inv.sectors.slice(0, 2).map(s => (
                        <span key={s} className="badge bg-pif-surface-2 text-pif-muted border border-pif-border">{s}</span>
                      ))}
                      {inv.sectors.length > 2 && (
                        <span className="badge bg-pif-surface-2 text-pif-muted border border-pif-border">+{inv.sectors.length - 2}</span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`badge ${statusColors[inv.status]}`}>{inv.status}</span>
                  </td>
                  <td className="px-4 py-3 text-pif-muted whitespace-nowrap">{inv.rm}</td>
                  <td className="px-4 py-3 text-pif-muted whitespace-nowrap">
                    {new Date(inv.lastContact).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-pif-muted">No investors match your filters.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Side detail panel */}
        {selected && (
          <div className="w-80 flex-shrink-0 card slide-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-pif-text">Investor Profile</h3>
              <button onClick={() => setSelected(null)} className="text-pif-muted hover:text-pif-text">
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="text-center mb-5">
              <div className="flex justify-center mb-2">
                <CountryBadge code={selected.countryCode} className="text-sm px-3 py-1" />
              </div>
              <p className="font-semibold text-pif-text text-sm">{selected.name}</p>
              <p className="text-xs text-pif-muted">{selected.country} · {selected.region}</p>
              <span className={`badge mt-2 ${statusColors[selected.status]}`}>{selected.status}</span>
            </div>

            <div className="space-y-3 text-xs">
              <DetailRow label="AUM"            value={`$${selected.aum.toLocaleString()}B`} />
              <DetailRow label="Ticket Range"   value={`$${selected.ticketMin}M – $${selected.ticketMax}M`} />
              <DetailRow label="Relationship Manager" value={selected.rm} />
              <DetailRow
                label="Last Contact"
                value={new Date(selected.lastContact).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
              />
              <div>
                <p className="text-pif-muted uppercase tracking-wider font-medium mb-1.5">Sector Interests</p>
                <div className="flex flex-wrap gap-1.5">
                  {selected.sectors.map(s => (
                    <span key={s} className="badge bg-pif-surface-2 text-pif-muted border border-pif-border">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function FilterSelect({ label, value, onChange, options }) {
  return (
    <div className="relative">
      <select
        className="select pr-8 min-w-32"
        value={value}
        onChange={e => onChange(e.target.value)}
      >
        {options.map(o => (
          <option key={o} value={o}>{o === 'All' ? `${label}: All` : o}</option>
        ))}
      </select>
      <ChevronIcon className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-pif-muted pointer-events-none" />
    </div>
  )
}

function DetailRow({ label, value }) {
  return (
    <div className="flex justify-between items-start gap-2">
      <span className="text-pif-muted uppercase tracking-wider font-medium">{label}</span>
      <span className="text-pif-text text-right">{value}</span>
    </div>
  )
}

function SearchIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  )
}
function ChevronIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}
function CloseIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}
