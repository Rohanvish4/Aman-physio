import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import HomeBookingForm from './components/HomeBookingForm';

export const metadata: Metadata = {
  title: { absolute: 'Home Physiotherapy in Gorakhpur | Urmila PhysioCare' },
  description: 'Professional physiotherapy at home in Gorakhpur for back pain, neck pain, stroke rehabilitation, joint pain and post-surgical recovery by Dr. Aman Mishra (BPT).',
  alternates: { canonical: 'https://urmilaphysiocare.com/' },
  openGraph: {
    title: 'Physiotherapy in Gorakhpur | Home Physiotherapy by Dr. Aman Mishra',
    description: 'Professional physiotherapy at your doorstep across Gorakhpur. Call or WhatsApp to book a home visit.',
    url: 'https://urmilaphysiocare.com/',
    type: 'website',
  },
};

const PHONE = '+918948451008';

const stats = [
  { value: '3+', label: 'Years of experience' },
  { value: '500+', label: 'Patients treated' },
  { value: '100%', label: 'Home-based care' },
  { value: 'Mon–Sat', label: '9 AM – 8 PM' },
];

const features = [
  {
    title: 'Certified Physiotherapist',
    desc: 'Dr. Aman Mishra (BPT) brings years of clinical expertise in orthopedic, neurological, and pediatric rehabilitation.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.75 19 5.4v5.85c0 4.25-2.84 7.94-7 9.45-4.16-1.51-7-5.2-7-9.45V5.4l7-2.65Z" />
        <circle cx="12" cy="10" r="2.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.9 15.2c.55-1.22 1.6-1.85 3.1-1.85s2.55.63 3.1 1.85M9.25 17.7l.75-1.75M14.75 17.7l-.75-1.75" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5v5M9.5 10h5" />
      </svg>
    ),
  },
  {
    title: 'Treatment at Your Home',
    desc: 'No travel, no waiting rooms. We bring professional-grade equipment and expert care directly to your doorstep in Gorakhpur.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 10.25 12 3l8.25 7.25" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.5 9v11h13V9M9.25 20v-6h5.5v6" />
        <circle cx="17.25" cy="6.25" r="3.25" fill="currentColor" stroke="none" opacity=".12" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 4.25v4M15.25 6.25h4" />
      </svg>
    ),
  },
  {
    title: 'Personalized Rehabilitation',
    desc: 'Evidence-based, personalized treatment plans tailored to your condition to support your rehabilitation goals.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.7" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h3.1l2.15-5.2 4.1 10.4 2.45-6.2H21" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5h15M4.5 4.5v15" />
        <circle cx="20.8" cy="11" r="1.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

const services = [
  {
    title: 'Neurological Rehabilitation',
    href: '/services/stroke-rehabilitation',
    desc: 'Structured recovery for stroke, spinal cord injuries, and Parkinson\'s disease patients.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
      </svg>
    ),
  },
  {
    title: 'Post-Surgical Recovery',
    href: '/services/home-visit-physiotherapy',
    desc: 'Guided rehab after joint replacement, ligament repair, and other surgeries.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
      </svg>
    ),
  },
  {
    title: 'Cupping & Dry Needle Therapy',
    href: '/services/cupping-therapy',
    desc: 'Advanced pain relief using cupping and dry needle techniques.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
      </svg>
    ),
  },
  {
    title: 'Pediatrics Physiotherapy',
    href: '/services/pediatric-physiotherapy',
    desc: 'Specialized care to boost child mobility, strength, and overall well-being.',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-1.925 3.547 5.975 5.975 0 0 1-2.133-1.001A3.75 3.75 0 0 0 12 18Z" />
      </svg>
    ),
  },
];

const faqs = [
  {
    q: 'What is home physiotherapy in Gorakhpur?',
    a: 'Home physiotherapy means a certified physiotherapist visits your house to provide professional treatment — no hospital trip needed. Dr. Aman Mishra brings clinical-grade equipment directly to you anywhere in Gorakhpur.',
  },
  {
    q: 'Which areas of Gorakhpur does Urmila PhysioCare serve?',
    a: 'We cover all of Gorakhpur including Rapti Nagar, Taramandal, Shahpur, Golghar, Mohaddipur, Civil Lines, Basharatpur, Betiahata, Medical College Road, and surrounding localities.',
  },
  {
    q: 'How many sessions are needed for back pain?',
    a: 'The number of sessions depends on your assessment, symptoms and recovery goals. Your physiotherapist can discuss a suitable plan after the initial assessment.',
  },
  {
    q: 'Does home physiotherapy help stroke patients?',
    a: 'Yes — our neuro-rehabilitation programme covers motor recovery, balance training, and functional independence, all at the patient\'s home. The approach and expected progress depend on the individual assessment.',
  },
  {
    q: 'How much does a home visit cost?',
    a: 'Please call to discuss consultation charges and availability before confirming an appointment.',
  },
  {
    q: 'What conditions does Urmila PhysioCare treat?',
    a: 'Back & spine pain, neck & shoulder pain, stroke rehabilitation, knee & joint pain, post-surgical recovery, cervical spondylosis, sports injuries, pediatric physiotherapy, and more.',
  },
];

