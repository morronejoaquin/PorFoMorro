'use strict';

/* ── NAV ──────────────────────────────────────── */
(function () {
  const nav   = document.getElementById('navbar');
  const links = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  const secs = document.querySelectorAll('section[id]');
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(l => l.classList.remove('active'));
      const a = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
      if (a) a.classList.add('active');
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  secs.forEach(s => io.observe(s));
})();

/* ── MOBILE MENU ─────────────────────────────── */
(function () {
  const burger = document.getElementById('burger');
  const menu   = document.getElementById('mobile-menu');
  const links  = document.querySelectorAll('.mm-link');

  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    menu.classList.toggle('open');
    document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
  });
  links.forEach(l => l.addEventListener('click', () => {
    burger.classList.remove('open');
    menu.classList.remove('open');
    document.body.style.overflow = '';
  }));
})();

/* ── TERMINAL TYPEWRITER ─────────────────────── */
(function () {
  const cmd = document.getElementById('t-cmd');
  const out = document.getElementById('t-out');
  const cur = document.getElementById('t-cur');
  if (!cmd) return;

  const command = 'describe --dev joaquin-morrone --format json';
  const rows = [
    { k: 'nombre',   v: 'Joaquín U. Morrone',            green: false },
    { k: 'rol',      v: 'Full Stack Developer',           green: false },
    { k: 'backend',  v: 'Spring Boot · Java · Hibernate', green: false },
    { k: 'frontend', v: 'Angular · TypeScript',           green: false },
    { k: 'db',       v: 'MySQL · SQLite',                 green: false },
    { k: 'devops',   v: 'Docker · Git',                   green: false },
    { k: 'estado',   v: 'DISPONIBLE ✓',                   green: true  },
  ];

  let i = 0;
  function type() {
    if (i < command.length) {
      cmd.textContent += command[i++];
      setTimeout(type, 45 + Math.random() * 30);
    } else {
      setTimeout(showRows, 200);
    }
  }

  function showRows() {
    out.style.display = 'flex';
    rows.forEach((r, idx) => {
      setTimeout(() => {
        const div = document.createElement('div');
        div.className = 'trow';
        div.style.cssText = 'opacity:0;transform:translateX(-5px);transition:opacity .25s,transform .25s';
        div.innerHTML = `<span class="t-k">${r.k}</span><span class="${r.green ? 't-v-o' : 't-v'}">${r.v}</span>`;
        out.appendChild(div);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          div.style.opacity = '1'; div.style.transform = 'none';
        }));
        if (idx === rows.length - 1) setTimeout(() => { cur.style.display = 'flex'; }, 300);
      }, idx * 110);
    });
  }
  setTimeout(type, 800);
})();

/* ── REVEAL ──────────────────────────────────── */
(function () {
  const sel = [
    '.about-left','.about-right','.stack-group',
    '.tech-card','.pcard','.scard',
    '.cform','.contact-side',
    '.section-title','.eyebrow','.section-sub',
    '.about-info-card','.stats-row','.filter-row',
    '.body-p','.chip-row',
  ];
  const els = document.querySelectorAll(sel.join(','));
  els.forEach(el => el.classList.add('reveal'));

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 55);
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => io.observe(el));
})();

/* ── PROJECT FILTER ──────────────────────────── */
(function () {
  const btns  = document.querySelectorAll('.fbtn');
  const cards = document.querySelectorAll('.pcard');

  btns.forEach(btn => btn.addEventListener('click', () => {
    btns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.f;
    cards.forEach(card => {
      const cats = card.dataset.cat || '';
      const show = f === 'all' || cats.includes(f);
      card.style.transition = 'opacity .25s, transform .25s';
      if (show) {
        card.classList.remove('hidden');
        card.style.opacity = '1'; card.style.transform = '';
      } else {
        card.style.opacity = '0'; card.style.transform = 'scale(0.96)';
        setTimeout(() => card.classList.add('hidden'), 240);
      }
    });
  }));
})();

