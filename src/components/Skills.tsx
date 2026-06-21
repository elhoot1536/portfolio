import { useInView } from '../hooks/useIntersectionObserver';
import {
  FlaskConical, Waves, Droplets, Gauge, Zap,
  CircleDot, RotateCcw, Weight, Timer,
  Clock, Users, Target, TrendingUp, Database
} from 'lucide-react';

const equipment = [
  {
    name: 'HPLC (Agilent)',
    full: 'High Performance Liquid Chromatography',
    icon: FlaskConical,
    desc: 'Quantitative analysis of active pharmaceutical ingredients and related substances. Method development and validation using Agilent HPLC systems.',
    level: 90,
    tag: 'Advanced',
    color: 'from-blue-600 to-blue-500',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
    iconColor: 'text-blue-600',
  },
  {
    name: 'UV Spectrophotometer',
    full: 'Ultraviolet-Visible Spectroscopy',
    icon: Waves,
    desc: 'Absorbance-based quantification of drug content in pharmaceutical preparations and dissolution samples.',
    level: 88,
    tag: 'Advanced',
    color: 'from-cyan-500 to-teal-500',
    bg: 'bg-cyan-50',
    border: 'border-cyan-100',
    iconColor: 'text-cyan-600',
  },
  {
    name: 'Karl Fischer Titrator',
    full: 'Water Content Determination',
    icon: Droplets,
    desc: 'Precise moisture content determination in solid and liquid pharmaceutical dosage forms per USP/ICH specifications.',
    level: 85,
    tag: 'Proficient',
    color: 'from-sky-500 to-blue-400',
    bg: 'bg-sky-50',
    border: 'border-sky-100',
    iconColor: 'text-sky-600',
  },
  {
    name: 'pH Meter',
    full: 'Potentiometric pH Measurement',
    icon: Gauge,
    desc: 'Accurate pH measurement for liquid formulations, buffer solutions, and dissolution media calibration.',
    level: 95,
    tag: 'Expert',
    color: 'from-emerald-500 to-teal-500',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
    iconColor: 'text-emerald-600',
  },
  {
    name: 'Conductivity Meter',
    full: 'Electrical Conductivity Testing',
    icon: Zap,
    desc: 'Assessment of water purity, ionic content, and solution conductivity in pharmaceutical water systems.',
    level: 90,
    tag: 'Advanced',
    color: 'from-yellow-500 to-amber-500',
    bg: 'bg-yellow-50',
    border: 'border-yellow-100',
    iconColor: 'text-yellow-600',
  },
  {
    name: 'Dissolution Tester',
    full: 'In-Vitro Drug Release Testing',
    icon: CircleDot,
    desc: 'USP-compliant dissolution testing of solid oral dosage forms to assess drug release profiles and bioavailability.',
    level: 87,
    tag: 'Proficient',
    color: 'from-violet-500 to-blue-500',
    bg: 'bg-violet-50',
    border: 'border-violet-100',
    iconColor: 'text-violet-600',
  },
  {
    name: 'Disintegration Tester',
    full: 'Tablet Disintegration Analysis',
    icon: Timer,
    desc: 'Time-based disintegration testing for tablets and capsules per pharmacopeial specifications.',
    level: 88,
    tag: 'Proficient',
    color: 'from-rose-500 to-pink-500',
    bg: 'bg-rose-50',
    border: 'border-rose-100',
    iconColor: 'text-rose-600',
  },
  {
    name: 'Hardness Tester',
    full: 'Tablet Crushing Strength',
    icon: Weight,
    desc: 'Mechanical strength testing to ensure tablet integrity during manufacturing, packaging, and transportation.',
    level: 92,
    tag: 'Advanced',
    color: 'from-slate-600 to-slate-500',
    bg: 'bg-slate-50',
    border: 'border-slate-100',
    iconColor: 'text-slate-600',
  },
  {
    name: 'Friability Tester',
    full: 'Tablet Surface Durability',
    icon: RotateCcw,
    desc: 'Rotational abrasion testing to evaluate tablet resistance to chipping, cracking, and breakage.',
    level: 90,
    tag: 'Advanced',
    color: 'from-orange-500 to-amber-500',
    bg: 'bg-orange-50',
    border: 'border-orange-100',
    iconColor: 'text-orange-600',
  },
];

const softSkills = [
  { icon: Clock, text: 'Time Management & Multitasking' },
  { icon: Target, text: 'Precision & Accuracy in Testing' },
  { icon: Users, text: 'Cross-Functional Communication' },
  { icon: TrendingUp, text: 'Continuous Learning' },
  { icon: Database, text: 'Data Management (Excel/GMP records)' },
];

export default function Skills() {
  const { ref, inView } = useInView();

  return (
    <section id="skills" className="py-24 bg-white">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 section-enter ${inView ? 'section-visible' : ''}`}
      >
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-blue-600 tracking-widest uppercase">Technical Expertise</span>
          <h2 className="font-display text-4xl md:text-5xl font-700 text-slate-900 mt-2">Laboratory Skills</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" />
          <p className="mt-4 text-slate-500 max-w-xl mx-auto">
            Hands-on proficiency with industry-standard pharmaceutical analytical instruments
          </p>
        </div>

        {/* Equipment grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {equipment.map((eq) => {
            const Icon = eq.icon;
            return (
              <div
                key={eq.name}
                className={`rounded-2xl border ${eq.border} ${eq.bg} p-6 card-hover`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center`}>
                    <Icon size={20} className={eq.iconColor} />
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full bg-white text-slate-600 border border-slate-200`}>
                    {eq.tag}
                  </span>
                </div>
                <h3 className="font-semibold text-slate-900 text-sm leading-tight">{eq.name}</h3>
                <p className={`text-xs mt-0.5 mb-3 ${eq.iconColor} font-medium`}>{eq.full}</p>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">{eq.desc}</p>

                {/* Progress bar */}
                <div className="mt-auto">
                  <div className="flex justify-between text-xs text-slate-500 mb-1.5">
                    <span>Proficiency</span>
                    <span>{eq.level}%</span>
                  </div>
                  <div className="h-1.5 bg-white rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${eq.color} rounded-full transition-all duration-1000`}
                      style={{ width: inView ? `${eq.level}%` : '0%' }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Soft skills */}
        <div className="bg-gradient-to-br from-blue-950 to-slate-900 rounded-3xl p-8 md:p-12">
          <h3 className="font-display text-2xl font-700 text-white text-center mb-8">Professional Competencies</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {softSkills.map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-white/10 border border-white/10 hover:bg-white/15 transition-colors text-center"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-500/30 flex items-center justify-center">
                  <Icon size={18} className="text-cyan-300" />
                </div>
                <span className="text-sm text-slate-300 font-medium leading-tight">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
