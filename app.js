(() => {
  const prefix = 'yunnan-final-202701-';
  const read = key => { try { return localStorage.getItem(prefix + key); } catch { return null; } };
  const write = (key, value) => { try { localStorage.setItem(prefix + key, value); } catch {} };
  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    document.querySelectorAll('[data-theme-choice]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme)));
    write('theme', theme);
  }
  setTheme(read('theme') === 'earth' ? 'earth' : 'forest');
  document.querySelectorAll('[data-theme-choice]').forEach(button => button.addEventListener('click', () => setTheme(button.dataset.themeChoice)));
  function setFont(size) {
    document.documentElement.style.setProperty('--body-size', size + 'px');
    document.querySelectorAll('[data-font]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.font === String(size))));
    write('font', String(size));
  }
  setFont(['17', '19', '21'].includes(read('font')) ? read('font') : '17');
  document.querySelectorAll('[data-font]').forEach(button => button.addEventListener('click', () => setFont(button.dataset.font)));
  const checks = [...document.querySelectorAll('.checklist input')];
  function progress() { document.getElementById('checkProgress').textContent = `${checks.filter(box => box.checked).length} / ${checks.length} 已完成`; }
  checks.forEach(box => { box.checked = read(box.id) === 'true'; box.addEventListener('change', () => { write(box.id, String(box.checked)); progress(); }); });
  progress();
  document.getElementById('printBtn').addEventListener('click', () => window.print());
  const links = [...document.querySelectorAll('.sidebar nav a')];
  let navLock = 0;
  function activate(id) { links.forEach(link => { const current = link.getAttribute('href') === '#' + id; link.classList.toggle('active', current); if (current) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); }); }
  links.forEach(link => link.addEventListener('click', () => { navLock = performance.now() + 1100; activate(link.hash.slice(1)); }));
  let scheduled = false;
  const sections = links.map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
  function updateNav() {
    scheduled = false;
    document.getElementById('backtop').hidden = window.scrollY < 650;
    if (performance.now() < navLock) return;
    const offset = window.innerWidth <= 800 ? 140 : 100;
    let active = sections[0];
    sections.forEach(section => { if (section.getBoundingClientRect().top <= offset) active = section; });
    if (active) activate(active.id);
  }
  window.addEventListener('scroll', () => { if (!scheduled) { scheduled = true; requestAnimationFrame(updateNav); } }, { passive: true });
  window.addEventListener('resize', updateNav);
  activate(location.hash.slice(1) || 'overview');
  document.getElementById('backtop').addEventListener('click', () => { location.hash = 'overview'; });
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  document.querySelectorAll('[data-date]').forEach(section => { if (section.dataset.date === today) { const badge = document.createElement('span'); badge.className = 'today-tag'; badge.textContent = '今天'; section.querySelector('.day-kicker').append(badge); } });
  const lightbox = document.getElementById('lightbox');
  document.querySelectorAll('[data-full-image]').forEach(button => button.addEventListener('click', () => { lightbox.querySelector('img').src = button.dataset.fullImage; lightbox.querySelector('img').alt = button.dataset.caption; lightbox.querySelector('p').textContent = button.dataset.caption; lightbox.showModal(); }));
  lightbox.querySelector('button').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', event => { if (event.target === lightbox) { const rect = lightbox.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) lightbox.close(); } });
})();
