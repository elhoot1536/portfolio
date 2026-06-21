import { useInView } from '../hooks/useIntersectionObserver';
import { Award, BookOpen, FlaskConical, Shield } from 'lucide-react';

const certs = [
  {
    title: 'Analytical Chemistry Diploma',
    issuer: 'Continuing Education Institute — Egypt',
    year: '2024',
    icon: FlaskConical,
    color: 'from-blue-600 to-cyan-500',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
    iconColor: 'text-blue-600',
    desc: 'Advanced training in analytical instrumentation, method development, quantitative analysis, and pharmaceutical quality control techniques.',
  },
  {
    title: "Bachelor's Degree in Science",
    issuer: 'Benha University — Faculty of Science',
    year: '2023',
    icon: BookOpen,
    color: 'from-emerald-500 to-teal-500',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
    iconColor: 'text-emerald-600',
    desc: 'Dual-discipline degree in Microbiology and Chemistry with a graduating GPA of 2.85/4.00 and an A+ graduation project.',
  },
  {
    title: 'Forensic Medical Sciences Training',
    issuer: 'National Center for Social and Criminal Research',
    year: '2023',
    icon: Shield,
    color: 'from-slate-600 to-slate-500',
    bg: 'bg-slate-50',
    border: 'border-slate-200',
    iconColor: 'text-slate-600',
    desc: 'Certified training program covering forensic analytical methods, evidence documentation, and scientific investigation procedures.',
  },
  {
    title: 'Pharmaceutical QC Internship Certificate',
    issuer: 'Hi Pharm for Pharmaceutical Manufacturing',
    year: '2025',
    icon: Award,
    color: 'from-amber-500 to-orange-500',
    bg: 'bg-amber-50',
    border: 'border-amber-100',
    iconColor: 'text-amber-600',
    desc: 'Industry-recognized internship completion certificate demonstrating practical QC laboratory skills in a GMP pharmaceutical environment.',
  },
];

export default function Certifications() {
  const { ref, inView } = useInView();

  return (
    <section id="certifications" className="py-24 bg-slate-50">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 section-enter ${inView ? 'section-visible' : ''}`}
      >
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-blue-600 tracking-widest uppercase">Credentials</span>
          <h2 className="font-display text-4xl md:text-5xl font-700 text-slate-900 mt-2">Certifications</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" />
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {certs.map((cert, i) => {
            const Icon = cert.icon;
            return (
              <div
                key={i}
                className={`bg-white rounded-2xl border ${cert.border} shadow-sm overflow-hidden card-hover`}
              >
                <div className={`h-1 bg-gradient-to-r ${cert.color}`} />
                <div className="p-7 flex gap-5">
                  <div className={`w-12 h-12 rounded-xl ${cert.bg} flex items-center justify-center flex-shrink-0`}>
                    <Icon size={22} className={cert.iconColor} />
                  </div>
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-semibold text-slate-900 text-sm leading-tight">{cert.title}</h3>
                      <span className="text-xs font-bold text-slate-400 flex-shrink-0 mt-0.5">{cert.year}</span>
                    </div>
                    <p className={`text-xs font-semibold mt-1 mb-3 ${cert.iconColor}`}>{cert.issuer}</p>
                    <p className="text-xs text-slate-600 leading-relaxed">{cert.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
