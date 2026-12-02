import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Book an Appointment',
  description: 'Request a home physiotherapy visit in Gorakhpur with Dr. Aman Mishra (BPT). Call to discuss availability and consultation charges.',
  alternates: { canonical: 'https://urmilaphysiocare.com/booking' },
  openGraph: { title: 'Book Home Physiotherapy in Gorakhpur', description: 'Request a home visit or call Urmila PhysioCare to discuss availability.', url: 'https://urmilaphysiocare.com/booking' },
};

export default function BookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
