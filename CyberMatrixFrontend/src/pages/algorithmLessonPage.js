const shield = `<i class="ph ph-shield-check brand-icon" aria-hidden="true"></i>`;
const brand = `<a class="brand" href="../index.html" aria-label="ShifrLab bosh sahifasi"><span class="brand-mark">${shield}</span><span>SHIFR<span class="brand-light">LAB</span></span></a>`;

document.body.innerHTML = `
  <header class="site-header wrap">
    ${brand}
    <nav class="main-nav" aria-label="Asosiy navigatsiya"><a href="../index.html">Bosh sahifa</a><a aria-current="page" href="../algorithmLibrary.html">Akademiya</a><a href="../ctfRoom.html">CTF xona</a></nav>
    <a class="header-link" href="../algorithmLibrary.html">Barcha darslar <i class="ph ph-arrow-up-right" aria-hidden="true"></i></a>
    <button class="theme-toggle" id="theme-toggle" type="button" role="switch" aria-label="Ko‘rinish rejimi" aria-checked="false" title="Ko‘rinish rejimi: Kunduz"><span class="theme-switch-track" aria-hidden="true"><span class="theme-switch-thumb"><i class="ph ph-sun theme-icon theme-icon-day"></i><i class="ph ph-moon theme-icon theme-icon-night"></i></span></span><span id="theme-label">Kunduz</span></button>
  </header>
  <main><div id="algorithm-content"></div></main>
  <footer class="site-footer wrap">${brand}<p>Bilim — eng yaxshi kalit.</p><span class="footer-note">O‘QUV LOYIHASI · 2026</span></footer>
`;

await import('../app/academyApp.js');