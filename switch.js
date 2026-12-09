/* Switch between the two portfolios: a short "redirect" screen, then go.
   Links opt in with data-switch="animated" (to the notebook) or data-switch="reading". */
(() => {
  const css = `
  .swgo{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;opacity:0;pointer-events:none;transition:opacity .35s ease}
  .swgo.on{opacity:1;pointer-events:auto}
  .swgo .in{display:grid;justify-items:center;gap:18px;text-align:center;transform:translateY(10px);transition:transform .5s cubic-bezier(.2,.8,.2,1)}
  .swgo.on .in{transform:none}
  .swgo.animated{background:#f5f3ee;color:#2f5d45}
  .swgo.animated .bk{width:96px;height:124px;border-radius:4px 12px 12px 4px;background:#262522;position:relative;box-shadow:0 18px 40px rgba(0,0,0,.25);perspective:600px}
  .swgo.animated .bk::before{content:"";position:absolute;inset:0;border-radius:4px 12px 12px 4px;background:#f4efe4;transform-origin:left center}
  .swgo.animated .bk i{position:absolute;inset:0;border-radius:4px 12px 12px 4px;background:#262522;transform-origin:left center;animation:swflip 1s .2s cubic-bezier(.45,.05,.25,1) forwards;backface-visibility:hidden}
  .swgo.animated .bk i::after{content:"";position:absolute;left:18px;top:26px;width:44px;height:36px;background:#f7f0a6;transform:rotate(-4deg)}
  @keyframes swflip{to{transform:rotateY(-160deg)}}
  .swgo.animated p{font-family:'Caveat',cursive;font-size:30px;font-weight:700}
  .swgo.reading{background:#141414;color:#ededed}
  .swgo.reading .ln{display:grid;gap:7px;width:150px}
  .swgo.reading .ln i{height:7px;border-radius:4px;background:#333;transform-origin:left;animation:swline .7s cubic-bezier(.2,.8,.2,1) both}
  .swgo.reading .ln i:nth-child(1){width:60%;background:#ededed}.swgo.reading .ln i:nth-child(2){animation-delay:.1s}.swgo.reading .ln i:nth-child(3){width:80%;animation-delay:.2s}.swgo.reading .ln i:nth-child(4){width:45%;animation-delay:.3s}
  @keyframes swline{from{transform:scaleX(0)}}
  .swgo.reading p{font-family:'Inter',system-ui,sans-serif;font-size:15px;color:#a1a1a1}
  .swgo small{font-family:'Geist Mono',ui-monospace,monospace;font-size:11px;letter-spacing:.08em;opacity:.55}
  @media (prefers-reduced-motion:reduce){.swgo *{animation:none!important}}`;
  if (!document.querySelector('link[href*="Caveat"]')) { const f = document.createElement('link'); f.rel = 'stylesheet'; f.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@700&display=swap'; document.head.appendChild(f); }
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const ov = document.createElement('div'); ov.className = 'swgo'; ov.setAttribute('role', 'status'); document.body.appendChild(ov);
  const copy = {
    animated: ['<div class="bk"><i></i></div>', 'opening the notebook…', 'ANIMATED PORTFOLIO'],
    reading:  ['<div class="ln"><i></i><i></i><i></i><i></i></div>', 'Switching to the reading version…', 'READING PORTFOLIO'],
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-switch]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault();
    const k = a.dataset.switch, [art, msg, tag] = copy[k];
    ov.className = 'swgo ' + k; ov.innerHTML = `<div class="in">${art}<p>${msg}</p><small>${tag}</small></div>`;
    requestAnimationFrame(() => ov.classList.add('on'));
    const quick = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => location.href = a.href, quick ? 150 : 1300);
  });
  /* coming back with the browser's back button: hide the screen again */
  addEventListener('pageshow', e => { if (e.persisted) ov.classList.remove('on'); });
})();
