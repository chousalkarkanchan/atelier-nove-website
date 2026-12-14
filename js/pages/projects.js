class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { menuOpen: false, filter: 'All', open: -1 };
    this.setClose = (el) => { this.closeBtn = el; };
  }
  componentDidUpdate(prevProps, prevState) {
    if (prevState.open === -1 && this.state.open !== -1 && this.closeBtn) this.closeBtn.focus();
    if (prevState.open !== -1 && this.state.open === -1 && this.lastTrigger && this.lastTrigger.focus) this.lastTrigger.focus();
  }
  renderVals() {
    const all = [
      { name: 'Library House', cat: 'Residential', img: 'assets/img/living-library.jpg', alt: 'Living room with green tiled fireplace and built-in bookshelves', scope: 'Full interior', desc: 'A family living room built around a reading wall and a tiled fireplace, with deep shelving on both sides and a soft, layered lighting plan.' },
      { name: 'Graphite Kitchen', cat: 'Residential', img: 'assets/img/kitchen-minimal.jpg', alt: 'Kitchen with dark cabinetry and white stone counter', scope: 'Kitchen', desc: 'Handle-less dark cabinetry, a single slab of pale stone and wall lights instead of pendants, keeping the narrow room calm and open.' },
      { name: 'Long Table Office', cat: 'Commercial', img: 'assets/img/workspace-loft.jpg', alt: 'Office with long timber table and black pendant lights', scope: 'Workplace fit-out', desc: 'One shared timber table for the whole team, a kitchen along the back wall and a soft banquette for informal meetings.' },
      { name: 'Corner Bistro', cat: 'Hospitality', img: 'assets/img/bistro.jpg', alt: 'Bistro with dark walls and warm table lamps', scope: 'Restaurant', desc: 'Dark walls, low lamps and upholstered seating give a small corner restaurant a warm, evening atmosphere.' },
      { name: 'Herringbone Apartment', cat: 'Residential', img: 'assets/img/hero-living.jpg', alt: 'Living room with blue sofa and herringbone floor', scope: 'Full interior', desc: 'A bright city apartment with a new oak herringbone floor, a long low media unit and a deep blue sofa as the one strong colour.' },
      { name: 'Townhouse Dining', cat: 'Restoration', img: 'assets/img/heritage-dining.jpg', alt: 'Period dining room with crystal chandelier and patterned wallpaper', scope: 'Restoration', desc: 'Original fireplace and cornicing restored, period wallpaper reprinted and the chandelier rewired for a formal dining room.' },
      { name: 'Arch House', cat: 'Residential', img: 'assets/img/riad-living.jpg', alt: 'Arched living area with lantern and patterned tiles', scope: 'Living spaces', desc: 'Lime-washed arches, patterned cement tiles and a single hanging lantern give this home a relaxed, sunlit feel.' },
      { name: 'Guest Suite', cat: 'Hospitality', img: 'assets/img/bedroom-suite.jpg', alt: 'Bedroom with navy bedding and orange benches', scope: 'Boutique hotel', desc: 'Navy bedding, burnt-orange benches and a single large painting for a boutique hotel suite.' },
      { name: 'Ceiling Restoration', cat: 'Restoration', img: 'assets/img/ceiling-restoration.jpg', alt: 'Ornate restored ceiling with chandeliers', scope: 'Heritage repair', desc: 'Plaster medallions and cornices repaired by hand, with new lighting hidden behind the original detail.' },
      { name: 'Dressing Room', cat: 'Residential', img: 'assets/img/dressing-room.jpg', alt: 'Dressing room with open rails and leather chair', scope: 'Joinery', desc: 'Open steel rails and timber shelves turn a spare bedroom into a dressing room with a reading chair by the window.' },
      { name: 'Island Kitchen', cat: 'Hospitality', img: 'assets/img/cafe-corridor.jpg', alt: 'Kitchen and dining space with island and turquoise stools', scope: 'Café kitchen', desc: 'An open kitchen with a long island where guests sit and watch the cooking, finished in white and turquoise.' },
      { name: 'Studio Office', cat: 'Commercial', img: 'assets/img/home-office.jpg', alt: 'Home office with plants, bookshelves and a timber desk', scope: 'Office', desc: 'A small creative studio with plants, open shelving and a round meeting table by the window.' }
    ].map((p, i) => ({ ...p, place: ['Baner, Pune', 'Aundh, Pune', 'Kharadi, Pune', 'Bandra, Mumbai', 'Koregaon Park, Pune', 'Camp, Pune', 'Assagao, Goa', 'Panjim, Goa', 'Fort, Mumbai', 'Kalyani Nagar, Pune', 'Kothrud, Pune', 'Viman Nagar, Pune'][i], year: ['2025', '2024', '2023', '2025', '2022', '2021', '2024', '2023', '2020', '2026', '2025', '2022'][i], idx: i }));
    const cats = ['All', 'Residential', 'Commercial', 'Hospitality', 'Restoration'];
    const sizes = ['w h', '', '', 'w', '', 'h', 'w', '', '', 'w', '', ''];
    const listFor = (c) => all.filter((p) => c === 'All' || p.cat === c);
    const current = listFor(this.state.filter);
    const views = cats.map((c) => ({
      active: c === this.state.filter,
      items: listFor(c).map((p, i) => ({
        ...p,
        size: c === 'All' ? sizes[i % sizes.length] : (i % 3 === 0 ? 'w' : ''),
        d: ((i % 6) * 0.07).toFixed(2) + 's',
        open: (e) => { this.lastTrigger = e && e.currentTarget; this.setState({ open: i }); }
      }))
    }));
    const n = current.length;
    const o = this.state.open;
    const cur = o >= 0 && current[o] ? { ...current[o], pos: String(o + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0'), key: 'i' + current[o].idx, key2: 's' + current[o].idx } : { name: '', img: '', alt: '', desc: '', cat: '', place: '', scope: '', pos: '', key: 'x', key2: 'y' };
    const go = (d) => this.setState({ open: (o + d + n) % n });
    const marqueeWords = ['Homes', 'Kitchens', 'Workplaces', 'Hospitality', 'Restoration'];
    return {
      menuOpen: this.state.menuOpen,
      menuExpanded: this.state.menuOpen ? 'true' : 'false',
      toggleMenu: () => this.setState({ menuOpen: !this.state.menuOpen }),
      filters: cats.map((c) => ({ name: c, count: listFor(c).length, pressed: c === this.state.filter ? 'true' : 'false', pick: () => this.setState({ filter: c, open: -1 }) })),
      views: views,
      lbOpen: o >= 0,
      cur: cur,
      close: () => this.setState({ open: -1 }),
      prev: () => go(-1),
      next: () => go(1),
      setClose: this.setClose,
      onKey: (e) => {
        if (e.key === 'Escape') { e.preventDefault(); this.setState({ open: -1 }); }
        else if (e.key === 'ArrowRight') go(1);
        else if (e.key === 'ArrowLeft') go(-1);
      },
      marquee: marqueeWords.concat(marqueeWords).concat(marqueeWords),
      wordmark: 'Atelier Nove'.split('').map((t, i) => ({ t: t === ' ' ? ' ' : t, d: (i * 0.04).toFixed(2) + 's' }))
    };
  }
}
window.Component = Component;
