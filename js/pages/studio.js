class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { menuOpen: false };
  }
  renderVals() {
    const principles = [
      { t: 'We listen first', d: 'Before any drawing, we spend time understanding how you live or work in the space, what bothers you about it now and what you want to keep.', img: 'assets/img/consultation.jpg', alt: 'Team discussing plans around a laptop' },
      { t: 'Layout before looks', d: 'A good plan fixes most problems. Furniture, finishes and colour come after the space works.', img: 'assets/img/workspace-loft.jpg', alt: 'Open office with long table' },
      { t: 'Honest budgets', d: 'You get a costed schedule early, and we flag anything that would push the budget before it is ordered.', img: 'assets/img/kitchen-minimal.jpg', alt: 'Minimal kitchen with stone counter' },
      { t: 'On site, every week', d: 'We visit the site regularly, check the work against the drawings and solve problems before they become delays.', img: 'assets/img/heritage-dining.jpg', alt: 'Restored period dining room' }
    ].map((p, i) => ({ ...p, n: String(i + 1).padStart(2, '0'), top: (110 + i * 28) + 'px', cls: i % 2 ? 'dk' : '' }));
    return {
      menuOpen: this.state.menuOpen,
      menuExpanded: this.state.menuOpen ? 'true' : 'false',
      toggleMenu: () => this.setState({ menuOpen: !this.state.menuOpen }),
      storyWords: 'We started the studio because we kept seeing good designs fall apart between the drawing and the building site. So we do both: we design the rooms and we stay until they are finished.'.split(' '),
      principles: principles,
      team: [
        { i: 'MK', n: 'Meera Kulkarni', r: 'Founder, principal designer' },
        { i: 'AD', n: 'Arjun Desai', r: 'Senior interior designer' },
        { i: 'SS', n: 'Sana Sheikh', r: 'Interior designer' },
        { i: 'RP', n: 'Rohan Patil', r: 'Project manager' }
      ],
      wordmark: 'Atelier Nove'.split('').map((t, i) => ({ t: t === ' ' ? ' ' : t, d: (i * 0.04).toFixed(2) + 's' }))
    };
  }
}
window.Component = Component;
