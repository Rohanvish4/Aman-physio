import Link from 'next/link';
import Image from 'next/image';
import brandLogo from "../../logo.jpeg";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="container-custom pt-12 sm:pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="relative w-9 h-9 shrink-0">
                <Image
                  src={brandLogo}
                  alt="Urmila PhysioCare"
                  fill
                  sizes="36px"
                  className="object-contain rounded-lg bg-white"
                />
              </div>
              <div className="leading-tight">
                <span className="font-bold text-white text-sm block">Urmila PhysioCare</span>
                <span className="text-[11px] text-slate-400">Gorakhpur, UP</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400 mb-4">
              Expert home physiotherapy in Gorakhpur. Specializing in pain management, post-surgical recovery, and neurological rehabilitation.
            </p>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-xs text-slate-400">Available Mon–Sat, 9 AM–8 PM</span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Services</h4>
            <ul className="space-y-2.5">
              {[
                ['Back & Spine Pain', '/services/back-spine-pain'],
                ['Neck & Shoulder Pain', '/services/neck-shoulder-pain'],
                ['Stroke Rehabilitation', '/services/stroke-rehabilitation'],
                ['Manual Therapy', '/services/manual-therapy'],
                ['Cupping Therapy', '/services/cupping-therapy'],
                ['Pediatrics Physiotherapy', '/services/pediatric-physiotherapy'],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link href={href} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', href: '/' },
                { label: 'Physiotherapy in Gorakhpur', href: '/gorakhpur' },
                { label: 'About Dr. Aman', href: '/about' },
                { label: 'All Services', href: '/services' },
                { label: 'Book Appointment', href: '/booking' },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-slate-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Contact Us</h4>
            <ul className="space-y-3.5">
              <li>
                <a href="tel:+918948451008" className="group flex items-start gap-3 text-sm text-slate-400 hover:text-white transition-colors">
                  <div className="w-7 h-7 bg-slate-800 group-hover:bg-primary/20 rounded-lg flex items-center justify-center shrink-0 transition-colors mt-0.5">
                    <svg className="w-3.5 h-3.5 text-slate-400 group-hover:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-medium text-xs">Call / WhatsApp</p>
                    <p>+91 89484 51008</p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/918948451008?text=Hello%20Urmila%20PhysioCare,%20I%20would%20like%20to%20book%20an%20appointment."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 text-sm text-slate-400 hover:text-white transition-colors"
                >
                  <div className="w-7 h-7 bg-slate-800 group-hover:bg-emerald-900/50 rounded-lg flex items-center justify-center shrink-0 transition-colors mt-0.5">
                    <svg className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-400 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-medium text-xs">WhatsApp</p>
                    <p>Quick booking available</p>
                  </div>
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <div className="w-7 h-7 bg-slate-800 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white font-medium text-xs">Service Area</p>
                  <p>Gorakhpur & surrounding areas, UP</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="container-custom py-5 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Urmila PhysioCare, Gorakhpur. All rights reserved.
          </p>
          <p className="text-xs text-slate-500">
            Home physiotherapy services in Gorakhpur, UP
          </p>
        </div>
      </div>
    </footer>
  );
}
