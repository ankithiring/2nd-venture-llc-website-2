import React from 'react';
import { Phone, Mail } from 'lucide-react';

export const Footer = ({ company, navigation, services, contact, footer }) => {
  return (
    <footer className="bg-base border-t border-theme text-text-muted relative overflow-hidden">
      {/* Subtle ambient dynamic glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-20 bg-blue-600/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <a href="#home" className="inline-flex items-center gap-3 mb-4 group">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-blue-600 text-white font-heading font-black text-base shadow-sm shadow-blue-500/25">
                2V
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-lg text-text-primary group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {company.name}
                </span>
                <span className="text-[11px] text-text-muted uppercase tracking-wider font-medium">
                  {company.tagline}
                </span>
              </div>
            </a>
            <p className="text-text-muted text-xs sm:text-sm leading-relaxed mb-6 max-w-sm font-body">
              {footer.tagline}
            </p>
          </div>

          {/* Quick Nav */}
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-text-primary mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {navigation.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-text-muted hover:text-text-primary"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Directory */}
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-text-primary mb-4">
              Staffing Services
            </h4>
            <ul className="space-y-2 text-xs text-text-muted">
              {services.items.slice(0, 6).map((item) => (
                <li key={item.id}>
                  <a
                    href="#services"
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors block truncate"
                  >
                    {item.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-text-primary mb-4">
              Corporate Office
            </h4>
            <div className="space-y-3 text-xs text-text-muted">
              <a
                href={`tel:${contact.phone}`}
                className="flex items-center gap-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-text-primary font-semibold"
              >
                <Phone className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>{contact.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors text-text-primary font-semibold"
              >
                <Mail className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>{contact.email}</span>
              </a>
              <div>
                <span className="block text-text-muted/70 font-medium">Location:</span>
                <span className="text-text-primary">{contact.address.line}</span>
              </div>
              <div>
                <span className="block text-text-muted/70 font-medium">Hours:</span>
                <span className="text-text-primary">{contact.businessHours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-theme flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <p>{footer.copyright}</p>
          <div className="flex items-center gap-6">
            {footer.legalLinks.map((link, i) => (
              <a key={i} href={link.href} className="hover:text-text-primary transition-colors">
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
