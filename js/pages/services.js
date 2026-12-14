class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { menuOpen: false, tab: 0, faq: 0 };
  }
  renderVals() {
    const data = [
      { id: 'homes', name: 'Homes', img: 'assets/img/living-library.jpg', alt: 'Living room with green tiled fireplace and full bookshelves',
        desc: 'Complete interiors for apartments, villas and family houses. We sort out the layout first, then bring in materials, lighting, joinery and furniture so each room works as well as it looks.',
        includes: ['Measured survey', 'Space planning', 'Material and colour palette', 'Lighting and electrical plan', 'Joinery drawings', 'Site supervision'], ideal: 'Whole homes, new builds', time: '14–22 weeks', from: '₹6 lakh' },
      { id: 'kitchens', name: 'Kitchens & baths', img: 'assets/img/kitchen-minimal.jpg', alt: 'Kitchen with dark cabinets, wall lights and white stone counter',
        desc: 'The rooms that take the most wear get the most detail. We design storage, surfaces and services together so they are easy to use, easy to clean and built to last.',
        includes: ['Layout and storage plan', 'Cabinet and vanity design', 'Stone and tile selection', 'Fixtures and fittings', 'Plumbing coordination', 'Fabricator management'], ideal: 'Renovations, upgrades', time: '6–10 weeks', from: '₹2.5 lakh' },
      { id: 'work', name: 'Workplaces', img: 'assets/img/workspace-loft.jpg', alt: 'Office with long timber table, black pendants and blue wall',
        desc: 'Offices, studios and showrooms planned around how your team works: room to focus, room to meet, and a reception that tells visitors who you are.',
        includes: ['Headcount planning', 'Meeting and focus zones', 'Acoustic treatment', 'Lighting design', 'Furniture procurement', 'Phased handover'], ideal: 'Offices, clinics, retail', time: '10–16 weeks', from: '₹8 lakh' },
      { id: 'hosp', name: 'Hospitality', img: 'assets/img/cafe-corridor.jpg', alt: 'Kitchen and dining space with island and pendant lights',
        desc: 'Cafés, restaurants, bars and small hotels where the room is part of what guests pay for. We balance atmosphere with service flow, durability and running costs.',
        includes: ['Seating plans', 'Back-of-house flow', 'Day and evening lighting', 'Commercial-grade finishes', 'Signage direction', 'Opening-day styling'], ideal: 'Cafés, restaurants, hotels', time: '12–24 weeks', from: '₹12 lakh' },
      { id: 'resto', name: 'Restoration', img: 'assets/img/ceiling-restoration.jpg', alt: 'Ornate restored ceiling with plaster medallions and chandeliers',
        desc: 'Careful updates for older homes and listed buildings. We keep original character where it matters and bring heating, wiring, storage and comfort up to date.',
        includes: ['Condition survey', 'Specialist craftspeople', 'Period material research', 'Hidden services', 'Permissions support', 'Detail repair'], ideal: 'Period homes, landmarks', time: '16–30 weeks', from: '₹7 lakh' },
      { id: 'furnish', name: 'Furnishing', img: 'assets/img/dressing-room.jpg', alt: 'Dressing room with open rails and a leather lounge chair',
        desc: 'For rooms that are built but not finished. We source furniture, lighting, rugs and art, then deliver, install and style everything in one go.',
        includes: ['Style brief', 'Furniture and lighting', 'Rugs and textiles', 'Art and accessories', 'Delivery coordination', 'Install day'], ideal: 'Rentals, refreshes, staging', time: '3–6 weeks', from: '₹1.5 lakh' }
    ];
    const services = data.map((s, i) => ({
      ...s,
      num: String(i + 1).padStart(2, '0'),
      active: i === this.state.tab,
      selected: i === this.state.tab ? 'true' : 'false',
      pick: () => this.setState({ tab: i })
    }));
    const faqData = [
      { q: 'How does the first visit work?', a: 'We meet at your site or on a video call for about an hour, walk through the space and talk about your brief, budget and timing. Afterwards you get a short written summary and a proposed scope.' },
      { q: 'How are design fees worked out?', a: 'Consultations are a fixed fee. Full projects are priced on area and complexity, and the fee is agreed in writing before design starts. Most homes come to about ₹450 per sq ft for design and project management.' },
      { q: 'Can you work with my contractor?', a: 'Yes. We can work with a contractor you already trust, or suggest teams we know well. Either way we check quotes and supervise quality on site.' },
      { q: 'Will I see the design before it is built?', a: 'Yes. You review layouts, material samples and visuals of the main rooms before anything is ordered.' },
      { q: 'Which areas do you cover?', a: 'We are based in Pune and take projects across Maharashtra and Goa. We travel further for hospitality and larger commercial work.' },
      { q: 'What happens after I request a quote?', a: 'We read your answers, may ask a question or two, and reply within 2 working days with a scoped estimate and possible start dates.' }
    ];
    const faqs = faqData.map((f, i) => ({
      ...f,
      expanded: this.state.faq === i ? 'true' : 'false',
      cls: this.state.faq === i ? 'open' : '',
      toggle: () => this.setState({ faq: this.state.faq === i ? -1 : i })
    }));
    const strip = ['assets/img/hero-living.jpg', 'assets/img/reading-corner.jpg', 'assets/img/heritage-dining.jpg', 'assets/img/home-office.jpg', 'assets/img/bistro.jpg', 'assets/img/riad-living.jpg'];
    return {
      menuOpen: this.state.menuOpen,
      menuExpanded: this.state.menuOpen ? 'true' : 'false',
      toggleMenu: () => this.setState({ menuOpen: !this.state.menuOpen }),
      services: services,
      faqs: faqs,
      strip: strip.concat(strip),
      models: [
        { cls: '', btn: 'btn-line', kicker: 'Advice', name: 'Consultation', price: '₹6,500', desc: 'A focused session to fix a layout, choose finishes or check plans before you build.', unit: 'per two-hour session', points: ['Site or video walkthrough', 'Written recommendations', 'Supplier shortlist', 'Fee credited to full design'], cta: 'Book a consultation' },
        { cls: 'feat', btn: '', kicker: 'Most projects', name: 'Design & manage', price: '₹450', desc: 'We design everything and manage the build, so you deal with one team from start to finish.', unit: 'per sq ft', points: ['Concept, design and drawings', 'Costed schedules', 'Weekly site visits', 'Styling and handover'], cta: 'Get a quote' },
        { cls: '', btn: 'btn-line', kicker: 'Turnkey', name: 'Design & build', price: '₹2,400', desc: 'One contract covering design, construction and furniture, at a price agreed upfront.', unit: 'per sq ft, all-in', points: ['One point of contact', 'Fixed price and dates', 'Dedicated project manager', 'Workmanship warranty'], cta: 'Discuss turnkey' }
      ],
      wordmark: 'Atelier Nove'.split('').map((t, i) => ({ t: t === ' ' ? ' ' : t, d: (i * 0.04).toFixed(2) + 's' }))
    };
  }
}
window.Component = Component;
