import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import { investors, statusColors } from '../data/investors'
import { opportunities, sectorColors } from '../data/opportunities'
import MatchCard from '../components/MatchCard'
import Header from '../components/Header'
import CountryBadge from '../components/CountryBadge'

/* ── Scoring engine ── */
function computeScore(investor, opportunity) {
  let score = 0
  if (investor.sectors.includes(opportunity.sector)) score += 35
  const geoMatch =
    (opportunity.geography === 'GCC' && investor.region === 'GCC') ||
    (opportunity.geography === 'Europe' && investor.region === 'Europe') ||
    (opportunity.geography === 'Asia' && investor.region === 'Asia') ||
    (opportunity.geography === 'Americas' && investor.region === 'Americas') ||
    (opportunity.geography === 'Africa' && investor.region === 'Africa')
  if (geoMatch) score += 25
  if (opportunity.ticketSize >= investor.ticketMin && opportunity.ticketSize <= investor.ticketMax) score += 20
  const statusBonus = { Active: 15, 'Under NDA': 10, Committed: 5, Prospect: 2, Dormant: 0 }
  score += statusBonus[investor.status] || 0
  // Deterministic jitter
  score += ((investor.id * 7) % 7) - 3
  return Math.min(100, Math.max(0, score))
}

function buildReasoning(investor, opportunity, score) {
  const parts = []
  if (investor.sectors.includes(opportunity.sector))
    parts.push(`Strong sector alignment in ${opportunity.sector} — matches investor's stated focus areas.`)
  else
    parts.push(`No direct sector overlap with ${opportunity.sector}; consider as a cross-sector diversification play.`)

  const geoMatch =
    (opportunity.geography === 'GCC' && investor.region === 'GCC') ||
    (opportunity.geography === 'Europe' && investor.region === 'Europe') ||
    (opportunity.geography === 'Asia' && investor.region === 'Asia') ||
    (opportunity.geography === 'Americas' && investor.region === 'Americas') ||
    (opportunity.geography === 'Africa' && investor.region === 'Africa')
  if (geoMatch)
    parts.push(`Geographic alignment: investor is domiciled in the ${investor.region}, matching the opportunity's ${opportunity.geography} focus.`)
  else
    parts.push(`Geographic mismatch: investor is ${investor.region}-based; cross-regional interest would need to be confirmed.`)

  if (opportunity.ticketSize >= investor.ticketMin && opportunity.ticketSize <= investor.ticketMax)
    parts.push(`Ticket size of $${opportunity.ticketSize}M falls within investor's typical range ($${investor.ticketMin}–$${investor.ticketMax}M).`)
  else if (opportunity.ticketSize < investor.ticketMin)
    parts.push(`Ticket size ($${opportunity.ticketSize}M) is below investor's minimum ($${investor.ticketMin}M); co-investment syndication may be needed.`)
  else
    parts.push(`Ticket size ($${opportunity.ticketSize}M) exceeds investor's typical maximum ($${investor.ticketMax}M); consider a partial allocation.`)

  if (investor.status === 'Active')
    parts.push(`Relationship is active with recent engagement — high readiness for outreach.`)
  else if (investor.status === 'Under NDA')
    parts.push(`NDA in place; confidential deal information can be shared immediately.`)
  else if (investor.status === 'Committed')
    parts.push(`Investor has an existing commitment in the portfolio; strong trust basis for follow-on conversation.`)
  else if (investor.status === 'Prospect')
    parts.push(`Early-stage relationship — this opportunity could serve as a strong first engagement hook.`)
  else
    parts.push(`Relationship is currently dormant; re-engagement should be led by ${investor.rm} before outreach.`)

  return parts.join(' ')
}

