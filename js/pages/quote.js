class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = this.fresh();
    this.state.menuOpen = false;
  }
  fresh() {
    return { step: 1, dir: 'fwd', sent: false, tried: {}, ref: '',
      f: { type: '', rooms: [], area: '', city: '', stage: '', budget: '', timing: '', styles: [], name: '', email: '', phone: '', pref: 'Email', msg: '', consent: false } };
  }
  set(k, v) { this.setState({ f: { ...this.state.f, [k]: v } }); }
  toggleIn(k, v) { const a = this.state.f[k]; this.set(k, a.indexOf(v) >= 0 ? a.filter((x) => x !== v) : a.concat([v])); }
  errors(step) {
    const f = this.state.f, e = {};
    if (step === 1 && !f.type) e.type = true;
    if (step === 2 && !f.rooms.length) e.rooms = true;
    if (step === 3 && !f.budget) e.budget = true;
    if (step === 4) {
      if (!f.name.trim()) e.name = true;
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = true;
      if (!f.consent) e.consent = true;
    }
    return e;
  }
  goTo(n) { this.setState({ step: n, dir: n < this.state.step ? 'back' : 'fwd' }); if (typeof window !== 'undefined' && window.scrollY > 200) window.scrollTo({ top: 120, behavior: 'smooth' }); }
  renderVals() {
    const st = this.state, f = st.f, step = st.step;
    const shown = st.tried[step] ? this.errors(step) : {};
    const typeData = [
      { name: 'Home', sub: 'Apartment, villa, house', img: 'assets/img/hero-living.jpg' },
      { name: 'Kitchen or bath', sub: 'Single-room renovation', img: 'assets/img/kitchen-minimal.jpg' },
      { name: 'Workplace', sub: 'Office, studio, clinic', img: 'assets/img/workspace-loft.jpg' },
      { name: 'Hospitality', sub: 'Café, restaurant, hotel', img: 'assets/img/bistro.jpg' },
      { name: 'Restoration', sub: 'Older or listed building', img: 'assets/img/heritage-dining.jpg' },
      { name: 'Furnishing only', sub: 'Furniture and styling', img: 'assets/img/riad-living.jpg' }
    ];
    const ti = typeData.findIndex((t) => t.name === f.type);
    const types = typeData.map((t, i) => ({ ...t, checked: f.type === t.name ? 'true' : 'false', imgCls: (ti < 0 ? i === 0 : i === ti) ? 'on' : '', pick: () => this.set('type', t.name) }));
    const radio = (key, names) => names.map((n) => ({ name: n, on: f[key] === n ? 'true' : 'false', pick: () => this.set(key, n) }));
    const multi = (key, names) => names.map((n) => ({ name: n, on: f[key].indexOf(n) >= 0 ? 'true' : 'false', toggle: () => this.toggleIn(key, n) }));
    const titles = ['Project', 'Space', 'Budget', 'Contact'];
    const maxReached = st.maxStep || step;
    const ev = (k) => (e) => this.set(k, e.target.value);
    const ref = st.ref;
    return {
      menuOpen: st.menuOpen,
      menuExpanded: st.menuOpen ? 'true' : 'false',
      toggleMenu: () => this.setState({ menuOpen: !st.menuOpen }),
      notSent: !st.sent, sent: st.sent,
      s1: step === 1, s2: step === 2, s3: step === 3, s4: step === 4,
      anim: st.dir === 'back' ? 'step-back' : 'step-in',
      stepNum: step,
      canBack: step > 1, noBack: step === 1,
      nextLabel: step === 4 ? 'Send request' : 'Continue',
      stepNav: titles.map((t, i) => ({ n: i + 1, t: t, cls: (i + 1 === step ? 'cur' : '') + (i + 1 < step ? ' done' : ''), current: i + 1 === step ? 'step' : 'false', disabled: i + 1 > maxReached, go: () => { if (i + 1 <= maxReached) this.goTo(i + 1); } })),
      types: types,
      rooms: multi('rooms', ['Living room', 'Kitchen', 'Bedrooms', 'Bathrooms', 'Dining', 'Home office', 'Whole home', 'Outdoor']),
      stages: radio('stage', ['Bare shell', 'Renovating', 'Furnished, needs a refresh']),
      budgets: radio('budget', ['Under ₹10 lakh', '₹10–25 lakh', '₹25–50 lakh', '₹50 lakh–1 crore', 'Above ₹1 crore']),
      timings: radio('timing', ['As soon as possible', 'In 1–3 months', 'In 3–6 months', 'Flexible']),
      styles: multi('styles', ['Warm minimal', 'Modern classic', 'Japandi', 'Industrial', 'Colourful', 'Not sure yet']),
      e: shown,
      f: f,
      nameErr: shown.name ? 'err' : '', emailErr: shown.email ? 'err' : '',
      nameInvalid: shown.name ? 'true' : 'false', emailInvalid: shown.email ? 'true' : 'false',
      setArea: ev('area'), setCity: ev('city'), setName: ev('name'), setEmail: ev('email'), setPhone: ev('phone'), setPref: ev('pref'), setMsg: ev('msg'),
      setConsent: (e) => this.set('consent', e.target.checked),
      back: () => this.goTo(step - 1),
      next: () => {
        const errs = this.errors(step);
        if (Object.keys(errs).length) { this.setState({ tried: { ...st.tried, [step]: true } }); return; }
        if (step < 4) { this.setState({ maxStep: Math.max(maxReached, step + 1) }); this.goTo(step + 1); }
        else { this.setState({ sent: true, ref: 'AN-' + Math.random().toString(36).slice(2, 7).toUpperCase() }); if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' }); }
      },
      reset: () => { const s = this.fresh(); s.menuOpen = false; s.maxStep = 1; this.setState(s); },
      sum: {
        type: f.type || 'Not chosen yet',
        rooms: f.rooms.length ? f.rooms.join(', ') : '—',
        area: f.area ? f.area + ' sq ft' + (f.city ? ', ' + f.city : '') : (f.city || '—'),
        budget: f.budget || '—',
        timing: f.timing || '—',
        styles: f.styles.length ? f.styles.join(', ') : '—'
      },
      firstName: (f.name.trim().split(' ')[0]) || 'there',
      ref: ref,
      wordmark: 'Atelier Nove'.split('').map((t, i) => ({ t: t === ' ' ? ' ' : t, d: (i * 0.04).toFixed(2) + 's' }))
    };
  }
}
window.Component = Component;
