  document.getElementById('year').textContent = new Date().getFullYear();

  const sections = [...document.querySelectorAll('section')];
  const navLinks = [...document.querySelectorAll('nav a')];
  const dots = document.getElementById('dots');
  const heroImg = document.getElementById('heroImg');
  const scrollRoot = document.getElementById('scrollRoot');

  // Create dots
  sections.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => sections[i].scrollIntoView({ behavior: 'smooth' }));
    dots.appendChild(dot);
  });
  const dotEls = [...dots.querySelectorAll('.dot')];

  // Helper: map service sections to the “Services” nav item
  function navIndexFor(el) {
    if (el.matches('#panel-0')) return 0; // Start
    if (el.matches('#panel-2')) return 2; // Kontakt
    if (el.matches('#panel-1, .service-section')) return 1; // Services
    return 1;
  }

  // Intersection Observer
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const sectionIdx = sections.indexOf(e.target);
        const navIdx = navIndexFor(e.target);

        navLinks.forEach((a, i) => a.classList.toggle('active', i === navIdx));
        dotEls.forEach((d, i) => d.classList.toggle('active', i === sectionIdx));
        e.target.classList.add('visible');

        // ✅ Reveal Kontakt blocks
        if (e.target.id === 'panel-2') {
          e.target.querySelectorAll('.block').forEach(b => b.classList.add('visible'));
        }

        // Animate text headers
        const h1 = e.target.querySelector('h1');
        const h2 = e.target.querySelector('h2');
        const h3s = e.target.querySelectorAll('h3');
        if (h1) h1.classList.add('fade-up', 'shine-text');
        if (h2) h2.classList.add('reveal-slide');
        h3s.forEach((h3, i) => setTimeout(() => h3.classList.add('underline-grow'), i * 150));
      }
    });
  }, { threshold: 0.35 });
  sections.forEach(s => io.observe(s));

  // Smooth scroll on top-nav links
  document.querySelector('a[href="#panel-0"]').addEventListener('click', e => {
    e.preventDefault(); document.querySelector('#panel-0').scrollIntoView({ behavior: 'smooth' });
  });
  document.querySelector('a[href="#panel-1"]').addEventListener('click', e => {
    e.preventDefault(); document.querySelector('#panel-1').scrollIntoView({ behavior: 'smooth' });
  });
  document.querySelector('a[href="#panel-2"]').addEventListener('click', e => {
    e.preventDefault(); document.querySelector('#panel-2').scrollIntoView({ behavior: 'smooth' });
  });

  // Parallax + background color transition
  scrollRoot.addEventListener('scroll', () => {
    const scrollTop = scrollRoot.scrollTop;
    const maxScroll = scrollRoot.scrollHeight - scrollRoot.clientHeight;
    const progress = Math.min(scrollTop / maxScroll, 1);

    const start = { r: 255, g: 255, b: 255 },
          mid   = { r: 255, g: 248, b: 240 },
          end   = { r: 255, g: 240, b: 235 };
    let r, g, b;

    if (progress < 0.5) {
      const p = progress / 0.5;
      r = start.r + (mid.r - start.r) * p;
      g = start.g + (mid.g - start.g) * p;
      b = start.b + (mid.b - start.b) * p;
    } else {
      const p = (progress - 0.5) / 0.5;
      r = mid.r + (end.r - mid.r) * p;
      g = mid.g + (end.g - mid.g) * p;
      b = mid.b + (end.b - mid.b) * p;
    }

    document.body.style.backgroundColor = `rgb(${r},${g},${b})`;
    const textLight = Math.round(17 + progress * 120);
    document.body.style.color = `rgb(${textLight},${textLight},${textLight})`;

    const redStart = [192, 0, 0], redEnd = [255, 70, 50];
    const red = redStart.map((c, i) => Math.round(c + (redEnd[i] - c) * progress));
    document.documentElement.style.setProperty('--brand', `rgb(${red[0]},${red[1]},${red[2]})`);

    // Parallax hero image
    const heroRect = sections[0].getBoundingClientRect();
    if (heroRect.top < window.innerHeight && heroRect.bottom > 0) {
      const offset = scrollTop * 0.2;
      heroImg.style.transform = `translateY(${offset * 0.3}px) scale(${1 + offset / 3000})`;
    }
  });