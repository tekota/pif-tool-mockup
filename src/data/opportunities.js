export const opportunities = [
  {
    id: 'opp-1',
    name: 'NEOM Technology Infrastructure Fund',
    sector: 'Technology',
    geography: 'GCC',
    ticketSize: 500,
    stage: 'Greenfield',
    description:
      'A flagship fund to co-invest in the digital backbone of NEOM — AI infrastructure, smart-city platforms, and connectivity networks across the region.',
    raisedPct: 38,
  },
  {
    id: 'opp-2',
    name: 'Saudi Green Energy Transition',
    sector: 'Energy',
    geography: 'GCC',
    ticketSize: 300,
    stage: 'Co-investment',
    description:
      'Co-investment opportunity in a portfolio of utility-scale solar and green hydrogen projects aligned with Vision 2030 renewable energy targets.',
    raisedPct: 62,
  },
  {
    id: 'opp-3',
    name: 'Riyadh Real Estate Development Fund',
    sector: 'Real Estate',
    geography: 'GCC',
    ticketSize: 250,
    stage: 'Follow-on',
    description:
      'Follow-on investment in a mixed-use urban development programme across Riyadh — including residential, retail, and logistics assets.',
    raisedPct: 75,
  },
  {
    id: 'opp-4',
    name: 'MENA Healthcare Growth Fund II',
    sector: 'Healthcare',
    geography: 'GCC',
    ticketSize: 150,
    stage: 'Fund commitment',
    description:
      'A growth equity fund targeting healthcare operators and medtech companies across the MENA region, targeting a 3.5× return over 8 years.',
    raisedPct: 50,
  },
  {
    id: 'opp-5',
    name: 'European Logistics Infrastructure Fund',
    sector: 'Infrastructure',
    geography: 'Europe',
    ticketSize: 400,
    stage: 'Co-investment',
    description:
      'Co-investment in a pan-European last-mile logistics platform covering 12 countries, anchored by long-term institutional leases.',
    raisedPct: 45,
  },
  {
    id: 'opp-6',
    name: 'Asia-Pacific Digital Economy Fund',
    sector: 'Technology',
    geography: 'Asia',
    ticketSize: 200,
    stage: 'Fund commitment',
    description:
      'A venture-growth fund focused on Southeast Asian fintech, e-commerce enablement, and enterprise SaaS businesses.',
    raisedPct: 30,
  },
  {
    id: 'opp-7',
    name: 'African Renewable Energy Initiative',
    sector: 'Energy',
    geography: 'Africa',
    ticketSize: 80,
    stage: 'Greenfield',
    description:
      'A blended-finance greenfield fund deploying capital into off-grid solar, mini-grid, and wind projects across Sub-Saharan Africa.',
    raisedPct: 20,
  },
  {
    id: 'opp-8',
    name: 'North America Infrastructure Debt Fund',
    sector: 'Infrastructure',
    geography: 'Americas',
    ticketSize: 600,
    stage: 'Fund commitment',
    description:
      'Senior and mezzanine debt fund targeting critical infrastructure — toll roads, airports, and utilities — in the US and Canada.',
    raisedPct: 55,
  },
]

export const sectorColors = {
  Technology:           'bg-blue-50 text-blue-700 border-blue-200',
  Energy:               'bg-amber-50 text-amber-700 border-amber-200',
  'Real Estate':        'bg-emerald-50 text-emerald-700 border-emerald-200',
  Healthcare:           'bg-rose-50 text-rose-700 border-rose-200',
  Infrastructure:       'bg-slate-100 text-slate-600 border-slate-200',
  'Financial Services': 'bg-cyan-50 text-cyan-700 border-cyan-200',
}

export const stageColors = {
  Greenfield:          'bg-pif-green/10 text-pif-green',
  'Co-investment':     'bg-sky-50 text-sky-700',
  'Follow-on':         'bg-orange-50 text-orange-700',
  'Fund commitment':   'bg-stone-100 text-stone-600',
}
