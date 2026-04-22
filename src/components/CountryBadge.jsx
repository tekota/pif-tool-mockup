export default function CountryBadge({ code, className = '' }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded text-[10px] font-semibold bg-slate-100 text-slate-500 border border-slate-200 tracking-wider px-1.5 py-0.5 ${className}`}
    >
      {code}
    </span>
  )
}