/* ── Detail panel ── */
function InvestorDetailPanel({ investor, onClose }) {
  return (
    <div className="card slide-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-pif-text">Investor Profile</h3>
        <button onClick={onClose} className="text-pif-muted hover:text-pif-text">
          <CloseIcon className="w-4 h-4" />
        </button>
      </div>
      <div className="text-center mb-5">
        <div className="flex justify-center mb-2">
          <CountryBadge code={investor.countryCode} className="text-sm px-3 py-1" />
        </div>
        <p className="font-semibold text-pif-text text-sm">{investor.name}</p>
        <p className="text-xs text-pif-muted">{investor.country} · {investor.region}</p>
        <span className={`badge mt-2 ${statusColors[investor.status]}`}>{investor.status}</span>
      </div>
      <div className="space-y-3 text-xs">
        {[
          ['AUM', `$${investor.aum.toLocaleString()}B`],
          ['Ticket Range', `$${investor.ticketMin}M – $${investor.ticketMax}M`],
          ['Relationship Manager', investor.rm],
          ['Last Contact', new Date(investor.lastContact).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })],
        ].map(([label, value]) => (
          <div key={label} className="flex justify-between items-start gap-2">
            <span className="text-pif-muted uppercase tracking-wider font-medium">{label}</span>
            <span className="text-pif-text text-right">{value}</span>
          </div>
        ))}
        <div>
          <p className="text-pif-muted uppercase tracking-wider font-medium mb-1.5">Sector Interests</p>
          <div className="flex flex-wrap gap-1.5">
            {investor.sectors.map(s => (
              <span key={s} className="badge bg-pif-surface-2 text-pif-muted border border-pif-border">{s}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ── Toast ── */
function Toast({ message, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2500)
    return () => clearTimeout(t)
  }, [onDone])
  return (
    <div className="fixed bottom-6 right-6 bg-pif-surface border border-pif-border rounded-xl px-4 py-3 shadow-2xl flex items-center gap-3 fade-up z-50">
      <CheckCircleIcon className="w-5 h-5 text-emerald-400 flex-shrink-0" />
      <p className="text-sm text-pif-text">{message}</p>
    </div>
  )
}

/* ── Main page ── */
export default function AIMatching() {
  const [searchParams] = useSearchParams()
  const preselectedId = searchParams.get('opportunity') || ''

  const [selectedOpp, setSelectedOpp] = useState(
    () => opportunities.find(o => o.id === preselectedId) || null
  )
  const [results, setResults]       = useState([])
  const [loading, setLoading]       = useState(false)
  const [hasRun, setHasRun]         = useState(false)
  const [shortlist, setShortlist]   = useState([])
  const [viewProfile, setViewProfile] = useState(null)
  const [toast, setToast]           = useState(null)

  const runMatch = useCallback(() => {
    if (!selectedOpp) return
    setLoading(true)
    setHasRun(false)
    setTimeout(() => {
      const ranked = investors
        .map(inv => ({
          investor: inv,
          score: computeScore(inv, selectedOpp),
          reasoning: buildReasoning(inv, selectedOpp, computeScore(inv, selectedOpp)),
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, 8)
      setResults(ranked)
      setLoading(false)
      setHasRun(true)
    }, 1600)
  }, [selectedOpp])

  const addToShortlist = useCallback((investor) => {
    setShortlist(prev => {
      if (prev.find(i => i.id === investor.id)) return prev
      setToast(`${investor.name} added to shortlist`)
      return [...prev, investor]
    })
  }, [])

  const removeFromShortlist = (id) => {
    setShortlist(prev => prev.filter(i => i.id !== id))
  }

  const sectorBadge = selectedOpp ? sectorColors[selectedOpp.sector] : ''

  return (
    <div className="px-8">
      <Header
        title="AI Investor Matching"
        subtitle="Select an opportunity to surface the best-fit investors using AI scoring"
      />

      <div className="flex gap-6">
        {/* Left: selector + results */}
        <div className="flex-1 min-w-0 space-y-4">
          {/* Opportunity selector */}
          <div className="card">
            <h2 className="text-xs font-semibold text-pif-muted uppercase tracking-wider mb-3">Select Opportunity</h2>
            <div className="flex gap-3">
              <div className="relative flex-1">
                <select
                  className="select pr-8"
                  value={selectedOpp?.id || ''}
                  onChange={e => {
                    const opp = opportunities.find(o => o.id === e.target.value) || null
                    setSelectedOpp(opp)
                    setHasRun(false)
                    setResults([])
                  }}
                >
                  <option value="">— Choose an opportunity —</option>
                  {opportunities.map(o => (
                    <option key={o.id} value={o.id}>{o.name}</option>
                  ))}
                </select>
                <ChevronIcon className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-pif-muted pointer-events-none" />
              </div>
              <button
                onClick={runMatch}
                disabled={!selectedOpp || loading}
                className="btn-primary whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {loading ? <SpinnerIcon className="w-4 h-4 animate-spin" /> : <SparkleIcon className="w-4 h-4" />}
                {loading ? 'Analysing…' : 'Run AI Match'}
              </button>
            </div>

            {/* Selected opportunity info */}
            {selectedOpp && (
              <div className="mt-4 p-3 bg-pif-surface-2 rounded-lg border border-pif-border text-xs flex flex-wrap gap-x-4 gap-y-1.5">
                <span className={`badge border ${sectorBadge}`}>{selectedOpp.sector}</span>
                <span className="text-pif-muted">{selectedOpp.geography}</span>
                <span className="text-pif-muted">${selectedOpp.ticketSize.toLocaleString()}M ticket</span>
                <span className="text-pif-muted">{selectedOpp.stage}</span>
                <span className="text-pif-muted flex-1 text-right italic">{selectedOpp.description}</span>
              </div>
            )}
          </div>

          {/* Loading skeleton */}
          {loading && (
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="card h-28 shimmer" />
              ))}
            </div>
          )}

          {/* Results */}
          {hasRun && !loading && (
            <>
              <div className="flex items-center gap-2 text-xs text-pif-muted">
                <SparkleIcon className="w-3.5 h-3.5 text-pif-gold" />
                <span>AI matched <span className="text-pif-text font-medium">{results.length}</span> investors — ranked by fit score</span>
              </div>
              <div className="space-y-3">
                {results.map(({ investor, score, reasoning }, idx) => (
                  <MatchCard
                    key={investor.id}
                    investor={investor}
                    score={score}
                    reasoning={reasoning}
                    rank={idx + 1}
                    inShortlist={!!shortlist.find(i => i.id === investor.id)}
                    onAddToShortlist={addToShortlist}
                    onViewProfile={() => setViewProfile(investor)}
                    style={{ animationDelay: `${idx * 60}ms`, opacity: 0, animationFillMode: 'forwards' }}
                  />
                ))}
              </div>
            </>
          )}

          {/* Empty state */}
          {!loading && !hasRun && (
            <div className="card py-12 px-8">
              <div className="flex items-start gap-6">
                <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <SparkleIcon className="w-5 h-5 text-pif-gold" />
                </div>
                <div>
                  <p className="font-semibold text-pif-text text-sm mb-1">Select an opportunity to begin</p>
                  <p className="text-pif-muted text-sm leading-relaxed">
                    Choose a deal from the dropdown, then click <strong className="text-pif-text">Run AI Match</strong>.
                    The engine scores every investor in the database against sector overlap, geography, ticket size, and relationship status.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {['Sector fit', 'Geography alignment', 'Ticket range', 'Relationship readiness'].map((label, i) => (
                      <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pif-surface-2 border border-pif-border text-xs text-pif-muted">
                        <span className="w-1.5 h-1.5 rounded-full bg-pif-gold inline-block" />
                        {label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: shortlist + detail panel */}
        <div className="w-72 flex-shrink-0 space-y-4">
          {/* Shortlist */}
          <div className="card">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-semibold text-pif-muted uppercase tracking-wider">Shortlist</h2>
              {shortlist.length > 0 && (
                <span className="badge bg-pif-gold/20 text-pif-gold">{shortlist.length}</span>
              )}
            </div>
            {shortlist.length === 0 ? (
              <p className="text-xs text-pif-muted text-center py-6">
                Add investors from the results to build your shortlist.
              </p>
            ) : (
              <ul className="space-y-2">
                {shortlist.map(inv => (
                  <li key={inv.id} className="flex items-center gap-2 text-xs">
                    <CountryBadge code={inv.countryCode} />
                    <span className="text-pif-text flex-1 truncate">{inv.name}</span>
                    <button
                      onClick={() => removeFromShortlist(inv.id)}
                      className="text-pif-muted hover:text-red-400 flex-shrink-0"
                    >
                      <CloseIcon className="w-3.5 h-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {shortlist.length > 0 && (
              <button className="btn-primary w-full justify-center mt-4 text-xs">
                <ExportIcon className="w-3.5 h-3.5" />
                Export Shortlist
              </button>
            )}
          </div>

          {/* Investor detail panel */}
          {viewProfile && (
            <InvestorDetailPanel
              investor={viewProfile}
              onClose={() => setViewProfile(null)}
            />
          )}
        </div>
      </div>

      {/* Toast */}
      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
    </div>
  )
}

/* ── Inline icons ── */
function SparkleIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 17l-6.2 4.3 2.4-7.4L2 9.4h7.6z" />
    </svg>
  )
}
function SpinnerIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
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
function CheckCircleIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  )
}
function ExportIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  )
}