const areas = [
  'Rapti Nagar', 'Taramandal', 'Shahpur', 'Golghar',
  'Mohaddipur', 'Civil Lines', 'Basharatpur', 'Betiahata',
  'Medical College Road', 'Gorakhnath', 'Padrauna Road', 'Jungle Dhusar',
];

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section */}
      <section className="care-hero pt-5 pb-7 sm:pt-10 sm:pb-12 lg:py-20 overflow-hidden">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row items-center gap-5 sm:gap-8 lg:gap-16">
            {/* Text Content */}
            <div className="flex-1 text-left max-w-xl mx-auto lg:mx-0 w-full">
              <div className="inline-flex items-center gap-1.5 text-teal-800 text-xs font-semibold mb-3 tracking-wide">
                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                Home visits in Gorakhpur
              </div>
              <h1 className="care-hero-title font-bold mb-3 text-text tracking-tight">
                Physiotherapy at home{' '}
                <span className="text-primary">in Gorakhpur</span>
              </h1>
              <p className="text-[15px] sm:text-lg text-text-light mb-3 sm:mb-5 leading-relaxed">
                Personalised home physiotherapy and rehabilitation with Dr. Aman Mishra (BPT).
              </p>

              <p lang="hi" className="mb-4 text-sm sm:text-base font-medium text-text">गोरखपुर में फिजियोथेरेपी, आपके घर पर।</p>
              <a href="#appointment" className="btn-primary w-full sm:w-auto min-h-12 text-base !px-5">
                Book a free phone consultation
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6"/></svg>
              </a>

              <p className="mt-3 text-sm text-text-light">Free initial phone consultation. Home visit charges are discussed before booking.</p>
              <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-xs sm:text-sm text-text-light">
                {['BPT qualified', '500+ patients treated'].map((t) => (
                  <span key={t} className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-primary shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Hero Image */}
            <div className="flex-1 w-full max-w-sm sm:max-w-md mx-auto lg:mx-0">
              <div className="relative aspect-[16/10] sm:aspect-[4/5] rounded-2xl sm:rounded-[1.75rem] overflow-hidden bg-slate-100 shadow-lg ring-1 ring-slate-200">
                <Image
                  src="/images/hero_physio_home_session_1775396700263.png"
                  alt="Physiotherapist providing home treatment in Gorakhpur"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 90vw, 45vw"
                  priority
                />
                {/* Floating badge */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5">
                  <div className="bg-white/95 backdrop-blur-sm rounded-xl px-3 py-2 shadow-sm flex items-center gap-2">
                    <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                      <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-text">Serving Gorakhpur</p>
                      <p className="text-xs text-text-light">Call to confirm your locality</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-primary">
        <div className="container-custom py-6 sm:py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-2xl md:text-3xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-white/90 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="care-section bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="badge badge-primary mb-3">Why Us</p>
            <h2 className="section-title mb-4">Why patients choose Urmila PhysioCare</h2>
            <p className="section-subtitle">Assessment-led care and rehabilitation in the comfort of your home.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <div key={i} className="card group hover:border-primary/20">
                <div className="icon-box mb-5 group-hover:bg-primary/15 transition-colors">
                  {f.icon}
                </div>
                <h3 className="text-base font-semibold text-text mb-2">{f.title}</h3>
                <p className="text-sm text-text-light leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="care-section bg-white">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
            <div>
              <p className="badge badge-primary mb-3">Our Services</p>
              <h2 className="section-title mb-2">Find care for your needs</h2>
              <p className="section-subtitle max-w-lg">All treatments available as home visits across Gorakhpur.</p>
            </div>
            <Link
              href="/services"
              className="text-primary text-sm font-semibold hover:text-primary-dark transition-colors flex items-center gap-1 shrink-0"
            >
              View all 9 services
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Featured */}
            <div className="relative rounded-2xl overflow-hidden min-h-[320px] lg:row-span-2">
              <Image
                src="/images/cupping_therapy.jpeg"
                alt="Manual therapy session at home in Gorakhpur"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/85 via-slate-900/25 to-transparent" />
              <div className="absolute bottom-0 left-0 p-7 w-full">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-white/60 uppercase tracking-wider mb-2">
                  <div className="w-1.5 h-1.5 bg-primary-light rounded-full"></div>
                  Featured Service
                </span>
                <h3 className="text-white text-xl font-bold mb-2">Orthopedic & Manual Therapy</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Targeted treatment for joint stiffness, back pain, and musculoskeletal conditions through hands-on techniques.
                </p>
              </div>
            </div>

            {/* Service list */}
            {services.map((s, i) => (
              <Link key={i} href={s.href} className="flex items-start gap-4 p-5 bg-white rounded-xl border border-slate-200 hover:border-primary/40 transition-colors">
                <div className="icon-box shrink-0">{s.icon}</div>
                <div>
                  <h4 className="text-sm font-semibold text-text mb-1">{s.title}</h4>
                  <p className="text-sm text-text-light leading-relaxed">{s.desc}</p>
                  <span className="inline-block mt-2 text-sm font-semibold text-primary">Learn more <span aria-hidden="true">→</span></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Homepage Booking */}
      <section className="care-section bg-slate-50 border-y border-slate-100">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <div className="lg:pt-4">
              <p className="badge badge-primary mb-3">Free Phone Consultation</p>
              <h2 className="section-title mb-4">Speak to your physiotherapist</h2>
              <p className="section-subtitle mb-8">
                Request a free initial phone consultation during working hours. We will discuss your needs, availability and home visit charges before confirming a visit.
              </p>
              <div className="space-y-4">
                {[
                  ['1', 'Tell us about your condition', 'Choose the service that best matches your needs.'],
                  ['2', 'Receive a free initial call', "We'll contact you to discuss your needs and next steps."],
                  ['3', 'Receive care at home', 'A certified physiotherapist visits you in Gorakhpur.'],
                ].map(([number, title, description]) => (
                  <div key={number} className="flex items-start gap-4">
                    <span className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm shrink-0">
                      {number}
                    </span>
                    <div>
                      <h3 className="font-semibold text-text">{title}</h3>
                      <p className="text-sm text-text-light mt-0.5">{description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div id="appointment" className="scroll-mt-20">
              <HomeBookingForm />
            </div>
          </div>
        </div>
      </section>

      {/* Clinician profile */}
      <section className="care-section bg-slate-50 border-y border-slate-100">
        <div className="container-custom grid gap-8 lg:grid-cols-[0.8fr_1.2fr] items-center max-w-5xl">
          <div className="relative aspect-[5/4] sm:aspect-[4/3] rounded-[1.75rem] overflow-hidden bg-white ring-1 ring-slate-200">
            <Image src="/images/Aman_mishra_photo.jpeg" alt="Dr. Aman Mishra" fill sizes="(max-width: 1024px) 90vw, 35vw" className="object-contain" />
          </div>
          <div>
            <p className="badge-primary mb-3">Meet your physiotherapist</p>
            <h2 className="section-title mb-3">Dr. Aman Mishra (BPT)</h2>
            <p className="section-subtitle mb-5">Home physiotherapy in Gorakhpur, with a personalised approach to assessment, mobility and rehabilitation.</p>
            <Link href="/about" className="btn-secondary">About your physiotherapist</Link>
          </div>
        </div>
      </section>

      {/* Areas We Serve */}
      <section className="py-16 bg-slate-50 border-y border-slate-100">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="badge badge-primary mb-3">Service Areas</p>
            <h2 className="section-title mb-3">Home physiotherapy across all of Gorakhpur</h2>
            <p className="section-subtitle">Home visits are available in Gorakhpur. Please call to confirm your locality and appointment availability.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2.5 max-w-2xl mx-auto">
            {areas.map((area) => (
              <span key={area} className="px-4 py-2 bg-white border border-slate-200 rounded-full text-sm text-text-light font-medium hover:border-primary/30 hover:text-primary transition-colors">
                {area}
              </span>
            ))}
          </div>
          <p className="text-center text-sm text-text-light mt-5">
            Check <Link href="/gorakhpur" className="text-primary font-semibold underline underline-offset-2">home visit service areas</Link> or <a href="tel:+918948451008" className="text-primary font-medium hover:underline">call us</a> to confirm availability.
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="care-section bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="badge badge-primary mb-3">FAQs</p>
            <h2 className="section-title mb-4">Frequently asked questions</h2>
            <p className="section-subtitle">Everything you need to know about home physiotherapy in Gorakhpur.</p>
          </div>
          <div className="max-w-3xl mx-auto divide-y divide-slate-100">
            {faqs.map((faq, i) => (
              <details key={i} className="group py-5 cursor-pointer">
                <summary className="flex items-center justify-between gap-4 min-h-11 text-base font-semibold text-text list-none">
                  {faq.q}
                  <svg className="w-4 h-4 text-primary shrink-0 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="mt-3 text-sm text-text-light leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-24 bg-primary">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
              Ready to start your recovery?
            </h2>
            <p className="text-base text-white/75 mb-8 leading-relaxed">
              Call or request a callback to discuss a home consultation in Gorakhpur.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <Link
                href="/booking"
                className="px-7 py-3.5 bg-white text-primary font-semibold rounded-lg hover:bg-slate-50 transition-colors inline-flex items-center justify-center shadow-sm text-sm"
              >
                Book Appointment
              </Link>
              <a
                href={`tel:${PHONE}`}
                className="btn-ghost"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +91 89484 51008
              </a>
            </div>
          </div>
        </div>
      </section>


      <Footer />
    </main>
  );
}
