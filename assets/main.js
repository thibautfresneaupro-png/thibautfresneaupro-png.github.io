// Smooth scroll (Lenis) si dispo et pas de prefers-reduced-motion
var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (window.Lenis && !reduce) {
  var lenis = new Lenis({ duration: 1.1, smoothWheel: true, anchors: true });
  function raf(t) { lenis.raf(t); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);
}

// Header : fond au scroll
var header = document.getElementById('header');
function onScroll() {
  if (!header) return;
  if (window.scrollY > 40) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Révélation au scroll (fluidité)
if ('IntersectionObserver' in window) {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('on'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
} else {
  document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('on'); });
}

// ---- Conversion : CTA flottant + quiz de qualification + CTA in-article ----
(function () {
  var KEY = 'CLE_WEB3FORMS';
  var REDIRECT = 'https://thibautfresneaupro-png.github.io/merci.html';
  var fab = document.createElement('button');
  fab.className = 'sticky-cta';
  fab.type = 'button';
  fab.innerHTML = '<span class="dot"></span> 3 devis gratuits';
  fab.setAttribute('aria-label', 'Recevoir 3 devis gratuits');
  document.body.appendChild(fab);

  var modal = document.createElement('div');
  modal.className = 'ql-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  var opts = ['Monte-escalier', 'Téléassistance', 'Aménagement logement', 'Aides financières'];
  modal.innerHTML =
    '<div class="ql-box">' +
    '<button class="ql-close" type="button" aria-label="Fermer">&times;</button>' +
    '<div class="ql-head"><strong>Votre projet en 3 questions</strong><span>Gratuit, sans engagement. On vous rappelle sous 24 h.</span></div>' +
    '<form class="ql-form" action="https://api.web3forms.com/submit" method="POST">' +
    '<input type="hidden" name="access_key" value="' + KEY + '">' +
    '<input type="hidden" name="subject" value="Lead quiz - Autonomie Libre">' +
    '<input type="hidden" name="from_name" value="Autonomie Libre">' +
    '<input type="hidden" name="redirect" value="' + REDIRECT + '">' +
    '<input type="checkbox" name="botcheck" style="display:none">' +
    '<div class="ql-step" data-step="1"><label>Votre besoin ?</label><div class="ql-opts">' +
    opts.map(function (o) { return '<button type="button" class="ql-opt" data-val="' + o + '">' + o + '</button>'; }).join('') +
    '</div><input type="hidden" name="need" value=""></div>' +
    '<div class="ql-step" data-step="2" hidden><label>Votre ville / code postal ?</label><input name="city" placeholder="Lyon, 69000" required><button type="button" class="btn ql-next">Continuer</button></div>' +
    '<div class="ql-step" data-step="3" hidden><label>On vous rappelle où ?</label><input name="name" placeholder="Votre nom" required><input name="phone" type="tel" placeholder="06 12 34 56 78" required><button class="btn big" type="submit">Recevoir mes 3 devis</button><p class="ql-trust">Sans engagement. Vos données ne sont pas revendues.</p></div>' +
    '</form></div>';
  document.body.appendChild(modal);

  function show(n) {
    modal.querySelectorAll('.ql-step').forEach(function (s) { s.hidden = (+s.dataset.step !== n); });
  }
  function open() { modal.classList.add('open'); show(1); document.body.style.overflow = 'hidden'; }
  function close() { modal.classList.remove('open'); document.body.style.overflow = ''; }
  fab.addEventListener('click', open);
  modal.querySelector('.ql-close').addEventListener('click', close);
  modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  modal.querySelectorAll('.ql-opt').forEach(function (b) {
    b.addEventListener('click', function () {
      modal.querySelector('[name=need]').value = b.dataset.val;
      show(2);
    });
  });
  var cityInput = modal.querySelector('[data-step="2"] input');
  function next2() { if (cityInput.value.trim()) show(3); }
  modal.querySelector('.ql-next').addEventListener('click', next2);
  cityInput.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); next2(); } });

  var gb = document.querySelector('.guide-body');
  if (gb) {
    var mid = document.createElement('div');
    mid.className = 'mid-cta';
    mid.innerHTML = '<div><strong>Besoin d’un avis personnalisé ?</strong><span>Recevez 3 devis d’installateurs vérifiés près de chez vous, gratuit.</span></div><button class="btn" type="button">Recevoir mes devis</button>';
    mid.querySelector('button').addEventListener('click', open);
    gb.appendChild(mid);
  }

  modal.querySelector('.ql-form').addEventListener('submit', function (e) {
    if (KEY === 'CLE_WEB3FORMS') {
      e.preventDefault();
      var f = e.target;
      var need = (f.querySelector('[name=need]') || {}).value || '';
      var city = (f.querySelector('[name=city]') || {}).value || '';
      var name = (f.querySelector('[name=name]') || {}).value || '';
      var phone = (f.querySelector('[name=phone]') || {}).value || '';
      var body = encodeURIComponent('Besoin: ' + need + '\nVille: ' + city + '\nNom: ' + name + '\nTel: ' + phone);
      var mailto = 'mailto:tfb.holding@gmail.com?subject=' + encodeURIComponent('Demande devis - Autonomie Libre') + '&body=' + body;
      var box = modal.querySelector('.ql-box');
      box.innerHTML = '<div class="ql-done"><strong>✓ Presque fini.</strong><p>Cliquez pour envoyer votre demande (elle part par email, rien à installer).</p><a class="btn" href="' + mailto + '">Envoyer ma demande</a><p class="ql-trust">Votre demande arrive directement dans notre boîte.</p><button class="btn ghost" type="button" style="color:var(--muted);border-color:var(--line)">Fermer</button></div>';
      box.querySelector('button').addEventListener('click', close);
    }
  });

  var leadForm = document.getElementById('leadForm');
  if (leadForm) {
    leadForm.addEventListener('submit', function (e) {
      if (KEY === 'CLE_WEB3FORMS') {
        e.preventDefault();
        var g = function (n) { var el = leadForm.querySelector('[name=' + n + ']'); return el ? el.value : ''; };
        var body = encodeURIComponent('Besoin: ' + g('need') + '\nVille: ' + g('city') + '\nNom: ' + g('name') + '\nTel: ' + g('phone'));
        var mailto = 'mailto:tfb.holding@gmail.com?subject=' + encodeURIComponent('Demande devis - Autonomie Libre') + '&body=' + body;
        leadForm.outerHTML = '<div class="ql-done" style="background:rgba(255,255,255,.12);border-radius:16px;padding:24px"><strong>✓ Presque fini.</strong><p>Cliquez pour envoyer votre demande (elle part par email, rien à installer).</p><a class="btn" href="' + mailto + '">Envoyer ma demande</a><p class="ql-trust">Votre demande arrive directement dans notre boîte.</p></div>';
      }
    });
  }

  function fabVis() { fab.classList.toggle('show', window.scrollY > 300); }
  window.addEventListener('scroll', fabVis, { passive: true });
  fabVis();
})();
// Héros accueil : couple senior complice (cuisine adaptée)
(function(){var s=(location.pathname.split('/').pop()||'index.html');if(s==='index.html'||s===''){var hi=document.querySelector('.hero .bg img');if(hi)hi.src='https://files.catbox.moe/mr509w.png';}})();
