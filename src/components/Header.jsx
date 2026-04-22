export default function Header({ title, subtitle, action }) {
  return (
    <div className="sticky top-0 z-10 -mx-8 px-8 py-4 mb-6 bg-pif-dark/90 backdrop-blur-sm border-b border-pif-border/60 flex items-center justify-between">
      <div>
        <h1 className="text-xl font-semibold text-pif-text">{title}</h1>
        {subtitle && <p className="text-sm text-pif-muted mt-0.5">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}
