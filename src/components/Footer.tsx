import { Phone, Mail, MapPin, Linkedin, FlaskConical } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Project', href: '#project' },
  { label: 'Internships', href: '#internships' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <a href="#hero" className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center shadow-md">
                <FlaskConical size={18} className="text-white" />
              </div>
              <span className="font-display text-lg font-700 text-white">Abdelghany Mohamed</span>
            </a>
            <p className="text-slate-500 text-sm leading-relaxed">
              QC Finished Product &amp; Stability Specialist at ATCO Pharma.
              Chemist and microbiologist dedicated to pharmaceutical quality and precision analytics.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wide">Navigation</h4>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-slate-500 hover:text-cyan-400 text-sm transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wide">Contact</h4>
            <ul className="space-y-3">
              {[
                { icon: Phone, text: '+20 105 540 2303', href: 'tel:+201055402303' },
                { icon: Mail, text: 'abdelghanymhamed5@gmail.com', href: 'mailto:abdelghanymhamed5@gmail.com' },
                { icon: Linkedin, text: 'LinkedIn Profile', href: 'https://www.linkedin.com/in/abdelghany-mohamed' },
                { icon: MapPin, text: 'Menoufia, Egypt', href: null },
              ].map(({ icon: Icon, text, href }) => (
                <li key={text} className="flex items-center gap-3">
                  <Icon size={14} className="text-cyan-500 flex-shrink-0" />
                  {href ? (
                    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="text-slate-500 hover:text-cyan-400 text-sm transition-colors truncate">
                      {text}
                    </a>
                  ) : (
                    <span className="text-slate-500 text-sm">{text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-slate-600 text-xs">
            &copy; {new Date().getFullYear()} Abdelghany Mohamed. All rights reserved.
          </p>
          <p className="text-slate-600 text-xs">
            QC Specialist &middot; Pharmaceutical Industry &middot; Egypt
          </p>
        </div>
      </div>
    </footer>
  );
}
