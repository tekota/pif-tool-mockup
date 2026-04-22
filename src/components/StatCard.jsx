export default function StatCard({ label, value, sub, icon: Icon, accent }) {
  return (
    <div className="card flex items-start gap-4">
      {Icon && (
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: accent ? `${accent}22` : '#004B3722' }}
        >
          <Icon className="w-5 h-5" style={{ color: accent || '#C8A96E' }} />
        </div>
      )}
      <div className="min-w-0">
        <p className="text-pif-muted text-xs font-medium uppercase tracking-wider">{label}</p>
        <p className="text-2xl font-bold text-pif-text mt-1">{value}</p>
        {sub && <p className="text-xs text-pif-muted mt-0.5">{sub}</p>}
      </div>
    </div>
  )
}
