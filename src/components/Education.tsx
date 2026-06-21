import { useInView } from '../hooks/useIntersectionObserver';
import { GraduationCap, Calendar, Star, BookOpen } from 'lucide-react';

const education = [
  {
    degree: "Bachelor's Degree in Science",
    field: 'Microbiology & Chemistry',
    institution: 'Benha University',
    period: 'Sep 2019 – Jul 2023',
    gpa: '2.85 / 4.00',
    highlights: [
      'Dual-discipline training in microbiology and analytical chemistry',
      'Graduation project: Bacteriophage in Agriculture — Grade A+',
      'Core modules: Organic Chemistry, Microbiology, Biochemistry, Analytical Chemistry',
      'Strong foundation in laboratory techniques and scientific methodology',
    ],
    color: 'from-blue-600 to-cyan-500',
  },
  {
    degree: 'Analytical Chemistry Diploma',
    field: 'Advanced Analytical Techniques',
    institution: 'Continuing Education — Egypt',
    period: '2024',
    gpa: 'Certified',
    highlights: [
      'Advanced instrumentation: HPLC, spectroscopy, titration methods',
      'Method validation and regulatory compliance practices',
      'Quantitative and qualitative pharmaceutical analysis',
      'ICH guidelines for analytical procedure development',
    ],
    color: 'from-cyan-500 to-teal-500',
  },
];

export default function Education() {
  const { ref, inView } = useInView();

  return (
    <section id="education" className="py-24 bg-white">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 section-enter ${inView ? 'section-visible' : ''}`}
      >
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-blue-600 tracking-widest uppercase">Academic Background</span>
          <h2 className="font-display text-4xl md:text-5xl font-700 text-slate-900 mt-2">Education</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden card-hover"
            >
              <div className={`h-2 bg-gradient-to-r ${edu.color}`} />
              <div className="p-8">
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${edu.color} flex items-center justify-center shadow-md flex-shrink-0`}>
                    <GraduationCap size={22} className="text-white" />
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-slate-500 flex-shrink-0">
                    <Calendar size={14} />
                    <span>{edu.period}</span>
                  </div>
                </div>

                <h3 className="font-display text-xl font-700 text-slate-900">{edu.degree}</h3>
                <p className="text-blue-600 font-semibold mt-1 text-sm">{edu.field}</p>
                <p className="text-slate-500 text-sm mt-0.5">{edu.institution}</p>

                <div className="flex items-center gap-2 mt-4 mb-6">
                  <Star size={14} className="text-amber-500" />
                  <span className="text-sm font-semibold text-slate-700">GPA: {edu.gpa}</span>
                </div>

                <ul className="space-y-2.5">
                  {edu.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <BookOpen size={14} className="text-blue-400 mt-0.5 flex-shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
