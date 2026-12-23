(function() {
  const wrap = document.getElementById('live-board-wrap');
  const bar = document.getElementById('live-board-bar');
  const caret = document.getElementById('live-board-caret');
  const label = document.getElementById('live-board-label');
  const fsBtn = document.getElementById('btn-board-fs');

  let isOpen = false;
  let isFs = false;

  function syncUI() {
    wrap.classList.toggle('is-open', isOpen || isFs);
    wrap.classList.toggle('is-fullscreen', isFs);
    bar.setAttribute('aria-expanded', String(isOpen || isFs));
    if (isFs) {
      caret.textContent = '●';
      label.textContent = '互動配置畫板 — 橫向全螢幕編輯中（Esc 退出）';
      fsBtn.textContent = '退出全螢幕';
      const isPortrait = window.innerHeight > window.innerWidth && window.innerWidth <= 860;
      wrap.classList.toggle('is-force-landscape', isPortrait);
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      wrap.classList.remove('is-force-landscape');
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      fsBtn.textContent = '橫向全螢幕';
      if (isOpen) {
        caret.textContent = '▼';
        label.textContent = '收合互動配置畫板';
      } else {
        caret.textContent = '▶';
        label.textContent = '點此展開互動配置畫板（可拖曳桌子、均分對齊、切換並排）';
      }
    }
  }

  bar.addEventListener('click', (e) => {
    if (e.target.closest('#btn-board-fs') || isFs) return;
    isOpen = !isOpen;
    syncUI();
  });
  bar.addEventListener('keydown', (e) => {
    if (e.target.closest('#btn-board-fs') || isFs) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      isOpen = !isOpen;
      syncUI();
    }
  });

  fsBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    isFs = !isFs;
    if (isFs) {
      try {
        if (wrap.requestFullscreen) wrap.requestFullscreen().catch(() => {});
        if (screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {});
      } catch (_) {}
    } else {
      try {
        if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {});
      } catch (_) {}
    }
    syncUI();
  });

  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && isFs) {
      isFs = false;
      syncUI();
    }
  });

  window.addEventListener('resize', () => {
    if (isFs) {
      const isPortrait = window.innerHeight > window.innerWidth && window.innerWidth <= 860;
      wrap.classList.toggle('is-force-landscape', isPortrait);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isFs) {
      isFs = false;
      try { if (document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(() => {}); } catch (_) {}
      syncUI();
    }
  });
})();
