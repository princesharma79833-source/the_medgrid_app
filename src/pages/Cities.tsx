import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MapPin, ArrowRight, Search, Building2, Leaf, Clock, TrendingDown, BedDouble, Stethoscope } from 'lucide-react'
import { indianCities } from '../data/destinations'
import { networkFacilities } from '../data/network'
import { uploadedCapacity } from '../data/operations'

type StatFilter = 'hospitals' | 'ayush' | 'savings' | null

export default function Cities() {
  const [q, setQ] = useState('')
  const [activeStat, setActiveStat] = useState<StatFilter>(null)
  const filtered = indianCities.filter((d) =>
    d.city.toLowerCase().includes(q.toLowerCase()) ||
    d.state.toLowerCase().includes(q.toLowerCase()) ||
    d.topTreatments.some((t) => t.toLowerCase().includes(q.toLowerCase())),
  )
  const capacityByFacility = new Map<string, number>()
  for (const row of uploadedCapacity) capacityByFacility.set(row.facilityId, (capacityByFacility.get(row.facilityId) ?? 0) + (Number(row.exactCount) || 0))

  const statPanel = activeStat ? indianCities.reduce((best, city) => {
    const current = activeStat === 'hospitals' ? city.hospitals : activeStat === 'ayush' ? city.ayushCenters : parseInt(city.avgSavings.slice(1, 3), 10)
    const bestValue = activeStat === 'hospitals' ? best.hospitals : activeStat === 'ayush' ? best.ayushCenters : parseInt(best.avgSavings.slice(1, 3), 10)
    return current > bestValue ? city : best
  }, indianCities[0]) : null

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
      <div className="text-center max-w-2xl mx-auto">
        <span className="chip bg-primary-100 text-primary-700"><MapPin size={13} /> Indian Cities</span>
        <h1 className="section-title mt-3 text-4xl">Heal across India's top medical cities</h1>
        <p className="mt-3 text-slate-600">From surgical hubs like Chennai and Delhi to wellness capitals like Kerala and Rishikesh — compare hospitals, AYUSH centers, and savings across India.</p>
        <div className="mt-6 relative max-w-md mx-auto">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search city, state, or treatment…" className="input pl-11" />
        </div>
      </div>

      <div className="mx-auto mt-8 grid max-w-2xl grid-cols-3 gap-px overflow-hidden border border-slate-200 bg-slate-200">
        {([
          ['hospitals', 'Most hospitals', Building2],
          ['ayush', 'Most AYUSH centres', Leaf],
          ['savings', 'Deepest savings', TrendingDown],
        ] as const).map(([key, label, Icon]) => (
          <button key={key} onClick={() => setActiveStat(activeStat === key ? null : key)} className={`flex items-center justify-center gap-2 px-3 py-3.5 text-xs font-semibold transition ${activeStat === key ? 'bg-primary-600 text-white' : 'bg-white text-slate-600 hover:bg-primary-50 hover:text-primary-700'}`}>
            <Icon size={15} /> {label}
          </button>
        ))}
      </div>
      {statPanel && (
        <div className="mx-auto mt-3 max-w-2xl border border-primary-200 bg-primary-50 px-4 py-3 text-sm text-primary-900 animate-fade-in">
          <strong>{statPanel.city}, {statPanel.state}</strong> leads on {activeStat === 'hospitals' ? `${statPanel.hospitals} hospitals in the directory` : activeStat === 'ayush' ? `${statPanel.ayushCenters} AYUSH centres` : `${statPanel.avgSavings} typical savings`}.
          <Link to="/hospitals" className="ml-2 inline-flex items-center gap-1 font-bold text-primary-700 hover:underline">Browse facilities <ArrowRight size={13} /></Link>
        </div>
      )}

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((d, i) => (
          <div key={d.id} className="card group p-6 hover:-translate-y-1 hover:shadow-glow transition-all duration-300 animate-fade-up" style={{ animationDelay: `${i * 50}ms` }}>
            <div className="flex items-center gap-3">
              <span className="text-4xl">{d.emoji}</span>
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900">{d.city}</h3>
                <p className="text-sm text-slate-500">{d.state}</p>
              </div>
            </div>

            <p className="mt-3 text-sm text-slate-600 leading-relaxed">{d.blurb}</p>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <Link to="/hospitals" className={`rounded-xl p-3 text-center transition hover:-translate-y-0.5 hover:shadow-md ${activeStat === 'hospitals' ? 'bg-primary-600 text-white' : 'bg-primary-50/70 hover:bg-primary-100'}`}>
                <Building2 size={14} className={`mx-auto ${activeStat === 'hospitals' ? 'text-white' : 'text-primary-500'}`} />
                <p className={`text-xs mt-1 ${activeStat === 'hospitals' ? 'text-primary-100' : 'text-slate-500'}`}>Hospitals</p>
                <p className={`font-display font-bold text-sm ${activeStat === 'hospitals' ? 'text-white' : 'text-primary-700'}`}>{d.hospitals}</p>
              </Link>
              <Link to="/ayush" className={`rounded-xl p-3 text-center transition hover:-translate-y-0.5 hover:shadow-md ${activeStat === 'ayush' ? 'bg-primary-600 text-white' : 'bg-accent-50/70 hover:bg-accent-100'}`}>
                <Leaf size={14} className={`mx-auto ${activeStat === 'ayush' ? 'text-white' : 'text-accent-500'}`} />
                <p className={`text-xs mt-1 ${activeStat === 'ayush' ? 'text-primary-100' : 'text-slate-500'}`}>AYUSH</p>
                <p className={`font-display font-bold text-sm ${activeStat === 'ayush' ? 'text-white' : 'text-primary-700'}`}>{d.ayushCenters}</p>
              </Link>
              <Link to="/treatments" className={`rounded-xl p-3 text-center transition hover:-translate-y-0.5 hover:shadow-md ${activeStat === 'savings' ? 'bg-primary-600 text-white' : 'bg-primary-50/70 hover:bg-primary-100'}`}>
                <TrendingDown size={14} className={`mx-auto ${activeStat === 'savings' ? 'text-white' : 'text-primary-500'}`} />
                <p className={`text-xs mt-1 ${activeStat === 'savings' ? 'text-primary-100' : 'text-slate-500'}`}>Savings</p>
                <p className={`font-display font-bold text-sm ${activeStat === 'savings' ? 'text-white' : 'text-primary-700'}`}>{d.avgSavings}</p>
              </Link>
            </div>

            <div className="mt-4">
              <p className="text-xs font-semibold text-slate-500">Specialties</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {d.topTreatments.map((t) => (
                  <Link key={t} to="/treatments" className="chip bg-slate-100 text-slate-600 transition hover:bg-primary-100 hover:text-primary-700">{t}</Link>
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-slate-500">
              <span className="flex items-center gap-1.5"><Stethoscope size={13} /> {networkFacilities.filter((f) => f.city === d.city).length || d.hospitals} mapped facilities</span>
              <span className="flex items-center gap-1.5"><BedDouble size={13} /> {Array.from(capacityByFacility.entries()).filter(([facilityId]) => networkFacilities.some((f) => f.id === facilityId && f.city === d.city)).reduce((total, [, count]) => total + count, 0) || '—'} dataset beds</span>
              <span className="flex items-center gap-1.5"><Clock size={13} /> Typical stay varies by treatment</span>
            </div>

            <Link to="/hospitals" className="btn-secondary w-full mt-5 group-hover:bg-primary-50">
              Explore hospitals <ArrowRight size={15} />
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
