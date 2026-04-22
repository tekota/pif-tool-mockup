import { useNavigate } from 'react-router-dom'
import { opportunities, sectorColors, stageColors } from '../data/opportunities'
import Header from '../components/Header'

export default function Opportunities() {
  const navigate = useNavigate()

  const [featured, ...rest] = opportunities

  return (
    <div className="px-8">
      <Header
        title="Investment Opportunities"
        subtitle={`${opportunities.length} active opportunities seeking co-investment`}
      />

      {/* Featured card — full width */}
      <div className="mb-4">
        <OpportunityCard
          opp={featured}
          onMatch={() => navigate(`/matching?opportunity=${featured.id}`)}
          featured
        />
      </div>

      {/* Remaining — 2-col asymmetric grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {rest.map(opp => (
          <OpportunityCard
            key={opp.id}
            opp={opp}
            onMatch={() => navigate(`/matching?opportunity=${opp.id}`)}
          />
        ))}
      </div>
    </div>
  )
}

function OpportunityCard({ opp, onMatch, featured = false }) {
  const sectorCls = sectorColors[opp.sector] || 'bg-pif-surface-2 text-pif-muted border-pif-border'
  const stageCls  = stageColors[opp.stage]  || 'bg-pif-surface-2 text-pif-muted'

  if (featured) {
    return (
      <div className="card hover:border-pif-green/40 transition-colors" style={{ transition: 'border-color 0.2s cubic-bezier(0.16, 1, 0.3, 1)' }}>
        <div className="flex flex-col md:flex-row gap-6">
          {/* Left: text content */}
          <div className="flex-1 min-w-0 flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-pif-muted uppercase tracking-wider mb-1.5">Featured</p>
                <h3 className="text-lg font-semibold text-pif-text leading-snug">{opp.name}</h3>
              </div>
              <span className={`badge border flex-shrink-0 ${sectorCls}`}>{opp.sector}</span>
            </div>
            <p className="text-sm text-pif-muted leading-relaxed">{opp.description}</p>
            <div className="flex flex-wrap gap-2 text-xs">
              <MetaChip icon={<GeoIcon />} label={opp.geography} />
              <MetaChip icon={<TicketIcon />} label={`$${opp.ticketSize.toLocaleString()}M ticket`} />
              <span className={`badge ${stageCls}`}>{opp.stage}</span>
            </div>
          </div>
          {/* Right: progress + CTA */}
          <div className="flex flex-col justify-between gap-4 md:w-56 flex-shrink-0">
            <div>
              <div className="flex justify-between text-xs text-pif-muted mb-2">
                <span>Capital raised</span>
                <span className="text-pif-text font-semibold">{opp.raisedPct}%</span>
              </div>
              <div className="h-2 bg-pif-border rounded-full overflow-hidden">
                <div
                  className="h-full bg-pif-green rounded-full"
                  style={{ width: `${opp.raisedPct}%`, transition: 'width 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }}
                />
              </div>
              <p className="text-xs text-pif-muted mt-1.5">
                ${Math.round(opp.ticketSize * opp.raisedPct / 100)}M of ${opp.ticketSize}M
              </p>
            </div>
            <button onClick={onMatch} className="btn-primary w-full justify-center">
              <SparkleIcon className="w-4 h-4" />
              Find Matching Investors
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card flex flex-col gap-4 hover:border-pif-green/40 transition-colors" style={{ transition: 'border-color 0.2s cubic-bezier(0.16, 1, 0.3, 1)' }}>
      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold text-pif-text leading-snug">{opp.name}</h3>
        <span className={`badge border flex-shrink-0 ${sectorCls}`}>{opp.sector}</span>
      </div>

      {/* Description */}
      <p className="text-xs text-pif-muted leading-relaxed line-clamp-3">{opp.description}</p>

      {/* Meta chips */}
      <div className="flex flex-wrap gap-2 text-xs">
        <MetaChip icon={<GeoIcon />} label={opp.geography} />
        <MetaChip icon={<TicketIcon />} label={`$${opp.ticketSize.toLocaleString()}M ticket`} />
        <span className={`badge ${stageCls}`}>{opp.stage}</span>
      </div>

      {/* Capital raise progress */}
      <div>
        <div className="flex justify-between text-xs text-pif-muted mb-1.5">
          <span>Capital raised</span>
          <span className="text-pif-text font-medium">{opp.raisedPct}%</span>
        </div>
        <div className="h-1.5 bg-pif-border rounded-full overflow-hidden">
          <div
            className="h-full bg-pif-green-light rounded-full"
            style={{ width: `${opp.raisedPct}%`, transition: 'width 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }}
          />
        </div>
      </div>

      {/* CTA */}
      <button onClick={onMatch} className="btn-primary w-full justify-center mt-auto">
        <SparkleIcon className="w-4 h-4" />
        Find Matching Investors
      </button>
    </div>
  )
}

function MetaChip({ icon, label }) {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-pif-surface-2 border border-pif-border text-pif-muted">
      <span className="w-3 h-3 text-pif-muted">{icon}</span>
      {label}
    </span>
  )
}

function GeoIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3 h-3">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  )
}
function TicketIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3 h-3">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  )
}
function SparkleIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
    </svg>
  )
}
