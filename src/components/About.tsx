import { useInView } from '../hooks/useIntersectionObserver';
import { CheckCircle, Award, Beaker, Target } from 'lucide-react';

const highlights = [
  { icon: Beaker, text: 'GMP-compliant QC testing in pharmaceutical manufacturing' },
  { icon: CheckCircle, text: 'Proficient in 9+ analytical instruments and techniques' },
  { icon: Award, text: 'Analytical Chemistry Diploma (2024)' },
  { icon: Target, text: 'Dedicated to precision, compliance, and data integrity' },
];

const stats = [
  { value: '1+', label: 'Year at ATCO Pharma', sub: 'QC & Stability' },
  { value: '9+', label: 'Lab Instruments', sub: 'HPLC · UV · KF · More' },
  { value: '3+', label: 'Training Programs', sub: 'Industry Certified' },
  { value: 'A+', label: 'Graduation Project', sub: 'Bacteriophage Study' },
];

export default function About() {
  const { ref, inView } = useInView();

  return (
    <section id="about" className="py-24 bg-slate-50">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto px-6 section-enter ${inView ? 'section-visible' : ''}`}
      >
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-blue-600 tracking-widest uppercase">Who I Am</span>
          <h2 className="font-display text-4xl md:text-5xl font-700 text-slate-900 mt-2">About Me</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — image + floating badge */}
          <div className="relative flex justify-center">
            <div className="relative w-72 h-72 md:w-80 md:h-80">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-600 to-cyan-500 rotate-6 opacity-20" />
              <div className="relative w-full h-full rounded-3xl overflow-hidden bg-gradient-to-br from-blue-900 to-slate-800 flex items-center justify-center shadow-2xl">
                <img
                  src="https://images.pexels.com/photos/3825586/pexels-photo-3825586.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Pharmaceutical laboratory"
                  className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/70 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <p className="font-display text-xl font-700">Abdelghany Mohamed</p>
                  <p className="text-blue-200 text-sm mt-1">QC Specialist · ATCO Pharma</p>
                </div>
              </div>
            </div>
            {/* Floating pill */}
            <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl px-5 py-3 border border-slate-100">
              <p className="text-xs text-slate-500 font-medium">Current Status</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-semibold text-slate-800 text-sm">Actively Employed</span>
              </div>
            </div>
          </div>

          {/* Right — text */}
          <div>
            <h3 className="font-display text-2xl font-700 text-slate-900 mb-4">
              Precision-Driven QC Specialist in Pharma
            </h3>
            <p className="text-slate-600 leading-relaxed mb-4">
              I am a science graduate specializing in Microbiology and Chemistry from Benha University,
              currently working as a <strong>QC Finished Product &amp; Stability Specialist</strong> at
              ATCO Pharma. My work directly supports pharmaceutical product compliance by executing
              rigorous physical and chemical testing protocols on bulk and finished dosage forms.
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">
              With expertise in stability study management — including accelerated and long-term study
              protocols — I ensure that every product meets ICH guidelines before reaching patients.
              I complement my laboratory skills with strong data management capabilities, building
              precise Excel calculation sheets that drive decision-making in stability operations.
            </p>

            <ul className="space-y-3 mb-8">
              {highlights.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3">
                  <Icon size={18} className="text-blue-600 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-700 text-sm">{text}</span>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold text-sm shadow-lg hover:shadow-blue-300 hover:scale-105 transition-all"
            >
              Let's Connect
            </a>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
          {stats.map(({ value, label, sub }) => (
            <div
              key={label}
              className="bg-white rounded-2xl p-6 text-center shadow-sm border border-slate-100 card-hover"
            >
              <p className="text-4xl font-display font-700 text-gradient">{value}</p>
              <p className="font-semibold text-slate-800 mt-2 text-sm">{label}</p>
              <p className="text-xs text-slate-500 mt-1">{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
