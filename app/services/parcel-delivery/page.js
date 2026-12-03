import ServicePage from '@/components/ServicePage/ServicePage';
import ParcelQuoteForm from '@/components/ParcelQuoteForm/ParcelQuoteForm';
import { getCustomMetadata } from '@/lib/supabase';

export const revalidate = 30;

export async function generateMetadata() {
  const path = '/services/parcel-delivery';
  const custom = await getCustomMetadata(path);

  const title = custom?.meta_title || 'Parcel & Part-Load Delivery Service | National Packers & Movers | Since 1987';
  const description = custom?.meta_description || 'Send parcels up to 100 kg, 1–5 cartons, a steel almirah, bed, fridge, or student luggage anywhere across India—serving Jharkhand, West Bengal, Bihar, Uttar Pradesh, Madhya Pradesh, Odisha & pan-India. Doorstep pickup, multi-layer packing, LR tracking & GST billing. Call 9835168368.';
  const keywords = custom?.meta_keywords || 'parcel delivery service india, small item shifting all india, part load packers and movers, parcel delivery jharkhand west bengal bihar uttar pradesh madhya pradesh odisha, send 1 almirah by transport, student luggage shifting india, parcel transport up to 100 kg';
  const isNoindex = custom?.is_noindex ?? false;

  return {
    title,
    description,
    keywords,
    robots: {
      index: !isNoindex,
      follow: !isNoindex,
    },
    alternates: {
      canonical: `https://www.thenationalpackersmovers.com${path}`,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      url: `https://www.thenationalpackersmovers.com${path}`,
    },
  };
}

