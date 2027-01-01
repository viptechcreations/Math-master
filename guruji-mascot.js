/* ==========================================================================
   Math Master — Realistic Animated Abhinay Sir ("Guruji") Character Engine
   Modular Setup: guruji-mascot.js
   Features:
   - Exact Reference Look: Voluminous textured hair, silver-rimmed glasses,
     trimmed beard, face mic, houndstooth blazer, black tee, sneakers
   - Live Cursor Eye-Tracking & Subtle Head Follow (returns to front when idle)
   - Calm Natural Human Idle (NO constant robotic waving — natural blink only)
   - Sitting Pose: Crossed legs (pair ke upar pair) + Free relaxed hands
   - Exam Desk Pose: Teacher on Office Chair & Wooden Desk (Cool Mind Mode)
   - Full Drag & Drop + Stand/Sit Toggle + Once-Only Update Bubble
   ========================================================================== */

(function () {
  const GURUJI_UPDATE_VERSION = 'v6_realistic_abhinay';
  const GURUJI_SEEN_KEY = 'math_master_guruji_update_seen';
  const GURUJI_LATEST_UPDATE = {
    badge: '🔥 NEW UPDATE',
    title: 'TSD Class 1 & 2 + 24h Offline Mode!',
    text: 'Time, Speed & Distance ke Notes, Tests, 45 PYQ DPPs aur 24-Hour Offline Mode live hain. Aap mujhe kahin bhi drag karke khada ya baitha sakte hain!'
  };

  let gurujiPosture = 'stand'; // 'stand' | 'sit'
  let gurujiMinimized = false;
  let gurujiUserDragged = false;
  let gurujiTalkTimer = null;
  let cursorIdleTimer = null;

  /* 1. Inject Clean Minimal CSS (Calm & Natural) */
  function injectMascotStyles() {
    if (document.getElementById('guruji-mascot-styles')) return;
    const style = document.createElement('style');
    style.id = 'guruji-mascot-styles';
    style.textContent = `
      @keyframes gNaturalBlink {
        0%, 93%, 100% { transform: scaleY(1); }
        96.5% { transform: scaleY(0.06); }
      }
      @keyframes gSubtleBreathe {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-1.2px); }
      }
      @keyframes gTalkMouth {
        0%, 100% { transform: scaleY(1); }
        50% { transform: scaleY(1.65); }
      }
      @keyframes gSteam {
        0% { transform: translateY(0px); opacity: 0.6; }
        100% { transform: translateY(-6px); opacity: 0; }
      }
      @keyframes gBubblePop {
        from { opacity: 0; transform: translateY(10px) scale(0.95); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }

      .g-torso-calm { animation: gSubtleBreathe 4.6s ease-in-out infinite; }
      .g-eye-blink { transform-origin: center; transform-box: fill-box; animation: gNaturalBlink 4.8s ease-in-out infinite; }
      .g-eye-pupil { transition: transform 0.12s ease-out; }
      .g-head-track { transform-origin: 60px 62px; transition: transform 0.22s ease-out; }
      .g-mouth { transform-origin: center; transform-box: fill-box; }
      .guruji-talking .g-mouth { animation: gTalkMouth 0.24s ease-in-out infinite; }
      .g-steam { animation: gSteam 2.4s ease-out infinite; }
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

  /* 2. Shared Realistic SVG Defs (Houndstooth Blazer Pattern, Skin, Hair, Glasses) */
  function getCommonDefs(uid) {
    return `
      <defs>
        <radialGradient id="gSkin_${uid}" cx="45%" cy="32%" r="65%">
          <stop offset="0%" stop-color="#ffe1c7"/>
          <stop offset="68%" stop-color="#f1bc92"/>
          <stop offset="100%" stop-color="#d89768"/>
        </radialGradient>
        <linearGradient id="gHair_${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#1e1b18"/>
          <stop offset="100%" stop-color="#0b0a09"/>
        </linearGradient>
        <linearGradient id="gLens_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.52"/>
          <stop offset="50%" stop-color="#e0e7ff" stop-opacity="0.16"/>
          <stop offset="100%" stop-color="#818cf8" stop-opacity="0.15"/>
        </linearGradient>
        <!-- Signature Black & White Houndstooth Blazer Pattern -->
        <pattern id="gBlazer_${uid}" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="#e2e8f0"/>
          <path d="M0 0 H3 V3 H0 Z M3 3 H6 V6 H3 Z" fill="#334155"/>
          <path d="M2 0 L4 2 L2 4 L0 2 Z" fill="#0f172a" opacity="0.65"/>
        </pattern>
        <linearGradient id="gDesk_${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#b45309"/>
          <stop offset="100%" stop-color="#78350f"/>
        </linearGradient>
      </defs>
    `;
  }

  /* 3. Realistic Front-Facing Abhinay Sir Head (Looks Straight Ahead & Tracks Cursor) */
  function getHeadSvg(uid) {
    return `
      <g class="g-head-track">
        <!-- Ears -->
        <ellipse cx="33" cy="48" rx="4.2" ry="7.2" fill="url(#gSkin_${uid})" stroke="#b87a52" stroke-width="0.8"/>
        <ellipse cx="87" cy="48" rx="4.2" ry="7.2" fill="url(#gSkin_${uid})" stroke="#b87a52" stroke-width="0.8"/>

        <!-- Face Base -->
        <rect x="35" y="18" width="50" height="58" rx="24" fill="url(#gSkin_${uid})"/>

        <!-- Voluminous Textured Abhinay Sir Hair (Matching Reference) -->
        <path d="M33.5 44 C31.5 31, 34 18, 43 12 C49 7, 61 6, 72 9 C81 12, 87 18, 87.5 31 C88 37, 87 42, 86 45 C84.5 36, 83 28, 79 24 C74 19, 67 19, 59 20 C50 21, 43 20, 39 26 C36 30, 34.5 37, 33.5 44 Z" fill="url(#gHair_${uid})"/>
        <!-- Textured Hair Strands & Volume -->
        <path d="M39 17 C46 9, 58 6, 71 9 C78 11, 83 15, 85 21 C77 16, 67 15, 56 17 C48 18, 43 19, 39 17 Z" fill="#0b0a09"/>
        <path d="M44 15 C52 10, 64 9, 75 13" fill="none" stroke="#3f3b37" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M49 19 C58 15, 68 15, 78 19" fill="none" stroke="#3f3b37" stroke-width="1.4" stroke-linecap="round"/>
        <!-- Tapered Sideburns -->
        <path d="M34.5 40 L36.5 52 L34.5 53 Z" fill="#1e1b18"/>
        <path d="M85.5 40 L83.5 52 L85.5 53 Z" fill="#1e1b18"/>

        <!-- Natural Eyebrows -->
        <path d="M42 38 Q48 35.5 54.5 37.8" fill="none" stroke="#1c1917" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M65.5 37.8 Q72 35.5 78 38" fill="none" stroke="#1c1917" stroke-width="2.4" stroke-linecap="round"/>

        <!-- Realistic Eyes (Looking Straight Forward + Live Cursor Tracking Pupils) -->
        <g class="g-eye-blink">
          <!-- Left Eye -->
          <ellipse cx="48.5" cy="45.5" rx="5.2" ry="3.8" fill="#ffffff" stroke="#334155" stroke-width="0.8"/>
          <g class="g-eye-pupil">
            <circle cx="48.5" cy="45.5" r="2.6" fill="#1e1b18"/>
            <circle cx="49.4" cy="44.5" r="0.9" fill="#ffffff"/>
          </g>
          <!-- Right Eye -->
          <ellipse cx="71.5" cy="45.5" rx="5.2" ry="3.8" fill="#ffffff" stroke="#334155" stroke-width="0.8"/>
          <g class="g-eye-pupil">
            <circle cx="71.5" cy="45.5" r="2.6" fill="#1e1b18"/>
            <circle cx="72.4" cy="44.5" r="0.9" fill="#ffffff"/>
          </g>
        </g>

        <!-- Silver-Rimmed Rectangular Spectacles (Exact Reference Style) -->
        <rect x="39.5" y="40.5" width="18" height="10.5" rx="3" fill="url(#gLens_${uid})" stroke="#475569" stroke-width="1.6"/>
        <rect x="62.5" y="40.5" width="18" height="10.5" rx="3" fill="url(#gLens_${uid})" stroke="#475569" stroke-width="1.6"/>
        <line x1="57.5" y1="45" x2="62.5" y2="45" stroke="#475569" stroke-width="1.6"/>
        <line x1="34" y1="45.5" x2="39.5" y2="44.5" stroke="#475569" stroke-width="1.4"/>
        <line x1="80.5" y1="44.5" x2="86" y2="45.5" stroke="#475569" stroke-width="1.4"/>

        <!-- Nose -->
        <path d="M60 45.5 Q61.8 52 58.8 54.5" fill="none" stroke="#c28258" stroke-width="1.7" stroke-linecap="round"/>

        <!-- Light Realistic Trimmed Beard & Stubble -->
        <path d="M36 53 C36.5 68, 46 76.5, 60 76.5 C74 76.5, 83.5 68, 84 53 C81.5 61, 75.5 65.5, 68 66.5 C65 61.5, 55 61.5, 52 66.5 C44.5 65.5, 38.5 61, 36 53 Z" fill="#272422" opacity="0.62"/>
        <!-- Mustache -->
        <path d="M51 59.5 Q60 56 69 59.5 Q60 61.5 51 59.5 Z" fill="#1e1b18" opacity="0.82"/>

        <!-- Calm Natural Smile (Animates Only When Speaking) -->
        <path class="g-mouth" d="M54 63.2 Q60 66.8 66 63.2" fill="none" stroke="#7c2d12" stroke-width="2" stroke-linecap="round"/>

        <!-- Signature Face Mic (From Right Ear to Cheek) -->
        <path d="M86 52 Q80 62 67 65" fill="none" stroke="#d4a373" stroke-width="1.3" stroke-linecap="round"/>
        <circle cx="66.5" cy="65.2" r="2" fill="#e9c496" stroke="#a67c52" stroke-width="0.6"/>
      </g>
    `;
  }

  /* 4. Build Character SVG for 3 Realistic Poses: 'stand' | 'sit' | 'desk' */
  function buildGurujiSvg(uid, pose) {
    const p = pose || 'stand';
    const defs = getCommonDefs(uid);

    /* POSE 3: EXAM MODE — TEACHER ON OFFICE CHAIR AT WOODEN DESK */
    if (p === 'desk') {
      return `
        <svg viewBox="0 0 160 130" class="w-full h-full overflow-visible drop-shadow-[0_6px_10px_rgba(79,70,229,0.16)]" xmlns="http://www.w3.org/2000/svg">
          ${defs}
          <!-- Office Chair Backrest -->
          <rect x="44" y="24" width="72" height="72" rx="14" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
          <rect x="50" y="30" width="60" height="60" rx="10" fill="#334155"/>
          <rect x="36" y="74" width="11" height="22" rx="4" fill="#0f172a"/>
          <rect x="113" y="74" width="11" height="22" rx="4" fill="#0f172a"/>

          <!-- Abhinay Sir Calmly Seated Behind Desk -->
          <g transform="translate(20, -2)" class="g-torso-calm">
            <!-- Houndstooth Blazer + Black Tee -->
            <path d="M32 90 C32 78, 44 74, 60 74 C76 74, 88 78, 88 90 L86 106 L34 106 Z" fill="url(#gBlazer_${uid})" stroke="#1e293b" stroke-width="1.2"/>
            <path d="M49 75 L71 75 L69 106 L51 106 Z" fill="#111827"/>
            <!-- Calm Free Arms Resting on Desk -->
            <path d="M35 88 C26 95, 29 104, 45 104" fill="none" stroke="url(#gBlazer_${uid})" stroke-width="10" stroke-linecap="round"/>
            <path d="M85 88 C94 95, 91 104, 75 104" fill="none" stroke="url(#gBlazer_${uid})" stroke-width="10" stroke-linecap="round"/>
            <circle cx="46" cy="104" r="5" fill="url(#gSkin_${uid})"/>
            <circle cx="74" cy="104" r="5" fill="url(#gSkin_${uid})"/>
            <!-- Neck + Head -->
            <rect x="53.5" y="67" width="13" height="10" rx="5" fill="#e2a87b"/>
            ${getHeadSvg(uid)}
          </g>

          <!-- Wooden Teacher Table / Desk -->
          <rect x="10" y="96" width="140" height="11" rx="4" fill="url(#gDesk_${uid})" stroke="#451a03" stroke-width="1.4"/>
          <rect x="18" y="107" width="124" height="17" rx="3" fill="#92400e" stroke="#451a03" stroke-width="1.2"/>
          <rect x="56" y="110" width="48" height="11" rx="3" fill="#1e1b4b"/>
          <text x="80" y="118" text-anchor="middle" fill="#fbbf24" font-size="6.8" font-weight="900" font-family="Inter, sans-serif">GURUJI</text>

          <!-- Open Register & Pen -->
          <polygon points="48,96 76,90 108,96 80,102" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>
          <line x1="76" y1="90" x2="80" y2="102" stroke="#94a3b8" stroke-width="1"/>
          <line x1="100" y1="92" x2="112" y2="97" stroke="#4f46e5" stroke-width="2.2" stroke-linecap="round"/>

          <!-- Coffee Mug -->
          <rect x="122" y="84" width="12" height="12" rx="2.5" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.1"/>
          <path d="M134 87 C138 87, 138 93, 134 93" fill="none" stroke="#cbd5e1" stroke-width="1.5"/>
          <path class="g-steam" d="M126 82 Q125 78 127 75" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-linecap="round"/>
          <path class="g-steam" d="M130 82 Q131 78 129 75" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-linecap="round"/>
        </svg>
      `;
    }

    /* POSE 2: SITTING RELAXED — LEGS CROSSED (PAIR KE UPAR PAIR) + FREE HANDS */
    if (p === 'sit') {
      return `
        <svg viewBox="0 0 120 164" class="w-full h-full overflow-visible drop-shadow-[0_10px_14px_rgba(15,23,42,0.18)]" xmlns="http://www.w3.org/2000/svg">
          ${defs}
          <!-- Ground Shadow -->
          <ellipse cx="60" cy="156" rx="34" ry="6" fill="#1e1b4b" opacity="0.22"/>

          <!-- Sleek Armchair -->
          <rect x="28" y="60" width="64" height="54" rx="12" fill="#1e293b" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="33" y="65" width="54" height="44" rx="9" fill="#334155"/>
          <!-- Chair Seat & Legs -->
          <rect x="24" y="109" width="72" height="9" rx="4.5" fill="#0f172a"/>
          <line x1="33" y1="118" x2="30" y2="154" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
          <line x1="87" y1="118" x2="90" y2="154" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>
          <line x1="32" y1="138" x2="88" y2="138" stroke="#475569" stroke-width="2.2"/>
          <!-- Chair Armrests -->
          <rect x="22" y="96" width="10" height="16" rx="4" fill="#0f172a"/>
          <rect x="88" y="96" width="10" height="16" rx="4" fill="#0f172a"/>

          <g class="g-torso-calm">
            <!-- Base Supporting Leg (Right Leg Down) -->
            <path d="M56 112 L68 112 L71 148 L59 148 Z" fill="#111827"/>
            <!-- Supporting Sneaker -->
            <path d="M58 148 Q65 144 77 149 Q78 154 66 154 L58 153 Z" fill="#0f172a"/>
            <path d="M58 152 L77 152 L76 155 L58 155 Z" fill="#ffffff"/>

            <!-- Crossed Top Leg (Left Leg Crossed Over Right Knee — Pair Ke Upar Pair!) -->
            <path d="M40 112 Q56 106 72 118 L86 138 L76 144 L61 124 Q48 122 39 118 Z" fill="#1f2937" stroke="#0f172a" stroke-width="1"/>
            <!-- Crossed Sneaker -->
            <path d="M77 141 Q84 138 93 144 Q93 149 82 149 L76 146 Z" fill="#0f172a"/>
            <path d="M76 145 L92 147 L91 150 L76 148 Z" fill="#ffffff"/>

            <!-- Houndstooth Blazer Torso + Black T-Shirt -->
            <path d="M32 88 C32 77, 44 74, 60 74 C76 74, 88 77, 88 88 L85 113 C85 116, 35 116, 35 113 Z" fill="url(#gBlazer_${uid})" stroke="#1e293b" stroke-width="1.2"/>
            <path d="M49 75 L71 75 L69 113 L51 113 Z" fill="#111827"/>
            <!-- Blazer Lapels -->
            <path d="M49 75 L42 90 L51 98 Z" fill="#cbd5e1" stroke="#334155" stroke-width="0.9"/>
            <path d="M71 75 L78 90 L69 98 Z" fill="#cbd5e1" stroke="#334155" stroke-width="0.9"/>

            <!-- Both Arms Completely Free & Relaxed on Armrests / Lap (No Constant Waving) -->
            <path d="M34 86 C26 92, 26 101, 34 103" fill="none" stroke="url(#gBlazer_${uid})" stroke-width="9.5" stroke-linecap="round"/>
            <circle cx="35" cy="103" r="5" fill="url(#gSkin_${uid})"/>

            <path d="M86 86 C94 92, 94 101, 86 103" fill="none" stroke="url(#gBlazer_${uid})" stroke-width="9.5" stroke-linecap="round"/>
            <!-- Black Smartwatch on Wrist -->
            <rect x="84" y="99" width="5" height="6" rx="1.5" fill="#0f172a"/>
            <circle cx="84" cy="103" r="5" fill="url(#gSkin_${uid})"/>

            <!-- Neck + Front-Facing Realistic Head -->
            <rect x="53.5" y="67" width="13" height="10" rx="5" fill="#e2a87b"/>
            ${getHeadSvg(uid)}
          </g>
        </svg>
      `;
    }

    /* POSE 1: STANDING NATURAL (EYES TRACK CURSOR, CALM HUMAN POSTURE) */
    return `
      <svg viewBox="0 0 120 164" class="w-full h-full overflow-visible drop-shadow-[0_10px_14px_rgba(15,23,42,0.18)]" xmlns="http://www.w3.org/2000/svg">
        ${defs}
        <!-- Ground Shadow -->
        <ellipse cx="60" cy="156" rx="30" ry="5.5" fill="#1e1b4b" opacity="0.22"/>

        <g class="g-torso-calm">
          <!-- Black Trousers -->
          <path d="M40 112 L59 112 L56 148 L43 148 Z" fill="#111827"/>
          <path d="M61 112 L80 112 L77 148 L64 148 Z" fill="#111827"/>
          <!-- Black & White Sneakers -->
          <path d="M36 151 Q43 145 56 149 L56 154 L36 154 Z" fill="#0f172a"/>
          <rect x="36" y="153" width="20" height="3" rx="1.5" fill="#ffffff"/>
          <path d="M64 149 Q77 145 84 151 L84 154 L64 154 Z" fill="#0f172a"/>
          <rect x="64" y="153" width="20" height="3" rx="1.5" fill="#ffffff"/>

          <!-- Houndstooth Blazer Torso + Black Crew-Neck T-Shirt -->
          <path d="M32 88 C32 77, 44 74, 60 74 C76 74, 88 77, 88 88 L85 116 C85 119, 35 119, 35 116 Z" fill="url(#gBlazer_${uid})" stroke="#1e293b" stroke-width="1.2"/>
          <path d="M49 75 L71 75 L69 116 L51 116 Z" fill="#111827"/>
          <!-- Blazer Lapels -->
          <path d="M49 75 L42 91 L51 100 Z" fill="#cbd5e1" stroke="#334155" stroke-width="0.9"/>
          <path d="M71 75 L78 91 L69 100 Z" fill="#cbd5e1" stroke="#334155" stroke-width="0.9"/>

          <!-- Left Arm Relaxed Holding "ABHINAY MATH" Book -->
          <path d="M33 87 C24 95, 24 109, 32 115" fill="none" stroke="url(#gBlazer_${uid})" stroke-width="10" stroke-linecap="round"/>
          <!-- ABHINAY MATH Book -->
          <g transform="translate(15, 97) rotate(-10)">
            <rect x="0" y="0" width="22" height="27" rx="3" fill="#111827" stroke="#334155" stroke-width="1.1"/>
            <text x="11" y="11" text-anchor="middle" fill="#ffffff" font-size="4.2" font-weight="800" font-family="Inter, sans-serif">ABHINAY</text>
            <text x="11" y="18.5" text-anchor="middle" fill="#facc15" font-size="5.6" font-weight="900" font-family="Inter, sans-serif">MATH</text>
            <line x1="5" y1="21" x2="17" y2="21" stroke="#facc15" stroke-width="1.1" stroke-linecap="round"/>
          </g>
          <circle cx="33" cy="116" r="5.2" fill="url(#gSkin_${uid})"/>

          <!-- Right Arm Free & Natural at Side (No Constant Moving) -->
          <path d="M87 87 C95 96, 95 110, 91 119" fill="none" stroke="url(#gBlazer_${uid})" stroke-width="10" stroke-linecap="round"/>
          <!-- Smartwatch -->
          <rect x="88" y="113" width="6" height="4.5" rx="1.2" fill="#0f172a"/>
          <circle cx="91" cy="121" r="5.2" fill="url(#gSkin_${uid})"/>

          <!-- Neck + Front-Facing Cursor-Tracking Head -->
          <rect x="53.5" y="67" width="13" height="10" rx="5" fill="#e2a87b"/>
          ${getHeadSvg(uid)}
        </g>
      </svg>
    `;
  }

  /* 5. Live Cursor Tracking (Eyes + Subtle Head Follow When Standing) */
  function setupCursorTracking() {
    window.addEventListener('mousemove', (e) => {
      if (gurujiMinimized) return;
      const mainSlot = document.getElementById('gurujiMainSlot');
      if (!mainSlot || gurujiPosture !== 'stand') return;

      const rect = mainSlot.getBoundingClientRect();
      if (!rect.width) return;
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.3;

      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const angle = Math.atan2(dy, dx);
      const dist = Math.min(1, Math.hypot(dx, dy) / 260);

      const px = Math.cos(angle) * 2.1 * dist;
      const py = Math.sin(angle) * 1.4 * dist;
      const headTilt = Math.max(-4, Math.min(4, (dx / 180) * 3.5));

      mainSlot.querySelectorAll('.g-eye-pupil').forEach(el => {
        el.style.transform = `translate(${px.toFixed(2)}px, ${py.toFixed(2)}px)`;
      });
      const head = mainSlot.querySelector('.g-head-track');
      if (head) head.style.transform = `rotate(${headTilt.toFixed(2)}deg)`;

      // Return to looking straight ahead naturally when cursor stops moving
      clearTimeout(cursorIdleTimer);
      cursorIdleTimer = setTimeout(() => {
        mainSlot.querySelectorAll('.g-eye-pupil').forEach(el => {
          el.style.transform = 'translate(0px, 0px)';
        });
        const h = mainSlot.querySelector('.g-head-track');
        if (h) h.style.transform = 'rotate(0deg)';
      }, 2400);
    }, { passive: true });
  }

  /* 6. Posture, Tab Positioning, Drag & Drop, and Once-Only Update */
  function renderMainGurujiPose() {
    const slot = document.getElementById('gurujiMainSlot');
    const btn = document.getElementById('gurujiPostureBtn');
    if (!slot) return;
    slot.dataset.pose = gurujiPosture;
    slot.innerHTML = buildGurujiSvg('main_' + gurujiPosture, gurujiPosture);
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
    document.querySelectorAll('.guruji-slot').forEach((slot, idx) => {
      const pose = slot.dataset.pose || 'stand';
      slot.innerHTML = buildGurujiSvg('g' + idx, pose);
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

  // Expose global hooks for index.html
  window.initGurujiMascots = initGurujiMascots;
  window.showGurujiUpdateOnce = showGurujiUpdateOnce;
  window.openGurujiBubble = openGurujiBubble;
  window.closeGurujiBubble = closeGurujiBubble;
  window.toggleGurujiPosture = toggleGurujiPosture;
  window.toggleGurujiMinimize = toggleGurujiMinimize;
  window.positionGurujiForTab = positionGurujiForTab;
  window.setGurujiCompanionVisibility = setGurujiCompanionVisibility;
})();
