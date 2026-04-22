import { statusColors } from '../data/investors'
import CountryBadge from './CountryBadge'

function scoreColor(score) {
  if (score >= 75) return { bar: 'bg-emerald-500', text: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-200' }
  if (score >= 50) return { bar: 'bg-amber-500',   text: 'text-amber-700',   bg: 'bg-amber-50',   border: 'border-amber-200' }
  return             { bar: 'bg-red-400',           text: 'text-red-700',     bg: 'bg-red-50',     border: 'border-red-200' }
}

export default function MatchCard({ investor, score, reasoning, rank, onAddToShortlist, onViewProfile, inShortlist, style }) {
  const colors = scoreColor(score)

  return (
    <div
      className="card flex gap-4 fade-up hover:border-pif-green/40"
      style={{ ...style, transition: 'border-color 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s cubic-bezier(0.16, 1, 0.3, 1)' }}
    >
      {/* Rank badge */}
      <div className="flex-shrink-0 w-7 h-7 rounded-full bg-pif-surface-2 border border-pif-border flex items-center justify-center text-xs font-bold text-pif-muted">
        {rank}
      </div>

      <div className="flex-1 min-w-0">
        {/* Top row */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <CountryBadge code={investor.countryCode} />
              <span className="font-semibold text-pif-text text-sm">{investor.name}</span>
              <span className={`badge ${statusColors[investor.status]}`}>{investor.status}</span>
            </div>
            <p className="text-xs text-pif-muted mt-0.5">
              {investor.country} &middot; AUM ${investor.aum.toLocaleString()}B &middot; Ticket ${investor.ticketMin}–${investor.ticketMax}M
            </p>
          </div>

          {/* Score */}
          <div className={`flex-shrink-0 px-3 py-1.5 rounded-xl border ${colors.bg} ${colors.border} text-center`}>
            <p className={`text-xl font-bold ${colors.text}`}>{score}%</p>
            <p className="text-xs text-pif-muted">match</p>
          </div>
        </div>

        {/* Score bar */}
        <div className="mt-3 h-1.5 bg-pif-border rounded-full overflow-hidden">
          <div
            className={`h-full ${colors.bar} rounded-full`}
            style={{ width: `${score}%`, transition: 'width 0.7s cubic-bezier(0.16, 1, 0.3, 1)' }}
          />
        </div>

        {/* AI reasoning */}
        <div className="mt-3 p-3 bg-pif-surface-2 rounded-xl border border-pif-border/50">
          <div className="flex items-start gap-2">
            <SparkleIcon className="w-3.5 h-3.5 text-pif-gold flex-shrink-0 mt-0.5" />
            <p className="text-xs text-pif-muted leading-relaxed">{reasoning}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-3 flex gap-2">
          <button onClick={onViewProfile} className="btn-secondary text-xs py-1.5">
            View Profile
          </button>
          <button
            onClick={() => onAddToShortlist(investor)}
            className={`text-xs py-1.5 px-3 rounded-lg font-medium flex items-center gap-1.5 border active:scale-[0.98] ${
              inShortlist
                ? 'bg-amber-50 text-amber-700 border-amber-200'
                : 'bg-pif-surface-2 hover:bg-pif-border text-pif-muted border-pif-border'
            }`}
            style={{ transition: 'background-color 0.2s cubic-bezier(0.16, 1, 0.3, 1), transform 0.15s cubic-bezier(0.16, 1, 0.3, 1)' }}
          >
            {inShortlist ? <CheckIcon className="w-3 h-3" /> : <PlusIcon className="w-3 h-3" />}
            {inShortlist ? 'Shortlisted' : 'Add to Shortlist'}
          </button>
        </div>
      </div>
    </div>
  )
}

function SparkleIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
    </svg>
  )
}
function PlusIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
      <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  )
}
function CheckIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}
