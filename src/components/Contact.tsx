import { useInView } from '../hooks/useIntersectionObserver';
import { Phone, Mail, MapPin, Linkedin, Send, ExternalLink } from 'lucide-react';

const contactItems = [
  {
    icon: Phone,
    label: 'Phone',
    value: '+20 105 540 2303',
    href: 'tel:+201055402303',
    color: 'from-blue-600 to-cyan-500',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'abdelghanymhamed5@gmail.com',
    href: 'mailto:abdelghanymhamed5@gmail.com',
    color: 'from-cyan-500 to-teal-500',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'Connect on LinkedIn',
    href: 'https://www.linkedin.com/in/abdelghany-mohamed',
    color: 'from-blue-700 to-blue-600',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Menoufia, Egypt',
    href: null,
    color: 'from-slate-600 to-slate-500',
  },
];

export default function Contact() {
  const { ref, inView } = useInView();

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-blue-950 via-slate-900 to-slate-900 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl" />

      <div
        ref={ref}
        className={`relative z-10 max-w-6xl mx-auto px-6 section-enter ${inView ? 'section-visible' : ''}`}
      >
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-cyan-400 tracking-widest uppercase">Let's Talk</span>
          <h2 className="font-display text-4xl md:text-5xl font-700 text-white mt-2">Get In Touch</h2>
          <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400" />
          <p className="mt-4 text-slate-400 max-w-xl mx-auto">
            Open to new opportunities in pharmaceutical QC, stability studies, and analytical laboratory roles.
            Feel free to reach out.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left — contact cards */}
          <div className="space-y-4">
            {contactItems.map(({ icon: Icon, label, value, href, color }) => (
              <div
                key={label}
                className="flex items-center gap-5 p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg flex-shrink-0`}>
                  <Icon size={20} className="text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="text-white font-semibold text-sm hover:text-cyan-300 transition-colors flex items-center gap-1.5 mt-0.5 truncate"
                    >
                      <span className="truncate">{value}</span>
                      {href.startsWith('http') && <ExternalLink size={12} className="flex-shrink-0" />}
                    </a>
                  ) : (
                    <p className="text-white font-semibold text-sm mt-0.5">{value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Availability notice */}
            <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-300 text-sm font-semibold">Currently Employed & Open to Opportunities</span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">
                Available for senior QC roles, stability management positions, and analytical chemistry
                opportunities in the pharmaceutical industry. Response time: within 24 hours.
              </p>
            </div>
          </div>

          {/* Right — message form */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
            <h3 className="font-display text-xl font-700 text-white mb-6">Send a Message</h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const name = (form.elements.namedItem('name') as HTMLInputElement).value;
                const email = (form.elements.namedItem('email') as HTMLInputElement).value;
                const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value;
                window.location.href = `mailto:abdelghanymhamed5@gmail.com?subject=Portfolio Inquiry from ${name}&body=${encodeURIComponent(message)}%0A%0AFrom: ${name}%0AEmail: ${email}`;
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-xs text-slate-400 font-medium mb-1.5 uppercase tracking-wide">Name</label>
                <input
                  name="name"
                  required
                  type="text"
                  placeholder="Your full name"
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500/50 focus:bg-white/15 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 font-medium mb-1.5 uppercase tracking-wide">Email</label>
                <input
                  name="email"
                  required
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500/50 focus:bg-white/15 transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 font-medium mb-1.5 uppercase tracking-wide">Message</label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell me about the opportunity..."
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/15 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500/50 focus:bg-white/15 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg hover:shadow-blue-500/30 hover:scale-[1.02] transition-all"
              >
                <Send size={16} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
