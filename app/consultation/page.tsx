import type { Metadata } from "next";
import Image from "next/image";
import brandLogo from "../../logo.jpeg";
import Link from "next/link";
import HomeBookingForm from "../components/HomeBookingForm";

export const metadata: Metadata = {
  title: "Free Phone Consultation | Home Physiotherapy in Gorakhpur",
  description: "Request a free initial phone consultation with Urmila PhysioCare for home physiotherapy in Gorakhpur. Home visit availability and charges are discussed privately by phone.",
  alternates: { canonical: "https://urmilaphysiocare.com/consultation" },
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
  openGraph: {
    title: "Free Phone Consultation | Urmila PhysioCare",
    description: "Home physiotherapy in Gorakhpur. Request an initial phone consultation.",
    url: "https://urmilaphysiocare.com/consultation",
    type: "website",
    images: [{ url: brandLogo.src, width: brandLogo.width, height: brandLogo.height, alt: "Urmila PhysioCare" }],
  },
};

const care = ["Back and neck pain", "Joint stiffness and mobility", "Stroke rehabilitation", "Post-surgical rehabilitation"];

export default function ConsultationPage() {
  return (
    <main className="min-h-screen bg-white">
      <header className="border-b border-slate-200 bg-white">
        <div className="container-custom flex items-center justify-between gap-3 py-3">
          <Link href="/" className="flex min-w-0 items-center gap-2" aria-label="Urmila PhysioCare homepage">
            <Image src={brandLogo} alt="" width={40} height={40} className="shrink-0 rounded-lg object-contain" />
            <div className="min-w-0">
              <p className="text-sm font-bold text-text">Urmila PhysioCare</p>
              <p className="text-xs text-text-light">Gorakhpur</p>
            </div>
          </Link>
          <span className="hidden sm:block text-sm text-text-light">Home physiotherapy</span>
        </div>
      </header>
      <section className="care-hero border-b border-slate-200 py-6 sm:py-12">
        <div className="container-custom grid items-start gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          <div>
            <p className="text-xs font-semibold tracking-wide text-teal-800 mb-3">Home visits in Gorakhpur</p>
            <h1 className="care-hero-title font-bold text-text tracking-tight mb-3">Physiotherapy at home <span className="text-primary">in Gorakhpur</span></h1>
            <p className="text-base text-text-light mb-3">Request a free initial phone consultation to discuss home-based physiotherapy and rehabilitation with Dr. Aman Mishra (BPT).</p>
            <p lang="hi" className="text-sm font-medium text-text mb-4">गोरखपुर में घर पर फिजियोथेरेपी। शुरुआती फोन परामर्श निःशुल्क है।</p>
            <a href="#appointment" className="btn-primary w-full sm:w-auto text-base">Book a free phone consultation <span aria-hidden="true">→</span></a>
            <p className="mt-3 text-xs text-text-light">Home visit charges and availability are confirmed separately by phone.</p>
            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3">
              <Image src="/images/Aman_mishra_photo.jpeg" alt="Dr. Aman Mishra" width={72} height={72} className="h-[72px] w-[72px] rounded-xl object-cover shrink-0" />
              <div>
                <p className="font-semibold text-text">Dr. Aman Mishra (BPT)</p>
                <p className="text-sm text-text-light">Home physiotherapy • Gorakhpur</p>
                <p className="text-xs text-text-light mt-1">Mon–Sat, 9 AM–8 PM</p>
              </div>
            </div>
          </div>
          <div id="appointment" className="scroll-mt-4">
            <HomeBookingForm compact />
          </div>
        </div>
      </section>
      <section className="care-section">
        <div className="container-custom max-w-4xl">
          <h2 className="section-title mb-3">Care at home, based on your assessment</h2>
          <p className="text-text-light mb-5">Discuss your needs and whether a home visit is suitable. Treatment is planned after assessment.</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {care.map((item) => (
              <li key={item} className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-4 font-medium text-text"><span aria-hidden="true" className="text-primary">✓</span>{item}</li>
            ))}
          </ul>
          <div className="mt-8 rounded-2xl bg-slate-50 p-5 sm:p-6">
            <h2 className="text-xl font-bold text-text mb-4">What happens next?</h2>
            <ol className="space-y-3 text-sm text-text-light">
              <li><strong className="text-text">1. Request a call.</strong> Share your name, mobile number and general reason for enquiry.</li>
              <li><strong className="text-text">2. Discuss your needs.</strong> We contact you during working hours to discuss suitability, locality and charges.</li>
              <li><strong className="text-text">3. Arrange a visit.</strong> Agree on a convenient time if home physiotherapy is appropriate.</li>
            </ol>
          </div>
          <a href="#appointment" className="btn-primary w-full sm:w-auto mt-6">Request my free call</a>
          <p className="text-xs text-text-light mt-3">For urgent or emergency symptoms, seek appropriate medical care rather than waiting for a callback.</p>
        </div>
      </section>
      <footer className="border-t border-slate-200 bg-slate-50 py-6">
        <div className="container-custom text-sm text-text-light">
          <p className="font-semibold text-text">Urmila PhysioCare</p>
          <p className="mt-1">Home visits in Gorakhpur, Uttar Pradesh. Call to confirm your locality.</p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
            <Link href="/about" className="text-primary underline underline-offset-2">About the physiotherapist</Link>
            <Link href="/services" className="text-primary underline underline-offset-2">Services</Link>
            <a href="tel:+918948451008" className="text-primary underline underline-offset-2">+91 89484 51008</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
