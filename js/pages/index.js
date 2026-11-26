class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { menuOpen: false, svc: 0 };
  }
  renderVals() {
    const chars = (text, start, step) => text.split('').map((t, i) => ({ t: t === ' ' ? ' ' : t, d: (start + i * step).toFixed(2) + 's' }));
    const svcData = [
      { name: 'Homes', desc: 'Apartments, villas and family houses, planned room by room.', img: 'assets/img/hero-living.jpg' },
      { name: 'Kitchens & baths', desc: 'Joinery, stone, tile and fittings for the rooms that work hardest.', img: 'assets/img/kitchen-minimal.jpg' },
      { name: 'Workplaces', desc: 'Offices and studios that suit how your team works.', img: 'assets/img/workspace-loft.jpg' },
      { name: 'Hospitality', desc: 'Cafés, restaurants and small hotels.', img: 'assets/img/bistro.jpg' },
      { name: 'Restoration', desc: 'Careful updates to older buildings and original details.', img: 'assets/img/ceiling-restoration.jpg' },
      { name: 'Furnishing', desc: 'Furniture, lighting, art and textiles to finish a room.', img: 'assets/img/riad-living.jpg' }
    ];
    const services = svcData.map((s, i) => ({
      ...s,
      num: String(i + 1).padStart(2, '0'),
      cls: i === this.state.svc ? 'on' : '',
      pick: () => { if (this.state.svc !== i) this.setState({ svc: i }); }
    }));
    const m = [
      { t: 'Homes', img: 'assets/img/hero-living.jpg' },
      { t: 'Kitchens', img: 'assets/img/kitchen-minimal.jpg' },
      { t: 'Workplaces', img: 'assets/img/workspace-loft.jpg' },
      { t: 'Hospitality', img: 'assets/img/cafe-corridor.jpg' }
    ];
    return {
      menuOpen: this.state.menuOpen,
      menuExpanded: this.state.menuOpen ? 'true' : 'false',
      toggleMenu: () => this.setState({ menuOpen: !this.state.menuOpen }),
      setRoot: (el) => { this.rootEl = el; },
      heroLines: [['Interiors', 'for'], ['the', 'way', 'you', 'live']].map((ws, li) => {
        let k = 0;
        return { words: ws.map((w) => { const c = chars(w, 0.3 + li * 0.12 + k * 0.025, 0.025); k += w.length; return { chars: c }; }) };
      }),
      introWords: 'We are a small interior design studio. We plan the layout, choose the materials, draw the joinery, source the furniture and look after the build, so the room you agreed on is the room you get.'.split(' '),
      marquee: m.concat(m).concat(m).concat(m),
      services: services,
      projects: [
        { name: 'Herringbone Apartment', type: 'Residential', img: 'assets/img/hero-living.jpg', alt: 'Living room with blue sofa, herringbone oak floor and white media unit' },
        { name: 'Graphite Kitchen', type: 'Kitchen', img: 'assets/img/kitchen-minimal.jpg', alt: 'Kitchen with dark cabinetry and white stone counter' },
        { name: 'Long Table Office', type: 'Workplace', img: 'assets/img/workspace-loft.jpg', alt: 'Office with a long timber table under black pendant lights' },
        { name: 'Arch House', type: 'Residential', img: 'assets/img/riad-living.jpg', alt: 'Arched living area with a hanging lantern and patterned floor tiles' },
        { name: 'Corner Bistro', type: 'Hospitality', img: 'assets/img/bistro.jpg', alt: 'Bistro with dark walls, warm lamps and upholstered chairs' },
        { name: 'Townhouse Dining', type: 'Restoration', img: 'assets/img/heritage-dining.jpg', alt: 'Period dining room with a crystal chandelier and patterned wallpaper' }
      ],
      steps: [
        { n: '1', t: 'Visit', d: 'We see the space, listen to how you use it and talk through budget and timing.' },
        { n: '2', t: 'Concept', d: 'Layouts, references and a material palette, refined with you.' },
        { n: '3', t: 'Drawings', d: 'Detailed plans, joinery, lighting and a costed schedule for contractors.' },
        { n: '4', t: 'Build & finish', d: 'We supervise the work on site, then furnish and style the rooms.' }
      ],
      wordmark: chars('Atelier Nove', 0, 0.04).map((c) => ({ t: c.t, d: c.d }))
    };
  }
}
window.Component = Component;