/* ── CARD TILT ───────────────────────────────── */
(function () {
  if (window.matchMedia('(pointer:coarse)').matches) return;
  document.querySelectorAll('.pcard:not(.pcard-soon), .scard').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const rx = ((e.clientY - r.top  - r.height/2) / r.height) * -4;
      const ry = ((e.clientX - r.left - r.width /2) / r.width ) *  4;
      card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });
})();

/* ── CURSOR GLOW ─────────────────────────────── */
(function () {
  if (window.matchMedia('(pointer:coarse)').matches) return;
  const g = document.createElement('div');
  Object.assign(g.style, {
    position:'fixed', width:'380px', height:'380px', borderRadius:'50%',
    background:'radial-gradient(circle, rgba(0,212,255,0.045) 0%, transparent 70%)',
    pointerEvents:'none', zIndex:'9997',
    transform:'translate(-50%,-50%)',
    transition:'left .1s ease, top .1s ease',
  });
  document.body.appendChild(g);
  document.addEventListener('mousemove', e => {
    g.style.left = e.clientX + 'px'; g.style.top = e.clientY + 'px';
  }, { passive: true });
})();

/* ── MINI TECH TOOLTIPS ──────────────────────── */
(function () {
  const techs = document.querySelectorAll('.mini-tech[title]');
  techs.forEach(el => {
    const tip = document.createElement('span');
    tip.textContent = el.getAttribute('title');
    Object.assign(tip.style, {
      position:'absolute', bottom:'calc(100% + 6px)', left:'50%',
      transform:'translateX(-50%)',
      background:'var(--bg4)', border:'1px solid var(--border-o)',
      color:'var(--ocean)', fontFamily:'var(--mono)', fontSize:'0.65rem',
      fontWeight:'600', letterSpacing:'0.08em', textTransform:'uppercase',
      padding:'0.25rem 0.6rem', borderRadius:'4px', whiteSpace:'nowrap',
      opacity:'0', pointerEvents:'none', transition:'opacity .15s',
      zIndex:'100',
    });
    el.style.position = 'relative';
    el.appendChild(tip);
    el.addEventListener('mouseenter', () => { tip.style.opacity = '1'; });
    el.addEventListener('mouseleave', () => { tip.style.opacity = '0'; });
  });
})();

/* ── CONTACT FORM ────────────────────────────── */
(function () {
  const form   = document.getElementById('cform');
  const ok     = document.getElementById('form-ok');
  const cbt    = document.getElementById('cbt');
  const cbl    = document.getElementById('cbl');
  const submit = document.getElementById('csubmit');
  if (!form) return;

  const v = id => document.getElementById(id).value.trim();
  const err = (id, msg) => {
    const e = document.getElementById('ferr-' + id);
    if (e) e.textContent = msg;
    const i = document.getElementById('c-' + id);
    if (i) i.classList.toggle('error', !!msg);
  };
  const clear = () => ['name','email','msg'].forEach(id => err(id, ''));

  function validate() {
    let ok = true; clear();
    if (!v('name'))  { err('name', 'El nombre es requerido.'); ok = false; }
    const em = v('email');
    if (!em)         { err('email', 'El email es requerido.'); ok = false; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { err('email', 'Email inválido.'); ok = false; }
    if (!v('msg'))   { err('msg', 'El mensaje es requerido.'); ok = false; }
    return ok;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validate()) return;
    submit.disabled = true;
    cbt.style.display = 'none'; cbl.style.display = 'inline';
    setTimeout(() => {
      submit.disabled = false;
      cbt.style.display = 'inline'; cbl.style.display = 'none';
      form.reset(); clear();
      ok.classList.add('show');
      setTimeout(() => ok.classList.remove('show'), 5000);
    }, 1400);
  });
  ['name','email','msg'].forEach(id => {
    const el = document.getElementById('c-' + id);
    if (el) el.addEventListener('blur', validate);
  });
})();
