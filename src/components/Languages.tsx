import { useInView } from '../hooks/useIntersectionObserver';
import { Globe } from 'lucide-react';

const languages = [
  {
    lang: 'Arabic',
    level: 'Native / Mother Language',
    proficiency: 100,
    flag: 'AR',
    color: 'from-green-500 to-emerald-500',
  },
  {
    lang: 'English',
    level: 'Professional Proficiency',
    proficiency: 75,
    flag: 'EN',
    color: 'from-blue-600 to-cyan-500',
    skills: ['Reading', 'Writing', 'Speaking', 'Listening'],
  },
];

export default function Languages() {
  const { ref, inView } = useInView();

  return (
    <section id="languages" className="py-20 bg-white">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 section-enter ${inView ? 'section-visible' : ''}`}
      >
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-blue-600 tracking-widest uppercase">Communication</span>
          <h2 className="font-display text-4xl md:text-5xl font-700 text-slate-900 mt-2">Languages</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" />
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center max-w-2xl mx-auto">
          {languages.map((l) => (
            <div
              key={l.lang}
              className="flex-1 bg-white rounded-2xl border border-slate-100 shadow-sm p-7 card-hover text-center"
            >
              <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${l.color} flex items-center justify-center mx-auto mb-4 shadow-md`}>
                <Globe size={24} className="text-white" />
              </div>
              <h3 className="font-display text-xl font-700 text-slate-900">{l.lang}</h3>
              <p className="text-blue-600 text-sm font-semibold mt-1 mb-4">{l.level}</p>

              <div className="mb-3">
                <div className="flex justify-between text-xs text-slate-500 mb-1.5">
                  <span>Proficiency</span>
                  <span>{l.proficiency}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full bg-gradient-to-r ${l.color} rounded-full transition-all duration-1000 delay-300`}
                    style={{ width: inView ? `${l.proficiency}%` : '0%' }}
                  />
                </div>
              </div>

              {l.skills && (
                <div className="flex flex-wrap gap-1.5 justify-center mt-4">
                  {l.skills.map((s) => (
                    <span key={s} className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-medium">
                      {s}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
