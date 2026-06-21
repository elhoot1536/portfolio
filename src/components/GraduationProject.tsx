import { useInView } from '../hooks/useIntersectionObserver';
import { FlaskConical, Target, Microscope, BarChart3, Award, Leaf, ChevronRight } from 'lucide-react';

const objectives = [
  'Investigate bacteriophage (phage) diversity in Egyptian agricultural soil ecosystems',
  'Evaluate the potential of phages as biological control agents against plant-pathogenic bacteria',
  'Isolate, characterize, and identify phage strains with broad-spectrum antibacterial activity',
  'Assess phage efficacy as a sustainable, eco-friendly alternative to chemical pesticides in crop protection',
];

const methods = [
  { label: 'Microbiological', items: ['Plaque assay technique', 'Bacterial culture & isolation', 'Host range determination'] },
  { label: 'Analytical', items: ['Electron microscopy for morphology', 'Biochemical characterization', 'Statistical data analysis'] },
  { label: 'Molecular', items: ['DNA extraction protocols', 'PCR-based identification', 'Comparative genomic analysis'] },
];

const results = [
  'Successfully isolated multiple bacteriophage strains from agricultural soil samples',
  'Demonstrated significant antibacterial activity against key plant-pathogenic species',
  'Established a phage library with documented host-range profiles for agricultural application',
  'Contributed data supporting phage biocontrol as a viable alternative to chemical pesticide use',
  'Research findings presented in final thesis — evaluated and awarded the highest grade (A+)',
];

export default function GraduationProject() {
  const { ref, inView } = useInView();

  return (
    <section id="project" className="py-24 bg-gradient-to-br from-slate-50 to-blue-50">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 section-enter ${inView ? 'section-visible' : ''}`}
      >
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-blue-600 tracking-widest uppercase">Featured Research</span>
          <h2 className="font-display text-4xl md:text-5xl font-700 text-slate-900 mt-2">Graduation Project</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" />
        </div>

        {/* Header card */}
        <div className="bg-gradient-to-br from-blue-900 via-blue-950 to-slate-900 rounded-3xl p-8 md:p-12 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-56 h-56 bg-blue-500/15 rounded-full blur-2xl" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6 justify-between">
            <div className="flex items-start gap-5">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-xl">
                <Leaf size={28} className="text-white" />
              </div>
              <div>
                <p className="text-blue-300 text-sm font-medium tracking-wide uppercase mb-1">Graduation Research Project</p>
                <h3 className="font-display text-2xl md:text-3xl font-700 text-white leading-tight">
                  Bacteriophage in Agriculture
                </h3>
                <p className="text-slate-400 mt-2 text-sm max-w-lg">
                  A scientific investigation into the biological control potential of bacteriophages as
                  eco-sustainable alternatives to chemical pesticides in Egyptian agricultural systems.
                </p>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center w-28 h-28 rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 shadow-2xl flex-shrink-0 mx-auto md:mx-0">
              <Award size={24} className="text-white mb-1" />
              <p className="text-white font-display text-3xl font-700 leading-none">A+</p>
              <p className="text-yellow-100 text-xs font-semibold mt-0.5">Grade</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Objectives */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-7 card-hover">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-xl bg-blue-100 flex items-center justify-center">
                <Target size={18} className="text-blue-600" />
              </div>
              <h4 className="font-display text-lg font-700 text-slate-900">Research Objectives</h4>
            </div>
            <ul className="space-y-3">
              {objectives.map((obj, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed">
                  <ChevronRight size={15} className="text-blue-500 mt-0.5 flex-shrink-0" />
                  {obj}
                </li>
              ))}
            </ul>
          </div>

          {/* Results */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-7 card-hover">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center">
                <BarChart3 size={18} className="text-emerald-600" />
              </div>
              <h4 className="font-display text-lg font-700 text-slate-900">Key Results & Findings</h4>
            </div>
            <ul className="space-y-3">
              {results.map((res, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
                  {res}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Methodologies */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-7">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-xl bg-cyan-100 flex items-center justify-center">
              <Microscope size={18} className="text-cyan-600" />
            </div>
            <h4 className="font-display text-lg font-700 text-slate-900">Methods & Technologies Used</h4>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {methods.map(({ label, items }) => (
              <div key={label} className="bg-slate-50 rounded-xl p-5">
                <p className="font-semibold text-slate-800 text-sm mb-3 flex items-center gap-2">
                  <FlaskConical size={14} className="text-blue-500" />
                  {label} Techniques
                </p>
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li key={item} className="text-xs text-slate-600 flex items-start gap-2">
                      <span className="w-1 h-1 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
