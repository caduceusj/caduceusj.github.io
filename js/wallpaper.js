/* JoãoOS XP — desktop wallpaper: the Windows XP "Bliss" photo, or a plain color.
   The photo is requested only when the desktop is first shown, so the boot screen stays light. */
(function () {
  'use strict';
  const JOS = (window.JOS = window.JOS || {});

  const KINDS = ['xp', 'plain'];
  const PLAIN = '#3a6ea5';
  const SRC = 'assets/img/wallpaper.webp';

  const wp = {
    kinds: KINDS,
    current() {
      const k = JOS.store.get('wall', 'xp');
      return KINDS.indexOf(k) >= 0 ? k : 'xp'; // older saved choices (automatic, day, night…) fall back to XP
    },
    apply() {
      const img = document.getElementById('wallpaper'), desk = document.getElementById('desktop');
      if (!img || !desk) return;
      const kind = wp.current();
      if (kind === 'xp' && !img.getAttribute('src')) img.src = SRC;
      img.hidden = kind !== 'xp';
      desk.style.background = kind === 'plain' ? PLAIN : '';
      desk.dataset.wall = kind;
    },
  };
  JOS.wallpaper = wp;
})();
