(function () {
  const root = document.documentElement;
  const toggle = document.getElementById('language-toggle');
  const menuToggle = document.getElementById('menu-toggle');
  const siteHeader = document.querySelector('.site-header');
  const navLinks = document.querySelector('.nav-links');
  const englishNodes = document.querySelectorAll('.lang-en');
  const chineseNodes = document.querySelectorAll('.lang-zh');

  function applyLanguage(language, persist) {
    const isChinese = language === 'zh';
    root.dataset.lang = isChinese ? 'zh' : 'en';
    root.lang = isChinese ? 'zh-CN' : 'en';

    englishNodes.forEach((node) => { node.hidden = isChinese; });
    chineseNodes.forEach((node) => { node.hidden = !isChinese; });

    toggle.textContent = isChinese ? 'EN' : '中文';
    toggle.setAttribute('aria-label', isChinese ? 'Switch to English' : '切换至中文');
    toggle.setAttribute('aria-pressed', String(isChinese));

    document.title = isChinese ? '梅一樊 Yifan Mei' : 'Yifan Mei 梅一樊';

    if (persist) {
      try { localStorage.setItem('yifan-homepage-language', isChinese ? 'zh' : 'en'); } catch (_) {}
    }
  }

  const initialLanguage = root.dataset.lang === 'zh' ? 'zh' : 'en';
  applyLanguage(initialLanguage, false);
  toggle.addEventListener('click', () => applyLanguage(root.dataset.lang === 'zh' ? 'en' : 'zh', true));

  const orbit = document.querySelector('.orbit');
  const motionButton = document.querySelector('.motion-toggle');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function setMotion(playing) {
    if (playing && !orbit.hasAttribute('src')) orbit.src = orbit.dataset.src;
    orbit.hidden = !playing;
    motionButton.classList.toggle('playing', playing);
    motionButton.querySelector('.lang-en').textContent = playing ? 'Pause animation' : 'Play animation';
    motionButton.querySelector('.lang-zh').textContent = playing ? '暂停动画' : '播放动画';
  }

  orbit.addEventListener('error', () => {
    orbit.hidden = true;
    motionButton.hidden = true;
  });
  motionButton.hidden = false;
  motionButton.addEventListener('click', () => setMotion(orbit.hidden));
  reducedMotion.addEventListener('change', () => setMotion(!reducedMotion.matches));
  setMotion(!reducedMotion.matches);

  function closeMenu() {
    siteHeader.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  }

  menuToggle.addEventListener('click', () => {
    const willOpen = !siteHeader.classList.contains('menu-open');
    siteHeader.classList.toggle('menu-open', willOpen);
    menuToggle.setAttribute('aria-expanded', String(willOpen));
    menuToggle.setAttribute('aria-label', willOpen ? 'Close navigation' : 'Open navigation');
  });
  navLinks.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });
})();
