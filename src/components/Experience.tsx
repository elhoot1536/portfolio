import { useInView } from '../hooks/useIntersectionObserver';
import { Building2, Calendar, ChevronRight, Briefcase } from 'lucide-react';

const experiences = [
  {
    company: 'ATCO Pharma',
    subtitle: 'for Pharmaceutical Manufacturing',
    role: 'QC Finished Product & Stability Specialist',
    period: 'Oct 2025 – Present',
    type: 'Full-Time',
    current: true,
    logo: 'A',
    color: 'from-blue-600 to-blue-700',
    achievements: [
      'Execute comprehensive physical and chemical QC testing on bulk and finished pharmaceutical products in accordance with USP, BP, and internal SOPs.',
      'Manage end-to-end stability program: receive and log stability samples, assign samples to ICH-defined accelerated (40°C/75% RH) and long-term (25°C/60% RH) stability chambers.',
      'Maintain detailed stability logbooks and chamber records, ensuring 100% traceability and regulatory audit readiness.',
      'Design and maintain advanced Excel calculation sheets for accelerated and long-term stability data analysis, reducing calculation errors and improving reporting efficiency.',
      'Monitor ongoing stability studies, flag out-of-trend results, and escalate to senior QC management with supporting data.',
      'Operate and maintain 9+ analytical instruments including Agilent HPLC, UV spectrophotometer, Karl Fischer titrator, and dissolution apparatus.',
    ],
  },
  {
    company: 'General Petroleum Company',
    subtitle: '',
    role: 'Crude Oil Analyst',
    period: 'Jan 2025 – May 2025',
    type: 'Internship',
    current: false,
    logo: 'G',
    color: 'from-amber-500 to-orange-500',
    achievements: [
      'Performed routine physicochemical analysis of crude oil samples to assess quality parameters and compositional profiles.',
      'Applied systematic analytical protocols in a high-stakes industrial environment, ensuring accurate and reproducible test results.',
      'Developed cross-functional communication skills by collaborating with engineers and process chemists on analytical findings.',
      'Gained exposure to quality assurance workflows and documentation standards in a regulated industrial laboratory.',
    ],
  },
  {
    company: 'CEL — Consulting Engineering Bureau & Laboratories',
    subtitle: '',
    role: 'Soil & Concrete Laboratory Technician',
    period: 'Internship Period',
    type: 'Internship',
    current: false,
    logo: 'C',
    color: 'from-slate-600 to-slate-700',
    achievements: [
      'Conducted standardized soil classification and concrete compressive strength testing in a civil engineering laboratory.',
      'Followed ASTM and ISO testing protocols, reinforcing discipline in documentation and method adherence.',
      'Managed concurrent testing workflows, demonstrating ability to prioritize tasks and meet project deadlines.',
    ],
  },
  {
    company: 'Al Amal Laboratory',
    subtitle: '',
    role: 'Laboratory Technician',
    period: 'Jan 2021 – Mar 2021',
    type: 'Part-Time',
    current: false,
    logo: 'AL',
    color: 'from-teal-500 to-cyan-500',
    achievements: [
      'Executed a full spectrum of diagnostic laboratory tests, developing technical proficiency across multiple analytical domains.',
      'Demonstrated strong time management by handling simultaneous test runs without compromising accuracy or turnaround time.',
      'Successfully balanced laboratory responsibilities alongside full-time university coursework.',
    ],
  },
];

export default function Experience() {
  const { ref, inView } = useInView();

  return (
    <section id="experience" className="py-24 bg-slate-50">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 section-enter ${inView ? 'section-visible' : ''}`}
      >
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-blue-600 tracking-widest uppercase">Career Journey</span>
          <h2 className="font-display text-4xl md:text-5xl font-700 text-slate-900 mt-2">Professional Experience</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" />
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-blue-600 via-blue-300 to-slate-200 hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <div key={i} className="relative flex gap-6 md:gap-10">
                {/* Timeline dot */}
                <div className="hidden md:flex flex-col items-center flex-shrink-0">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${exp.color} flex items-center justify-center text-white font-display font-700 text-lg shadow-lg z-10`}>
                    {exp.logo}
                  </div>
                </div>

                {/* Card */}
                <div className={`flex-1 bg-white rounded-2xl border shadow-sm overflow-hidden card-hover ${exp.current ? 'border-blue-200 shadow-blue-100' : 'border-slate-100'}`}>
                  {exp.current && <div className="h-1 bg-gradient-to-r from-blue-600 to-cyan-500" />}
                  <div className="p-6 md:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-6">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <Building2 size={15} className="text-blue-400" />
                          <span className="font-semibold text-slate-900">{exp.company}</span>
                          {exp.subtitle && <span className="text-slate-500 text-sm">{exp.subtitle}</span>}
                        </div>
                        <h3 className="font-display text-lg font-700 text-slate-800 mt-1">{exp.role}</h3>
                      </div>
                      <div className="flex flex-col items-start sm:items-end gap-2 flex-shrink-0">
                        <div className="flex items-center gap-1.5 text-sm text-slate-500">
                          <Calendar size={13} />
                          <span>{exp.period}</span>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          exp.current
                            ? 'bg-emerald-100 text-emerald-700'
                            : exp.type === 'Internship'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}>
                          {exp.current ? 'Current' : exp.type}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-3">
                      {exp.achievements.map((a, j) => (
                        <li key={j} className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed">
                          <ChevronRight size={15} className="text-blue-500 mt-0.5 flex-shrink-0" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
