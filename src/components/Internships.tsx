import { useInView } from '../hooks/useIntersectionObserver';
import { Building2, Calendar, ChevronRight } from 'lucide-react';

const internships = [
  {
    org: 'Hi Pharm for Pharmaceutical Manufacturing',
    role: 'Internship Program',
    period: 'May 2025 – Oct 2025',
    color: 'from-blue-600 to-cyan-500',
    abbr: 'HP',
    desc: 'Immersive internship in a pharmaceutical manufacturing environment, gaining firsthand experience in quality control operations, GMP compliance, and analytical testing procedures for finished pharmaceutical products prior to joining ATCO Pharma.',
    skills: ['Pharmaceutical QC', 'GMP Compliance', 'Analytical Testing', 'Documentation'],
  },
  {
    org: 'Holding Company for Drinking Water and Wastewater',
    role: 'Technical Internship',
    period: 'Internship Period',
    color: 'from-teal-500 to-emerald-500',
    abbr: 'HW',
    desc: 'Gained practical experience in water quality testing and analytical chemistry within a regulated utility laboratory. Applied physicochemical testing methods to assess potable water and wastewater treatment parameters per Egyptian standards.',
    skills: ['Water Quality Analysis', 'Environmental Testing', 'Regulatory Compliance', 'Lab Protocols'],
  },
  {
    org: 'National Center for Social and Criminal Research',
    role: 'Forensic Medical Sciences Training',
    period: 'Training Program',
    color: 'from-slate-700 to-slate-600',
    abbr: 'NC',
    desc: 'Specialized training program in forensic medical sciences, covering evidence handling, scientific investigation methodologies, and the application of analytical chemistry in medico-legal contexts.',
    skills: ['Forensic Analysis', 'Evidence Handling', 'Scientific Investigation', 'Legal Documentation'],
  },
];

export default function Internships() {
  const { ref, inView } = useInView();

  return (
    <section id="internships" className="py-24 bg-white">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 section-enter ${inView ? 'section-visible' : ''}`}
      >
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-blue-600 tracking-widest uppercase">Field Training</span>
          <h2 className="font-display text-4xl md:text-5xl font-700 text-slate-900 mt-2">Internships & Training</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" />
          <p className="mt-4 text-slate-500 max-w-xl mx-auto">
            Diverse industry exposure across pharmaceutical, environmental, and forensic domains
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-7">
          {internships.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden card-hover flex flex-col"
            >
              <div className={`h-1.5 bg-gradient-to-r ${item.color}`} />
              <div className="p-7 flex flex-col flex-1">
                {/* Logo + period */}
                <div className="flex items-start justify-between mb-5">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white font-display font-700 text-sm shadow-md`}>
                    {item.abbr}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500">
                    <Calendar size={12} />
                    <span>{item.period}</span>
                  </div>
                </div>

                <h3 className="font-semibold text-slate-900 text-sm leading-tight mb-1">{item.org}</h3>
                <p className="text-blue-600 text-xs font-semibold mb-3">{item.role}</p>
                <p className="text-slate-600 text-sm leading-relaxed mb-5 flex-1">{item.desc}</p>

                {/* Skill chips */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {item.skills.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-medium border border-blue-100"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
