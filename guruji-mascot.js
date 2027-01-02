/* ==========================================================================
   Math Master — Option 1: Looping Video + HD Fallback ("Guruji") Engine
   Drop-in file: guruji-mascot.js
   ========================================================================== */

(function () {
  const GURUJI_UPDATE_VERSION = 'v11_video_loop_abhinay';
  const GURUJI_SEEN_KEY = 'math_master_guruji_update_seen';
  const GURUJI_LATEST_UPDATE = {
    badge: '🔥 NEW UPDATE',
    title: 'TSD Class 1 & 2 + 24h Offline Mode!',
    text: 'Time, Speed & Distance ke Notes, Tests, 45 PYQ DPPs aur 24-Hour Offline Mode live hain. Aap mujhe kahin bhi drag karke khada ya baitha sakte hain!'
  };

  const POSE_ASSETS = {
    stand: { video: 'guruji-stand.mp4', webp: 'guruji-stand.webp' },
    sit:   { video: 'guruji-sit.mp4',   webp: 'guruji-sit.webp'   },
    desk:  { video: 'guruji-desk.mp4',  webp: 'guruji-desk.webp'  }
  };

  let gurujiPosture = 'stand'; // 'stand' | 'sit'
  let gurujiMinimized = false;
  let gurujiUserDragged = false;
  let gurujiTalkTimer = null;
  let cursorIdleTimer = null;

  function injectMascotStyles() {
    if (document.getElementById('guruji-mascot-styles')) return;
    const style = document.createElement('style');
    style.id = 'guruji-mascot-styles';
    style.textContent = `
      @keyframes gCalmBreathe {
        0%, 100% { transform: translateY(0px) scaleY(1); }
        50% { transform: translateY(-1.5px) scaleY(1.007); }
      }
      @keyframes gTalkPulse {
        0%, 100% { transform: translateY(0px) scale(1); }
        50% { transform: translateY(-2px) scale(1.02); }
      }
      @keyframes gBubblePop {
        from { opacity: 0; transform: translateY(10px) scale(0.95); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }

      .g-3d-stage {
        perspective: 750px;
        width: 100%;
        height: 100%;
        display: flex;
        align-items: flex-end;
        justify-content: center;
      }
      .g-3d-card {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        transform-style: preserve-3d;
        transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
        will-change: transform;
      }
      .g-loop-video {
        width: 100%;
        height: 100%;
        object-fit: contain;
        object-position: bottom center;
        mix-blend-mode: multiply;
        border-radius: 12px;
        user-select: none;
        pointer-events: none;
      }
      .g-hd-img {
        width: 100%;
        height: 100%;
        object-fit: contain;
        object-position: bottom center;
        transform-origin: bottom center;
        animation: gCalmBreathe 4.6s ease-in-out infinite;
        image-rendering: -webkit-optimize-contrast;
        user-select: none;
        pointer-events: none;
      }
      .guruji-talking .g-hd-img,
      .guruji-talking .g-loop-video {
        animation: gTalkPulse 0.55s ease-in-out infinite;
      }
      .guruji-bubble-anim { animation: gBubblePop 0.26s cubic-bezier(0.16, 1, 0.3, 1) both; }

      #gurujiCompanion {
        transition: left 0.4s cubic-bezier(0.22, 1, 0.36, 1), top 0.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease;
        touch-action: none;
      }
      #gurujiCompanion.guruji-dragging {
        transition: none !important;
        cursor: grabbing !important;
      }
      #gurujiAvatarWrap {
        cursor: grab;
        transition: transform 0.2s ease;
      }
      #gurujiAvatarWrap:hover {
        transform: translateY(-2px);
      }
      #gurujiCompanion.guruji-dragging #gurujiAvatarWrap {
        cursor: grabbing;
        transform: scale(1.04);
      }
    `;
    document.head.appendChild(style);
  }

  function buildImgFallbackHtml(pose) {
    const asset = POSE_ASSETS[pose] || POSE_ASSETS.stand;
    const shadow = pose === 'desk'
      ? 'drop-shadow-[0_6px_10px_rgba(79,70,229,0.16)]'
      : 'drop-shadow-[0_10px_16px_rgba(15,23,42,0.22)]';
    return `
      <img
        src="./images/${asset.webp}"
        alt="Abhinay Sir"
        draggable="false"
        onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='./${asset.webp}';}"
        class="g-hd-img ${shadow}"
      />
    `;
  }

  function buildGurujiHtml(pose) {
    const p = (pose === 'sit' || pose === 'desk') ? pose : 'stand';
    const asset = POSE_ASSETS[p];

    return `
      <div class="g-3d-stage">
        <div class="g-3d-card" data-pose="${p}">
          <video
            class="g-loop-video"
            src="./images/${asset.video}"
            autoplay
            loop
            muted
            playsinline
            preload="auto"
            onerror="window.__gurujiVideoFallback(this, '${p}')"
          ></video>
        </div>
      </div>
    `;
  }

  window.__gurujiVideoFallback = function (videoEl, pose) {
    const asset = POSE_ASSETS[pose] || POSE_ASSETS.stand;
    if (!videoEl.dataset.fb) {
      videoEl.dataset.fb = '1';
      videoEl.src = `./${asset.video}`;
      videoEl.load();
      return;
    }
    const card = videoEl.parentElement;
    if (card) {
      card.innerHTML = buildImgFallbackHtml(pose);
    }
  };

  function setupCursorTracking() {
    window.addEventListener('mousemove', (e) => {
      if (gurujiMinimized) return;
      const mainSlot = document.getElementById('gurujiMainSlot');
      if (!mainSlot || gurujiPosture !== 'stand') return;

      const card = mainSlot.querySelector('.g-3d-card');
      if (!card) return;

      const rect = mainSlot.getBoundingClientRect();
      if (!rect.width) return;
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.35;

      const dx = (e.clientX - cx) / 240;
      const dy = (e.clientY - cy) / 240;
      const rotY = Math.max(-10, Math.min(10, dx * 9));
      const rotX = Math.max(-6, Math.min(6, -dy * 5));

      card.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;

      clearTimeout(cursorIdleTimer);
      cursorIdleTimer = setTimeout(() => {
        const c = mainSlot.querySelector('.g-3d-card');
        if (c) c.style.transform = 'rotateX(0deg) rotateY(0deg)';
      }, 2200);
    }, { passive: true });
  }

  function renderMainGurujiPose() {
    const slot = document.getElementById('gurujiMainSlot');
    const btn = document.getElementById('gurujiPostureBtn');
    if (!slot) return;
    slot.dataset.pose = gurujiPosture;
    slot.innerHTML = buildGurujiHtml(gurujiPosture);
    if (btn) {
      btn.textContent = gurujiPosture === 'stand' ? '🪑' : '🧍';
      btn.title = gurujiPosture === 'stand' ? 'Baitha dein (Crossed-Leg Sit)' : 'Khada karein (Stand)';
    }
  }

  function toggleGurujiPosture() {
    gurujiPosture = gurujiPosture === 'stand' ? 'sit' : 'stand';
    renderMainGurujiPose();
    if (typeof window.showToast === 'function') {
      window.showToast(gurujiPosture === 'sit' ? '🪑 Guruji aaram se baith gaye!' : '🧍 Guruji khade ho gaye!', 'success');
    }
  }

  function alignGurujiBubbleSide() {
    const comp = document.getElementById('gurujiCompanion');
    const tail = document.getElementById('gurujiBubbleTail');
    if (!comp) return;
    const rect = comp.getBoundingClientRect();
    const onLeftHalf = (rect.left + rect.width / 2) < (window.innerWidth / 2);
    comp.classList.toggle('items-start', onLeftHalf);
    comp.classList.toggle('items-end', !onLeftHalf);
    if (tail) {
      tail.style.left = onLeftHalf ? '28px' : 'auto';
      tail.style.right = onLeftHalf ? 'auto' : '32px';
    }
  }

  function positionGurujiForTab(tab) {
    if (gurujiUserDragged || gurujiMinimized) return;
    const comp = document.getElementById('gurujiCompanion');
    if (!comp) return;
    const isMobile = window.innerWidth < 768;
    const w = comp.offsetWidth || 120;
    const h = comp.offsetHeight || 120;
    const bottomOffset = isMobile ? 86 : 22;
    const rightX = Math.max(12, window.innerWidth - w - 14);
    const leftX = 12;

    if (tab === 'pyq') {
      gurujiPosture = 'sit';
      comp.style.left = `${leftX}px`;
      comp.style.top = `${Math.max(76, window.innerHeight - h - bottomOffset)}px`;
    } else if (tab === 'dpp') {
      gurujiPosture = 'stand';
      comp.style.left = `${rightX}px`;
      comp.style.top = `${Math.max(76, window.innerHeight - h - bottomOffset - 24)}px`;
    } else if (tab === 'saved') {
      gurujiPosture = 'sit';
      comp.style.left = `${leftX}px`;
      comp.style.top = `${Math.max(76, window.innerHeight - h - bottomOffset - 14)}px`;
    } else {
      gurujiPosture = 'stand';
      comp.style.left = `${rightX}px`;
      comp.style.top = `${Math.max(76, window.innerHeight - h - bottomOffset)}px`;
    }
    comp.style.right = 'auto';
    comp.style.bottom = 'auto';
    renderMainGurujiPose();
    alignGurujiBubbleSide();
  }

  function setupGurujiDrag() {
    const comp = document.getElementById('gurujiCompanion');
    const handle = document.getElementById('gurujiAvatarWrap');
    if (!comp || !handle) return;

    let startX = 0, startY = 0, origLeft = 0, origTop = 0, dragging = false, moved = false;

    const onDown = (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      const pt = e.touches ? e.touches[0] : e;
      const rect = comp.getBoundingClientRect();
      startX = pt.clientX;
      startY = pt.clientY;
      origLeft = rect.left;
      origTop = rect.top;
      dragging = true;
      moved = false;
      comp.style.left = `${origLeft}px`;
      comp.style.top = `${origTop}px`;
      comp.style.right = 'auto';
      comp.style.bottom = 'auto';
      comp.classList.add('guruji-dragging');
    };

    const onMove = (e) => {
      if (!dragging) return;
      const pt = e.touches ? e.touches[0] : e;
      const dx = pt.clientX - startX;
      const dy = pt.clientY - startY;
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved = true;
      if (!moved) return;
      if (e.cancelable) e.preventDefault();
      const maxLeft = Math.max(8, window.innerWidth - comp.offsetWidth - 8);
      const maxTop = Math.max(68, window.innerHeight - comp.offsetHeight - 8);
      comp.style.left = `${Math.max(8, Math.min(maxLeft, origLeft + dx))}px`;
      comp.style.top = `${Math.max(68, Math.min(maxTop, origTop + dy))}px`;
    };

    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      comp.classList.remove('guruji-dragging');
      if (moved) {
        gurujiUserDragged = true;
        alignGurujiBubbleSide();
      } else {
        onGurujiTap();
      }
    };

    handle.addEventListener('mousedown', onDown);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    handle.addEventListener('touchstart', onDown, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: false });
    window.addEventListener('touchend', onUp);
  }

  function openGurujiBubble() {
    const bubble = document.getElementById('gurujiBubble');
    const dot = document.getElementById('gurujiUnreadDot');
    const mainSlot = document.getElementById('gurujiMainSlot');
    const badge = document.getElementById('gurujiBubbleBadge');
    const title = document.getElementById('gurujiBubbleTitle');
    const text = document.getElementById('gurujiBubbleText');
    if (badge) badge.textContent = GURUJI_LATEST_UPDATE.badge;
    if (title) title.textContent = GURUJI_LATEST_UPDATE.title;
    if (text) text.textContent = GURUJI_LATEST_UPDATE.text;
    if (gurujiMinimized) toggleGurujiMinimize();
    alignGurujiBubbleSide();
    if (bubble) {
      bubble.classList.remove('hidden');
      bubble.classList.remove('guruji-bubble-anim');
      void bubble.offsetWidth;
      bubble.classList.add('guruji-bubble-anim');
    }
    if (dot) dot.classList.add('hidden');
    if (mainSlot) {
      mainSlot.classList.add('guruji-talking');
      clearTimeout(gurujiTalkTimer);
      gurujiTalkTimer = setTimeout(() => mainSlot.classList.remove('guruji-talking'), 2000);
    }
  }

  function closeGurujiBubble() {
    const bubble = document.getElementById('gurujiBubble');
    const mainSlot = document.getElementById('gurujiMainSlot');
    if (bubble) bubble.classList.add('hidden');
    if (mainSlot) mainSlot.classList.remove('guruji-talking');
  }

  function onGurujiTap() {
    const bubble = document.getElementById('gurujiBubble');
    if (bubble && !bubble.classList.contains('hidden')) closeGurujiBubble();
    else openGurujiBubble();
  }

  function showGurujiUpdateOnce() {
    if (localStorage.getItem(GURUJI_SEEN_KEY) === GURUJI_UPDATE_VERSION) return;
    localStorage.setItem(GURUJI_SEEN_KEY, GURUJI_UPDATE_VERSION);
    openGurujiBubble();
  }

  function toggleGurujiMinimize() {
    gurujiMinimized = !gurujiMinimized;
    const avatarWrap = document.getElementById('gurujiAvatarWrap');
    const ctrlCol = document.getElementById('gurujiControlsCol');
    const miniPill = document.getElementById('gurujiMiniPill');
    if (gurujiMinimized) {
      closeGurujiBubble();
      avatarWrap.classList.add('hidden');
      ctrlCol.classList.add('hidden');
      miniPill.classList.remove('hidden');
      miniPill.classList.add('inline-flex');
    } else {
      avatarWrap.classList.remove('hidden');
      ctrlCol.classList.remove('hidden');
      miniPill.classList.add('hidden');
      miniPill.classList.remove('inline-flex');
    }
  }

  function setGurujiCompanionVisibility(visible) {
    const comp = document.getElementById('gurujiCompanion');
    if (comp) comp.classList.toggle('hidden', !visible);
  }

  function initGurujiMascots() {
    injectMascotStyles();
    document.querySelectorAll('.guruji-slot').forEach((slot) => {
      const pose = slot.dataset.pose || 'stand';
      slot.innerHTML = buildGurujiHtml(pose);
      if (slot.dataset.talk === 'true') slot.classList.add('guruji-talking');
    });
    renderMainGurujiPose();
    setupGurujiDrag();
    setupCursorTracking();
    positionGurujiForTab('home');

    const seen = localStorage.getItem(GURUJI_SEEN_KEY) === GURUJI_UPDATE_VERSION;
    const dot = document.getElementById('gurujiUnreadDot');
    if (dot) dot.classList.toggle('hidden', seen);
  }

  window.initGurujiMascots = initGurujiMascots;
  window.showGurujiUpdateOnce = showGurujiUpdateOnce;
  window.openGurujiBubble = openGurujiBubble;
  window.closeGurujiBubble = closeGurujiBubble;
  window.toggleGurujiPosture = toggleGurujiPosture;
  window.toggleGurujiMinimize = toggleGurujiMinimize;
  window.positionGurujiForTab = positionGurujiForTab;
  window.setGurujiCompanionVisibility = setGurujiCompanionVisibility;
})();
