const header = document.querySelector('header')!;
const links = Array.from(header.querySelectorAll<HTMLAnchorElement>('nav a'));
const icons = links.map(link => link.querySelector('svg')!);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const home = document.body.classList.contains('home');
const sections = home ? ['work', 'about', 'contact-teaser'].map(id => document.getElementById(id)!) : [];
let active = links.findIndex(link => link.hasAttribute('aria-current'));
let compact = false;

function currentSection() {
  if (!home) return active;
  if (scrollY <= 0) return 0;
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) return 3;
  return sections.filter(section => section.getBoundingClientRect().top <= innerHeight * .32).length;
}

function update(animate = true) {
  // Separate thresholds prevent flickering when the scroll direction reverses.
  // Short pages may have less than 72px of available scroll.
  const range = document.documentElement.scrollHeight - innerHeight;
  const threshold = compact ? Math.min(28, range * .2) : Math.min(72, range * .5);
  const collapse = range > 0 && scrollY > threshold;
  const index = currentSection();
  if (collapse === compact && index === active) return;

  const start = animate && !reducedMotion.matches && typeof header.animate === 'function'
    ? icons.map(icon => icon.getBoundingClientRect()) : null;

  if (collapse !== compact) {
    // Reserve the expanded height so collapsing never shifts the page under the reader.
    if (collapse && header.querySelector('.logo') === document.activeElement) {
      links[0].focus({ preventScroll: true });
    }
    header.style.height = collapse ? header.getBoundingClientRect().height + 'px' : '';
    header.classList.toggle('compact', collapse);
    compact = collapse;
  }
  if (index !== active) {
    links[active].removeAttribute('aria-current');
    links[index].setAttribute('aria-current', index === 0 ? 'page' : 'location');
    active = index;
  }

  if (start) {
    // Move the same four icons from their previous positions to the new layout.
    icons.forEach(icon => icon.getAnimations().forEach(animation => animation.cancel()));
    const end = icons.map(icon => icon.getBoundingClientRect());
    icons.forEach((icon, i) => {
      const dx = start[i].left - end[i].left;
      const dy = start[i].top - end[i].top;
      icon.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }],
        { duration: 320, easing: 'cubic-bezier(.22,.72,.23,1)' });
    });
  }
}

function refresh() {
  if (compact) {
    header.classList.remove('compact');
    header.style.height = '';
    header.style.height = header.getBoundingClientRect().height + 'px';
    header.classList.add('compact');
  }
  update(false);
}

header.classList.add('scroll-nav');
update(false);
window.addEventListener('scroll', () => update(), { passive: true });
window.addEventListener('resize', refresh);
window.addEventListener('pageshow', () => update(false));