const service = {
  slug: 'parcel-delivery',
  name: 'Parcel Delivery Service',
  tag: 'Parcel Delivery Service • Up to 100 kg+',
  icon: '📫',
  primaryCtaLabel: '📦 Get Parcel Quote',
  primaryCtaHref: '#parcel-quote-form',
  heroTitle: 'Door-to-Door <span>Parcel &amp; Small-Item</span><br/>Delivery Across India',
  heroSubtitle: 'Moving just 2 cartons, 1 steel almirah, a single bed, a fridge, or student hostel luggage (even small loads up to 100 kg)? You do not need to pay for a full container truck—or even a 3-wheeler tempo. National Packers & Movers brings express-style doorstep parcel booking, multi-layer protective packing, official LR tracking, and guaranteed safe delivery across India at a fraction of full-truck rates.',
  stats: [
    { number: 50000, suffix: '+', label: 'Parcels & Part-Loads Delivered' },
    { number: 38, suffix: '+', label: 'Years of Logistics Trust' },
    { number: 100, suffix: '%', label: 'Closed-Container Protection' },
    { number: 1200, suffix: '+', label: 'Cities & Towns Connected' },
  ],
  includedTag: 'Small Loads & Single Items',
  includedTitle: <>Send Anything From <span>1 Box to 1 Room</span></>,
  includedSubtitle: 'Most couriers reject heavy furniture and odd-sized appliances, while full packers-and-movers quotes feel too expensive for a few items. Our Parcel & Part-Load service bridges the gap—handling odd-sized, fragile, and single-unit household items door-to-door.',
  included: [
    { title: '1 to 10 Packed Cartons & Boxes', desc: 'Books, clothes, utensils, files, and personal luggage wrapped, strapped, and barcoded for safe hub transit.' },
    { title: 'Single Furniture Pieces', desc: '1 steel almirah, single/double bed, study table, dining chairs, or a 3-seater sofa—dismantled and bubble-wrapped if needed.' },
    { title: 'Single Home Appliances', desc: 'Refrigerator, washing machine, microwave, LED TV, or water purifier packed in foam and corrugated guard sheets.' },
    { title: 'Student & Bachelor Hostel Kits', desc: 'Affordable door-to-door shifting for college students moving between hostels, PGs, and hometowns (Campus-to-Home style).' },
    { title: 'Two-Wheeler + Box Combos', desc: 'Send your bike or scooty along with your 2–4 luggage cartons under one single Consignment Note (LR).' },
    { title: 'Doorstep Pickup & Doorstep Delivery', desc: 'Zero need to carry heavy cartons or almirahs to a transport godown—our crew picks up from your flat or room and drops inside your destination home.' },
    { title: 'Official LR / Consignment Note + Live Tracking', desc: 'Every single parcel gets a stamped Lorry Receipt (LR) number you can track live on /track-shipment.' },
    { title: 'GST Billing & Transit Insurance', desc: '100% valid GST Tax Invoice plus transit insurance cover for total protection during highway movement.' },
  ],
  rateGuide: {
    tag: 'Transparent Parcel Tariffs',
    title: <>Estimated <span>Parcel Delivery</span> Charges</>,
    subtitle: 'Pay strictly for the space & weight your items occupy—not an entire truck.',
    rows: [
      { category: '1–2 Standard Cartons (up to 30 kg each)', rate: '₹1,500 – ₹3,000', notes: 'Ideal for books, clothes, hostel luggage' },
      { category: 'Student / Bachelor Kit (3–5 Cartons)', rate: '₹2,500 – ₹5,800', notes: 'Includes tape, strapping & LR tracking' },
      { category: 'Single Appliance (Fridge / Washing Machine / LED TV)', rate: '₹2,800 – ₹6,500', notes: 'Foam + corner guard + closed container' },
      { category: 'Single Heavy Furniture (1 Almirah / 1 Bed / Study Table)', rate: '₹3,500 – ₹7,000', notes: 'Protective wrap + careful lashing inside truck' },
      { category: 'Bike / Scooty + 2–3 Luggage Boxes', rate: '₹4,500 – ₹9,500', notes: 'Combo part-load tariff on active corridors' },
    ],
    disclaimer: 'Final rate depends on exact origin–destination highway distance, total weight/volume, packing charges, and floor/access requirements. Get an exact locked price in 10 minutes via call or the form below.',
  },
  processTitle: <>How <span>Parcel Booking</span> Works — Step by Step</>,
  processSubtitle: 'Structured, safe, and weather-proof like India’s top express logistics carriers, with the personal care of a moving company since 1987.',
  processSteps: [
    {
      icon: '📋',
      title: 'Share Item & Weight Details',
      desc: 'Tell us what you are sending (e.g., "2 cartons + 1 almirah, Mumbai to Delhi"). We confirm an upfront all-inclusive price within minutes.',
    },
    {
      icon: '📦',
      title: 'Doorstep Pickup & Multi-Layer Packing',
      desc: 'Our local crew visits your doorstep, wraps furniture/appliances in bubble wrap & corrugated sheets, seals cartons, and labels each piece with destination tags.',
    },
    {
      icon: '🧾',
      title: 'Consignment Note (LR), Chalaan & Invoice',
      desc: 'You receive an official stamped Consignment Note (LR) / tracking number, chalaan, and GST invoice on pickup.',
    },
    {
      icon: '🚛',
      title: 'Hub Consolidation in Closed Containers',
      desc: 'Your parcel is safely stacked and lashed inside our GPS-tracked, weather-proof closed container fleet—never exposed to rain, sun, or open dust.',
    },
    {
      icon: '📍',
      title: 'Highway Transit & Live Tracking',
      desc: 'Track your consignment milestone-by-milestone online via /track-shipment or via direct coordinator support.',
    },
    {
      icon: '🏠',
      title: 'Scheduled Doorstep Delivery',
      desc: 'Upon arrival at the destination hub, our delivery team brings your parcel right to your doorstep and hands it over cleanly.',
    },
  ],
  whyUs: [
    { icon: '💰', title: 'No Minimum Full-Truck Billing', desc: 'Pay only for your 1–5 boxes or 1 piece of furniture instead of hiring an entire truck.' },
    { icon: '🛋️', title: 'Furniture & Odd-Size Friendly', desc: 'Unlike courier companies that reject almirahs, beds, and fridges, our crews handle heavy and awkward items daily.' },
    { icon: '🚛', title: 'Closed Container Protection', desc: 'Zero tarpaulin-covered open trucks—your parcels travel dry and secure in steel-body containers.' },
    { icon: '🔍', title: 'Dedicated Tracking & Accountability', desc: 'Every parcel carries a unique Consignment Number (LR) backed by our own physical branches.' },
    { icon: '✅', title: 'Zero Hidden Godown Charges', desc: 'Doorstep-to-doorstep pricing quoted upfront—no surprise "handling" fees at destination delivery.' },
    { icon: '🛡️', title: 'Transit Insurance Optional', desc: 'Protect expensive electronics or appliances against highway contingencies with transparent documentation.' },
  ],
  testimonials: [
    {
      name: 'Ankit Verma',
      city: 'Jharkhand to Delhi',
      service: 'Parcel & Student Luggage',
      initials: 'AV',
      text: 'Needed to send 4 heavy cartons and my study table after college hostel checkout. Couriers refused the table and full movers were too costly. National Packers packed and delivered everything safely to Delhi within 4 days.',
    },
    {
      name: 'Priya Chatterjee',
      city: 'West Bengal to Bangalore',
      service: 'Single Appliance & Boxes',
      initials: 'PC',
      text: 'Sent 1 double-door fridge and 3 kitchen boxes via their part-load parcel service. They packed the fridge at my flat with foam and corrugated sheets and gave a proper LR tracking number.',
    },
  ],
  faqs: [
    {
      q: 'Can I send just 1–2 cartons or 1 single almirah without booking a full truck?',
      a: 'Yes! Our Parcel & Part-Load service is specifically built for small shipments—whether it is 2 hostel cartons, 1 steel almirah, a single bed, or a washing machine. You only pay for the space your items occupy in our shared closed container.',
    },
    {
      q: 'Do you pick up and deliver directly from my home or hostel?',
      a: 'Yes. Unlike traditional transport godowns where you have to arrange an auto or tempo to drop and collect goods yourself, we provide complete doorstep pickup and doorstep delivery.',
    },
    {
      q: 'Do you provide packing material for small parcels and furniture?',
      a: 'Yes. Our crew brings corrugated boxes, bubble wrap, foam padding, and waterproof stretch film to pack fragile appliances or furniture safely at pickup.',
    },
    {
      q: 'How many days does intercity parcel delivery take across India?',
      a: 'Regional state-to-state routes across Jharkhand, West Bengal, Bihar, and Odisha usually take 1–2 days, while long-distance metro corridors (to Delhi, Mumbai, Pune, Bangalore, Hyderabad) take 3–6 days depending on distance and corridor schedule.',
    },
    {
      q: 'How do I track my parcel and get a GST bill?',
      a: 'At pickup, you receive a stamped Consignment Note (LR) number and chalaan that work directly on our /track-shipment page, along with a valid GST invoice if required for corporate, office, or student reimbursement.',
    },
    {
      q: 'What is the minimum weight or minimum parcel size you accept?',
      a: 'We handle small domestic parcels starting from 15–20 kg (1–2 standard cartons) up to 100 kg+ part-load shipments, including bulky single household items like beds, almirahs, refrigerators, and bikes that standard parcel couriers refuse.',
    },
    {
      q: 'Is part-load parcel transport safe for fragile electronics, TVs, and refrigerators?',
      a: 'Yes. Fragile appliances and electronics receive multi-layer cushioning (bubble wrap, micro-foam sheets, corner edge guards, and double-walled corrugated cartons) and are lashed cleanly inside weather-proof closed steel containers with optional transit insurance.',
    },
    {
      q: 'Can college students and working professionals book luggage shifting from Tier-2/3 states to metro cities?',
      a: 'Yes! Our parcel service connects Jharkhand, West Bengal, Bihar, Uttar Pradesh, Madhya Pradesh, and Odisha directly to major metro hubs like Delhi NCR, Mumbai, Bangalore, Pune, and Hyderabad—ideal for Campus-to-Home student moves and job transfers.',
    },
  ],
  related: [
    { slug: 'household-relocation', icon: '🏠', name: 'Household Relocation', desc: 'Complete 1BHK to villa home shifting with full packing crew.' },
    { slug: 'vehicle-relocation', icon: '🚗', name: 'Vehicle Relocation', desc: 'Enclosed car carriers and two-wheeler door-to-door transit.' },
    { slug: 'transit-insurance', icon: '🛡️', name: 'Transit Insurance', desc: 'All-inclusive risk protection for high-value appliances & goods.' },
  ],
};

export default function ParcelDeliveryPage() {
  const afterProcessSlot = (
    <section className="section bg-section-dark" id="parcel-quote-section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Instant Estimate</span>
          <h2 className="section-title">
            Book Your <span>Parcel Pickup</span> in 30 Seconds
          </h2>
          <div className="divider" />
          <p className="section-subtitle">
            Share your pickup city, destination, and item details (up to 100 kg+ or single furniture) to get a locked door-to-door parcel rate.
          </p>
        </div>
        <ParcelQuoteForm />
      </div>
    </section>
  );

  return <ServicePage service={service} afterProcessSlot={afterProcessSlot} />;
}
