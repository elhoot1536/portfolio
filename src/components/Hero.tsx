import { ChevronDown, MapPin, Mail, Phone, FlaskConical, Microscope, Activity } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(148,163,184,0.4) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-cyan-500/15 rounded-full blur-3xl animate-pulse-slow delay-500" />

      {/* Floating icons */}
      <div className="absolute top-24 right-16 animate-float opacity-20 hidden lg:block">
        <FlaskConical size={48} className="text-cyan-400" />
      </div>
      <div className="absolute bottom-32 left-16 animate-float delay-300 opacity-20 hidden lg:block">
        <Microscope size={40} className="text-blue-400" />
      </div>
      <div className="absolute top-1/2 right-8 animate-float delay-500 opacity-15 hidden lg:block">
        <Activity size={36} className="text-cyan-300" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-sm font-medium mb-8 animate-fade-in-up">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          Available for Opportunities
        </div>

        <h1 className="font-display text-5xl md:text-7xl font-700 text-white leading-tight mb-4 animate-fade-in-up delay-100">
          Abdelghany
          <span className="block text-gradient">Mohamed</span>
        </h1>

        <p className="text-xl md:text-2xl text-blue-200 font-medium mb-3 animate-fade-in-up delay-200">
          QC Specialist &amp; Stability Analyst
        </p>
        <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up delay-300">
          Pharmaceutical-trained chemist and microbiologist with hands-on expertise in finished product quality control,
          stability studies, and advanced analytical instrumentation at ATCO Pharma.
        </p>

        {/* Contact pills */}
        <div className="flex flex-wrap justify-center gap-3 mb-10 animate-fade-in-up delay-400">
          {[
            { icon: MapPin, text: 'Menoufia, Egypt' },
            { icon: Phone, text: '01055402303' },
            { icon: Mail, text: 'abdelghanymhamed5@gmail.com' },
          ].map(({ icon: Icon, text }) => (
            <span
              key={text}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-slate-300 text-sm hover:bg-white/15 transition-colors"
            >
              <Icon size={14} className="text-cyan-400" />
              {text}
            </span>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-500">
          <a
            href="#experience"
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold shadow-xl hover:shadow-blue-500/40 hover:scale-105 transition-all"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-3.5 rounded-full border border-white/25 text-white font-semibold hover:bg-white/10 transition-all"
          >
            Get In Touch
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-400 hover:text-cyan-400 transition-colors animate-float"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown size={20} />
      </a>
    </section>
  );
}
