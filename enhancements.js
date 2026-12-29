/* ==========================================================================
   CREATIVE ENHANCEMENTS FOR M. LOKPRASAD (poort3.vercel.app)
   Keeps exact original design, portrait.jpg, glitch effect & pixel divider.
   ========================================================================== */

(function () {
  const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  function showToast(msg) {
    let t = document.getElementById("lp-toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "lp-toast";
      document.body.appendChild(t);
    }
    t.textContent = `>>> ${msg}`;
    t.classList.add("is-shown");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove("is-shown"), 2200);
  }

  ready(() => {
    /* 1. Brutalist Scroll Progress Bar */
    const bar = document.createElement("div");
    bar.id = "scroll-progress-bar";
    document.body.appendChild(bar);

    const updateProgress = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = h > 0 ? `${Math.min(100, (window.scrollY / h) * 100)}%` : "0%";
    };
    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    /* 2. Live Pulse Dot + Mysuru IST Clock inside Hero Badge */
    const heroBadge = document.querySelector(".hero-badge");
    if (heroBadge) {
      const firstLine = heroBadge.firstElementChild;
      if (firstLine && firstLine.textContent.includes("ALL SYSTEMS GO")) {
        firstLine.innerHTML = `<span class="live-pulse-dot"></span>ALL SYSTEMS GO`;
      }
      const clockDiv = document.createElement("div");
      clockDiv.id = "live-ist-clock";
      clockDiv.style.color = "#121212";
      clockDiv.style.fontWeight = "800";
      heroBadge.appendChild(clockDiv);
      const tick = () => {
        try {
          const str = new Date().toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata", hour12: false });
          clockDiv.textContent = `IST: ${str}`;
        } catch (_) {}
      };
      tick();
      setInterval(tick, 1000);
    }

    /* 3. Magnetic Tilt & Specular Sheen on Hero Portrait Card + Click-to-Replay Glitch */
    const heroCard = document.querySelector(".hero-card-container");
    const heroBg = document.querySelector(".hero-card-bg");
    if (heroCard && !REDUCED) {
      heroCard.addEventListener("mousemove", (e) => {
        const r = heroCard.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        heroCard.style.setProperty("--mx", `${x * 100}%`);
        heroCard.style.setProperty("--my", `${y * 100}%`);
        const rx = (0.5 - y) * 9;
        const ry = (x - 0.5) * 11;
        heroCard.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      });
      heroCard.addEventListener("mouseleave", () => {
        heroCard.style.transform = "";
      });
    }
    if (heroCard && heroBg) {
      heroCard.addEventListener("click", () => {
        heroBg.classList.remove("glitching");
        void heroBg.offsetWidth; // reflow to restart CSS keyframe
        heroBg.classList.add("glitching");
        showToast("SIGNAL RE-SYNCED // PORTRAIT ACTIVE");
      });
    }

    /* 4. Subtle 3D Tilt Hover on Focus Cards & Deployment Cards */
    if (!REDUCED) {
      document.querySelectorAll(".focus-card, .deploy-card").forEach((card) => {
        card.addEventListener("mousemove", (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `perspective(800px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-3px)`;
        });
        card.addEventListener("mouseleave", () => {
          card.style.transform = "";
        });
      });
    }

    /* 5. Hacker-Terminal Character Scramble on // Section Tags */
    const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_-";
    function scrambleText(el) {
      if (REDUCED || el.dataset.scrambled) return;
      el.dataset.scrambled = "1";
      const target = el.textContent;
      let frame = 0;
      const total = 18;
      const id = setInterval(() => {
        frame++;
        const resolved = Math.floor((frame / total) * target.length);
        let out = "";
        for (let i = 0; i < target.length; i++) {
          const ch = target[i];
          if (i < resolved || ch === " " || ch === "/") out += ch;
          else out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
        el.textContent = out;
        if (frame >= total) {
          el.textContent = target;
          clearInterval(id);
        }
      }, 28);
    }

    const tagObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          scrambleText(en.target);
          tagObserver.unobserve(en.target);
        }
      });
    }, { threshold: 0.4 });
    document.querySelectorAll(".hero-tag, .section-tag").forEach((el) => tagObserver.observe(el));

    /* 6. Interactive Project Case Study Modal for Deploy Cards */
    const PROJECT_INFO = [
      {
        tag: "// KUDOS.CO",
        title: "Kudos Platform",
        img: "assets/kudos_platform.png",
        desc: "A high-density dark-mode SaaS analytics dashboard engineered for clear visual scanning across revenue ($48,290.50), active users (14,102), conversion velocity, acquisition channels, and real-time activity logs.",
        tags: ["SAAS", "WEB DESIGN", "DATA ARCHITECTURE", "DASHBOARD UI"],
        href: "https://github.com/lokprasad007"
      },
      {
        tag: "// AEROSOUND.DEV",
        title: "Aerosound App",
        img: "assets/aerosound_app.png",
        desc: "A minimal mobile audio experience built around fluid topographic renders that visualize acoustic depth and spatial motion with zero visual clutter.",
        tags: ["MOBILE UX", "AUDIO DESIGN", "TOPOGRAPHY RENDER", "CREATIVE DEV"],
        href: "https://github.com/lokprasad007"
      }
    ];

    const backdrop = document.createElement("div");
    backdrop.className = "lp-modal-backdrop";
    backdrop.id = "lp-project-modal";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.innerHTML = `
      <div class="lp-modal-box">
        <div class="lp-modal-header">
          <div>
            <div class="lp-modal-tag" id="lp-m-tag"></div>
            <h3 class="lp-modal-title" id="lp-m-title"></h3>
          </div>
          <button type="button" class="lp-modal-close" id="lp-m-close">CLOSE [ESC]</button>
        </div>
        <div class="lp-modal-img-wrap">
          <img id="lp-m-img" src="" alt="">
        </div>
        <div class="lp-modal-body">
          <p class="lp-modal-desc" id="lp-m-desc"></p>
          <div class="lp-modal-tags" id="lp-m-tags"></div>
          <div class="lp-modal-actions">
            <a class="lp-modal-btn" id="lp-m-link" href="https://github.com/lokprasad007" target="_blank" rel="noopener">View on GitHub ↗</a>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(backdrop);

    const closeModal = () => backdrop.classList.remove("is-open");
    backdrop.querySelector("#lp-m-close").addEventListener("click", closeModal);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    document.querySelectorAll(".deploy-card").forEach((card, idx) => {
      const info = PROJECT_INFO[idx];
      if (!info) return;
      card.addEventListener("click", () => {
        backdrop.querySelector("#lp-m-tag").textContent = info.tag;
        backdrop.querySelector("#lp-m-title").textContent = info.title;
        const img = backdrop.querySelector("#lp-m-img");
        img.src = info.img;
        img.alt = info.title;
        backdrop.querySelector("#lp-m-desc").textContent = info.desc;
        backdrop.querySelector("#lp-m-link").href = info.href;
        backdrop.querySelector("#lp-m-tags").innerHTML = info.tags
          .map((t) => `<span class="lp-modal-chip">${t}</span>`)
          .join("");
        backdrop.classList.add("is-open");
      });
    });

    /* 7. Scroll-Spy Highlight for Nav Links */
    const navLinks = Array.from(document.querySelectorAll("header nav a[href^='#']"));
    const sections = navLinks
      .map((a) => ({ a, sec: document.querySelector(a.getAttribute("href")) }))
      .filter((x) => x.sec);

    if (sections.length) {
      const spy = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            navLinks.forEach((l) => l.classList.remove("is-active"));
            const hit = sections.find((x) => x.sec === en.target);
            if (hit) hit.a.classList.add("is-active");
          }
        });
      }, { threshold: 0.35 });
      sections.forEach((x) => spy.observe(x.sec));
    }

    /* 8. One-click Copy Email Feedback on mailto link in directory tree */
    document.querySelectorAll('a[href="mailto:loke25529@gmail.com"]').forEach((link) => {
      if (link.textContent.trim().includes("@")) {
        link.addEventListener("click", async (e) => {
          try {
            await navigator.clipboard.writeText("loke25529@gmail.com");
            showToast("COPIED: loke25529@gmail.com");
          } catch (_) {}
        });
      }
    });

    /* 9. Fix #blog nav click to show terminal toast cleanly */
    const blogLink = document.querySelector('header nav a[href="#blog"]');
    if (blogLink) {
      blogLink.addEventListener("click", (e) => {
        e.preventDefault();
        const nl = document.getElementById("contact");
        if (nl) nl.scrollIntoView({ behavior: "smooth" });
        showToast("TRANSMISSION LOG COMING SOON — SIGN UP BELOW");
      });
    }

    /* 10. Interactive Footer Stickers */
    const stickerMsgs = [
      "BUILT WITH PASSION // VVCE MYSURU",
      "DATA ENGINEER IN TRAINING",
      "CLEAN CODE & SYSTEMS THINKING",
      "ALWAYS SHIPPING // V2.0.26"
    ];
    document.querySelectorAll(".sticker-card").forEach((st, i) => {
      st.addEventListener("click", () => {
        showToast(stickerMsgs[i % stickerMsgs.length]);
      });
    });

    /* 11. Floating Scroll Percentage Telemetry Pill (Click to scroll to top) */
    const pill = document.createElement("button");
    pill.type = "button";
    pill.id = "lp-scroll-pill";
    pill.title = "Back to top";
    pill.textContent = "SYS 00% ↑";
    document.body.appendChild(pill);
    pill.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

    const syncPill = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? Math.min(100, Math.round((window.scrollY / h) * 100)) : 0;
      pill.textContent = `SYS ${String(pct).padStart(2, "0")}% ↑`;
      pill.classList.toggle("is-visible", window.scrollY > 180);
    };
    window.addEventListener("scroll", syncPill, { passive: true });
    syncPill();

    /* 12. Magnetic Pull on Primary / Nav / Form Buttons */
    if (!REDUCED) {
      document.querySelectorAll(".btn-primary, .btn-secondary, .btn-nav, .footer-submit-btn").forEach((btn) => {
        btn.addEventListener("mousemove", (e) => {
          const r = btn.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) * 0.2;
          const dy = (e.clientY - (r.top + r.height / 2)) * 0.25;
          btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
        });
        btn.addEventListener("mouseleave", () => {
          btn.style.transform = "";
        });
      });
    }

    /* 13. Trailing Brutalist Cursor Reticle (Desktop Pointer Only) */
    const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!REDUCED && isFinePointer) {
      const cursor = document.createElement("div");
      cursor.id = "lp-cursor";
      document.body.appendChild(cursor);
      let cx = 0, cy = 0, tx = 0, ty = 0;

      document.addEventListener("mousemove", (e) => {
        tx = e.clientX;
        ty = e.clientY;
        cursor.classList.add("is-active");
      }, { passive: true });
      document.addEventListener("mouseleave", () => cursor.classList.remove("is-active"));

      document.addEventListener("mouseover", (e) => {
        if (e.target.closest("a, button, .deploy-card, .focus-card, .hero-card-container, .sticker-card")) {
          cursor.classList.add("is-hovering");
        } else {
          cursor.classList.remove("is-hovering");
        }
      });

      const loop = () => {
        cx += (tx - cx) * 0.22;
        cy += (ty - cy) * 0.22;
        cursor.style.left = `${cx}px`;
        cursor.style.top = `${cy}px`;
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }

    /* 14. Click Shockwave Square Burst */
    if (!REDUCED) {
      document.addEventListener("click", (e) => {
        const ring = document.createElement("div");
        ring.className = "lp-burst-ring";
        ring.style.left = `${e.clientX}px`;
        ring.style.top = `${e.clientY}px`;
        document.body.appendChild(ring);
        setTimeout(() => ring.remove(), 450);
      });
    }

    /* 15. Interactive Floating Pixel Sparkles on Footer Pixel Divider Hover */
    const divider = document.querySelector(".pixel-divider");
    if (divider && !REDUCED) {
      let lastSpawn = 0;
      divider.addEventListener("mousemove", (e) => {
        const now = performance.now();
        if (now - lastSpawn < 55) return;
        lastSpawn = now;
        const px = document.createElement("div");
        px.className = "lp-spark-pixel";
        px.style.left = `${e.clientX + (Math.random() - 0.5) * 20}px`;
        px.style.top = `${e.clientY}px`;
        px.style.setProperty("--dx", `${Math.round((Math.random() - 0.5) * 44)}px`);
        px.style.setProperty("--dy", `${Math.round(-36 - Math.random() * 44)}px`);
        document.body.appendChild(px);
        setTimeout(() => px.remove(), 780);
      });
    }

    /* 16. Super Mario-Inspired '?' Mystery Block, Coin Counter & 8-Bit SFX */
    let coins = 0;
    let score = 0;
    let sfxEnabled = false;
    let audioCtx = null;

    function playTone(type) {
      if (!sfxEnabled) return;
      try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "square";
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        gain.gain.setValueAtTime(0.06, now);

        if (type === "coin") {
          osc.frequency.setValueAtTime(987.77, now);
          osc.frequency.setValueAtTime(1318.51, now + 0.075);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
          osc.start(now);
          osc.stop(now + 0.29);
        } else if (type === "jump") {
          osc.frequency.setValueAtTime(280, now);
          osc.frequency.exponentialRampToValueAtTime(640, now + 0.14);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
          osc.start(now);
          osc.stop(now + 0.19);
        } else if (type === "1up") {
          const notes = [659, 784, 1319, 1047, 1175, 1568];
          notes.forEach((f, idx) => osc.frequency.setValueAtTime(f, now + idx * 0.06));
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.46);
          osc.start(now);
          osc.stop(now + 0.48);
        }
      } catch (_) {}
    }

    function spawnCoinAt(x, y, label) {
      const coin = document.createElement("div");
      coin.className = "lp-coin-pop";
      coin.style.left = `${x}px`;
      coin.style.top = `${y}px`;
      document.body.appendChild(coin);
      setTimeout(() => coin.remove(), 700);

      const floatTxt = document.createElement("div");
      floatTxt.className = "lp-score-float";
      floatTxt.textContent = label || "+100";
      floatTxt.style.left = `${x}px`;
      floatTxt.style.top = `${y - 16}px`;
      document.body.appendChild(floatTxt);
      setTimeout(() => floatTxt.remove(), 800);
    }

    const hud = document.createElement("div");
    hud.id = "lp-mario-hud";
    hud.innerHTML = `
      <button type="button" id="lp-q-block" title="Hit the '?' block!" aria-label="Hit mystery block for coin">?</button>
      <span id="lp-coin-count">×00</span>
      <span id="lp-score-count">0000</span>
      <button type="button" id="lp-sfx-btn" title="Toggle retro 8-bit sound">SFX</button>
    `;
    document.body.appendChild(hud);

    const qBlock = hud.querySelector("#lp-q-block");
    const coinEl = hud.querySelector("#lp-coin-count");
    const scoreEl = hud.querySelector("#lp-score-count");
    const sfxBtn = hud.querySelector("#lp-sfx-btn");

    const POWER_UPS = [
      "COIN COLLECTED // +100",
      "POWER-UP: PYTHON EFFICIENCY +10",
      "STAR MODE: DATA PIPELINE BOOST",
      "1-UP: READY FOR NEXT BUILD!",
      "SUPER MUSHROOM: FOCUS MAXED"
    ];

    function hitBlock(customX, customY) {
      coins++;
      const bonus = coins % 5 === 0 ? 500 : 100;
      score += bonus;
      coinEl.textContent = `×${String(coins).padStart(2, "0")}`;
      scoreEl.textContent = String(score).padStart(4, "0");

      qBlock.classList.remove("is-bumping");
      void qBlock.offsetWidth;
      qBlock.classList.add("is-bumping");

      const r = qBlock.getBoundingClientRect();
      spawnCoinAt(customX ?? r.left + r.width / 2, customY ?? r.top, coins % 5 === 0 ? "1-UP!" : `+${bonus}`);
      playTone(coins % 5 === 0 ? "1up" : "coin");
      showToast(POWER_UPS[(coins - 1) % POWER_UPS.length]);
    }

    qBlock.addEventListener("click", (e) => {
      e.stopPropagation();
      hitBlock();
    });

    sfxBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      sfxEnabled = !sfxEnabled;
      sfxBtn.classList.toggle("is-on", sfxEnabled);
      sfxBtn.textContent = sfxEnabled ? "SFX ON" : "SFX";
      if (sfxEnabled) playTone("coin");
      showToast(sfxEnabled ? "8-BIT AUDIO: ENABLED" : "8-BIT AUDIO: MUTED");
    });

    /* 17. Upgraded Super Mario Stage on the Footer Pixel Divider */
    if (divider && !REDUCED) {
      // Drifting Pixel Clouds
      [
        { cls: "lp-pixel-cloud", top: "6px" },
        { cls: "lp-pixel-cloud cloud-b", top: "34px" }
      ].forEach((c) => {
        const cloud = document.createElement("div");
        cloud.className = c.cls;
        cloud.style.top = c.top;
        cloud.innerHTML = `
          <svg viewBox="0 0 18 8" width="64" height="28" shape-rendering="crispEdges">
            <rect x="4" y="1" width="8" height="2" fill="#FFFFFF" stroke="#121212" stroke-width="0.6"/>
            <rect x="1" y="3" width="15" height="4" fill="#FFFFFF" stroke="#121212" stroke-width="0.6"/>
            <rect x="2" y="4" width="13" height="2" fill="#FFFFFF"/>
          </svg>
        `;
        divider.appendChild(cloud);
      });

      // Floating Stage '?' Block
      const stageBlock = document.createElement("button");
      stageBlock.type = "button";
      stageBlock.id = "lp-stage-block";
      stageBlock.title = "Jump & bump!";
      stageBlock.textContent = "?";
      divider.appendChild(stageBlock);

      const bumpStageBlock = () => {
        stageBlock.classList.remove("is-bumping");
        void stageBlock.offsetWidth;
        stageBlock.classList.add("is-bumping");
        const br = stageBlock.getBoundingClientRect();
        hitBlock(br.left + br.width / 2, br.top);
      };
      stageBlock.addEventListener("click", (e) => {
        e.stopPropagation();
        bumpStageBlock();
      });

      // Classic Pixel Warp Pipe (Yellow/Charcoal twist)
      const pipe = document.createElement("div");
      pipe.id = "lp-stage-pipe";
      pipe.title = "Warp to top!";
      pipe.innerHTML = `
        <svg viewBox="0 0 12 14" width="44" height="52" shape-rendering="crispEdges">
          <rect x="0" y="0" width="12" height="4" fill="#FFDE00" stroke="#121212" stroke-width="0.8"/>
          <rect x="2" y="1" width="2" height="2" fill="#FFF3A1"/>
          <rect x="1.5" y="4" width="9" height="10" fill="#121212"/>
          <rect x="2.5" y="4" width="7" height="10" fill="#FFDE00"/>
          <rect x="3.5" y="4" width="1.6" height="10" fill="#FFF3A1"/>
        </svg>
      `;
      pipe.addEventListener("click", (e) => {
        e.stopPropagation();
        playTone("1up");
        showToast("WARP PIPE -> BACK TO TOP!");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      divider.appendChild(pipe);

      // Pixel Hero Runner with Upright Speech Bubble ("HELLO!")
      const runner = document.createElement("div");
      runner.id = "lp-runner";
      runner.title = "Click Mario to jump!";
      runner.innerHTML = `
        <div id="lp-mario-bubble">HELLO! 👋</div>
        <div id="lp-runner-sprite">
          <svg viewBox="0 0 12 14" width="32" height="36" shape-rendering="crispEdges">
            <rect x="3" y="0" width="6" height="2" fill="#FFDE00"/>
            <rect x="2" y="2" width="9" height="1" fill="#FFDE00"/>
            <rect x="3" y="3" width="6" height="3" fill="#F5D0B0"/>
            <rect x="7" y="4" width="1" height="1" fill="#121212"/>
            <rect x="2" y="3" width="1" height="2" fill="#121212"/>
            <rect x="6" y="5" width="3" height="1" fill="#121212"/>
            <rect x="2" y="6" width="8" height="4" fill="#121212"/>
            <rect x="4" y="6" width="4" height="3" fill="#FFDE00"/>
            <rect x="1" y="7" width="1" height="2" fill="#F5D0B0"/>
            <rect x="10" y="7" width="1" height="2" fill="#F5D0B0"/>
            <rect x="2" y="10" width="3" height="2" fill="#FFDE00"/>
            <rect x="7" y="10" width="3" height="2" fill="#FFDE00"/>
            <rect x="1" y="12" width="4" height="2" fill="#121212"/>
            <rect x="7" y="12" width="4" height="2" fill="#121212"/>
          </svg>
        </div>
      `;
      divider.appendChild(runner);

      const sprite = runner.querySelector("#lp-runner-sprite");
      const bubble = runner.querySelector("#lp-mario-bubble");
      const GREETINGS = ["HELLO! 👋", "IT'S-A ME!", "LET'S BUILD!", "CLICK ME!", "VVCE MYSURU!"];
      let gIdx = 0;
      setInterval(() => {
        gIdx = (gIdx + 1) % GREETINGS.length;
        bubble.textContent = GREETINGS[gIdx];
      }, 2800);

      let rx = 24;
      let dir = 1;
      let lastAutoBump = 0;

      const triggerJump = (silent) => {
        runner.classList.remove("is-jumping");
        void runner.offsetWidth;
        runner.classList.add("is-jumping");
        if (!silent) {
          playTone("jump");
          const rr = runner.getBoundingClientRect();
          hitBlock(rr.left + rr.width / 2, rr.top);
        }
      };

      const runLoop = (now) => {
        const divW = divider.clientWidth || window.innerWidth;
        const maxX = Math.max(100, divW - 108);
        rx += dir * 1.45;
        if (rx >= maxX) { rx = maxX; dir = -1; }
        if (rx <= 14) { rx = 14; dir = 1; }
        runner.style.left = `${rx.toFixed(1)}px`;
        sprite.style.transform = dir === -1 ? "scaleX(-1)" : "scaleX(1)";

        // Auto-hop cleanly beneath the floating '?' block every few seconds
        const midX = divW / 2 - 16;
        if (Math.abs(rx - midX) < 3 && now - lastAutoBump > 3500) {
          lastAutoBump = now;
          triggerJump(true);
          setTimeout(() => {
            stageBlock.classList.remove("is-bumping");
            void stageBlock.offsetWidth;
            stageBlock.classList.add("is-bumping");
          }, 160);
        }

        requestAnimationFrame(runLoop);
      };
      requestAnimationFrame(runLoop);

      runner.addEventListener("click", (e) => {
        e.stopPropagation();
        triggerJump(false);
        bubble.textContent = "WOOHOO! ★";
      });

      // Fun shortcut when not typing in inputs
      document.addEventListener("keydown", (e) => {
        const tag = (e.target && e.target.tagName) || "";
        if (e.code === "KeyC" && tag !== "INPUT" && tag !== "TEXTAREA") {
          hitBlock();
        }
      });
    }

    /* 19. Contact Me Modal -> Delivers directly to loke25529@gmail.com */
    const TARGET_EMAIL = "loke25529@gmail.com";
    const contactBackdrop = document.createElement("div");
    contactBackdrop.className = "lp-modal-backdrop";
    contactBackdrop.id = "lp-contact-modal";
    contactBackdrop.setAttribute("role", "dialog");
    contactBackdrop.setAttribute("aria-modal", "true");
    contactBackdrop.innerHTML = `
      <div class="lp-modal-box">
        <div class="lp-modal-header">
          <div>
            <div class="lp-modal-tag">// DIRECT TRANSMISSION → GMAIL</div>
            <h3 class="lp-modal-title">Contact M. Lokprasad</h3>
          </div>
          <button type="button" class="lp-modal-close" id="lp-c-close">CLOSE [ESC]</button>
        </div>
        <div class="lp-modal-body">
          <p class="lp-modal-desc">Send a message directly to <strong>${TARGET_EMAIL}</strong>. I’ll get back to you as soon as possible.</p>
          <form class="lp-contact-form" id="lp-contact-form" novalidate>
            <div class="lp-field">
              <label for="lp-c-name">Your Name</label>
              <input class="lp-input" id="lp-c-name" name="name" type="text" placeholder="e.g. Rohan Sharma" required>
            </div>
            <div class="lp-field">
              <label for="lp-c-email">Your Email</label>
              <input class="lp-input" id="lp-c-email" name="email" type="email" placeholder="you@gmail.com" required>
            </div>
            <div class="lp-field">
              <label for="lp-c-msg">Message</label>
              <textarea class="lp-input lp-textarea" id="lp-c-msg" name="message" placeholder="Write your message, project idea, or collaboration request..." required></textarea>
            </div>
            <div class="lp-contact-status" id="lp-c-status"></div>
            <div class="lp-modal-actions" style="justify-content: space-between; align-items: center;">
              <a class="lp-modal-btn-secondary" id="lp-c-mailto" href="mailto:${TARGET_EMAIL}?subject=Hello%20Lokprasad">Open in Gmail ↗</a>
              <button type="submit" class="lp-modal-btn" id="lp-c-send" style="cursor:pointer;">Send Message →</button>
            </div>
          </form>
        </div>
      </div>
    `;
    document.body.appendChild(contactBackdrop);

    const openContact = () => contactBackdrop.classList.add("is-open");
    const closeContact = () => contactBackdrop.classList.remove("is-open");

    const openContactBtn = document.getElementById("open-contact-modal");
    if (openContactBtn) {
      openContactBtn.addEventListener("click", (e) => {
        e.preventDefault();
        openContact();
      });
    }

    contactBackdrop.querySelector("#lp-c-close").addEventListener("click", closeContact);
    contactBackdrop.addEventListener("click", (e) => {
      if (e.target === contactBackdrop) closeContact();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeContact();
    });

    const cForm = contactBackdrop.querySelector("#lp-contact-form");
    const cName = contactBackdrop.querySelector("#lp-c-name");
    const cEmail = contactBackdrop.querySelector("#lp-c-email");
    const cMsg = contactBackdrop.querySelector("#lp-c-msg");
    const cStatus = contactBackdrop.querySelector("#lp-c-status");
    const cSend = contactBackdrop.querySelector("#lp-c-send");
    const cMailto = contactBackdrop.querySelector("#lp-c-mailto");

    const updateMailto = () => {
      const subj = encodeURIComponent(`Portfolio Message from ${cName.value.trim() || "Visitor"}`);
      const body = encodeURIComponent(`Name: ${cName.value.trim()}\nEmail: ${cEmail.value.trim()}\n\n${cMsg.value.trim()}`);
      cMailto.href = `mailto:${TARGET_EMAIL}?subject=${subj}&body=${body}`;
    };
    [cName, cEmail, cMsg].forEach((el) => el.addEventListener("input", updateMailto));

    cForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = cName.value.trim();
      const email = cEmail.value.trim();
      const message = cMsg.value.trim();

      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
        cStatus.className = "lp-contact-status is-err";
        cStatus.textContent = ">>> Please enter your name, a valid email, and a message.";
        return;
      }

      cSend.disabled = true;
      cSend.textContent = "Sending...";
      cStatus.className = "lp-contact-status";
      cStatus.textContent = ">>> TRANSMITTING TO GMAIL...";

      try {
        const res = await fetch(`https://formsubmit.co/ajax/${TARGET_EMAIL}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _subject: `New Portfolio Message from ${name}`,
            _template: "table"
          })
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && (data.success === "true" || data.success === true || res.status === 200)) {
          cStatus.className = "lp-contact-status is-ok";
          cStatus.textContent = ">>> MESSAGE SENT! Check inbox at loke25529@gmail.com.";
          showToast("MESSAGE SENT TO GMAIL!");
          cForm.reset();
          updateMailto();
        } else {
          throw new Error(data.message || "Delivery failed");
        }
      } catch (err) {
        cStatus.className = "lp-contact-status is-err";
        cStatus.textContent = ">>> Couldn’t send automatically—click 'Open in Gmail ↗' to send directly.";
      } finally {
        cSend.disabled = false;
        cSend.textContent = "Send Message →";
      }
    });

    /* 20. Full-Screen Box-Free Indian-Language Welcome Intro + Hero Greeting */
    const INDIAN_GREETINGS = [
      { word: "ನಮಸ್ಕಾರ", lang: "KANNADA" },
      { word: "Hello", lang: "ENGLISH" },
      { word: "नमस्ते", lang: "HINDI" },
      { word: "வணக்கம்", lang: "TAMIL" },
      { word: "నమస్కారం", lang: "TELUGU" },
      { word: "നമസ്കാരം", lang: "MALAYALAM" },
      { word: "নমস্কার", lang: "BENGALI" },
      { word: "નમસ્તે", lang: "GUJARATI" },
      { word: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ", lang: "PUNJABI" },
      { word: "नमस्कार", lang: "MARATHI" }
    ];

    if (!REDUCED) {
      const splash = document.createElement("div");
      splash.id = "lp-intro-splash";
      splash.innerHTML = `
        <div id="lp-intro-word">ನಮಸ್ಕಾರ</div>
        <div id="lp-intro-lang">KANNADA</div>
        <div id="lp-intro-skip">[ Click or press any key to skip ]</div>
      `;
      document.body.appendChild(splash);

      const sWord = splash.querySelector("#lp-intro-word");
      const sLang = splash.querySelector("#lp-intro-lang");
      let sIdx = 0;
      let closed = false;

      const dismissSplash = () => {
        if (closed) return;
        closed = true;
        clearInterval(sTimer);
        splash.classList.add("is-leaving");
        setTimeout(() => splash.remove(), 700);
      };

      const sTimer = setInterval(() => {
        sIdx++;
        if (sIdx >= 6) {
          dismissSplash();
          return;
        }
        sWord.classList.add("is-swapping");
        setTimeout(() => {
          sWord.textContent = INDIAN_GREETINGS[sIdx].word;
          sLang.textContent = INDIAN_GREETINGS[sIdx].lang;
          sWord.classList.remove("is-swapping");
        }, 160);
      }, 480);

      splash.addEventListener("click", dismissSplash);
      document.addEventListener("keydown", dismissSplash, { once: true });
    }

    // Subtle Box-Free Rotating Indian-Language Greeting beside // VERSION 2.0.24
    const heroTag = document.querySelector(".hero-tag");
    if (heroTag) {
      const hiBadge = document.createElement("span");
      hiBadge.id = "lp-hi-badge";
      hiBadge.innerHTML = `<span class="lp-hi-word">ನಮಸ್ಕಾರ</span><span class="lp-hi-lang">KANNADA</span>`;
      heroTag.insertAdjacentElement("afterend", hiBadge);

      const hiWord = hiBadge.querySelector(".lp-hi-word");
      const hiLang = hiBadge.querySelector(".lp-hi-lang");
      let hiIdx = 0;

      if (!REDUCED) {
        setInterval(() => {
          hiBadge.classList.add("is-fading");
          setTimeout(() => {
            hiIdx = (hiIdx + 1) % INDIAN_GREETINGS.length;
            hiWord.textContent = INDIAN_GREETINGS[hiIdx].word;
            hiLang.textContent = INDIAN_GREETINGS[hiIdx].lang;
            hiBadge.classList.remove("is-fading");
          }, 320);
        }, 2200);
      }
    }

    /* 21. Save Portfolio PDF button */
    const printBtn = document.getElementById("lp-print-resume");
    if (printBtn) {
      printBtn.addEventListener("click", () => {
        showToast("OPENING PRINT / SAVE AS PDF...");
        setTimeout(() => window.print(), 250);
      });
    }

    /* 22. Tilt hover on Skills & Certification cards + Click Toast */
    document.querySelectorAll(".lp-info-card, .lp-cert-card").forEach((card) => {
      if (!REDUCED) {
        card.addEventListener("mousemove", (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform = `perspective(800px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-3px)`;
        });
        card.addEventListener("mouseleave", () => {
          card.style.transform = "";
        });
      }
    });

    document.querySelectorAll(".lp-cert-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        const title = card.querySelector("h3")?.textContent || "Credential";
        showToast(`OPENING ${title.toUpperCase()}...`);
        const link = card.querySelector("a.lp-cert-link");
        if (link) window.open(link.href, "_blank", "noopener");
      });
    });

    /* 23. 3D-Shaded Walking Desktop Companion (LP-BOT) */
    const WATER_KEY = "lp_bot_water_count_v1";
    const todayStr = new Date().toISOString().slice(0, 10);
    let waterCount = 0;
    try {
      const saved = JSON.parse(localStorage.getItem(WATER_KEY) || "{}");
      if (saved.date === todayStr) waterCount = saved.count || 0;
    } catch (_) {}

    const comp = document.createElement("div");
    comp.id = "lp-companion";
    comp.innerHTML = `
      <div id="lp-bot-bubble" class="is-hidden" role="status" aria-live="polite">
        <div class="lp-bot-head">
          <span>LP-BOT // 3D BUDDY</span>
          <button type="button" class="lp-bot-close" id="lp-bot-close" title="Minimize">×</button>
        </div>
        <div class="lp-bot-text" id="lp-bot-text">Hey! Drink some water! 💧</div>
        <div class="lp-bot-actions">
          <button type="button" class="lp-bot-btn primary" id="lp-bot-water">💧 Drank!</button>
          <button type="button" class="lp-bot-btn" id="lp-bot-snooze">Snooze</button>
          <button type="button" class="lp-bot-btn" id="lp-bot-walk">Pause</button>
          <button type="button" class="lp-bot-btn" id="lp-bot-next">Tip ↻</button>
        </div>
        <div class="lp-bot-meta">
          <span id="lp-bot-count">Today: ${waterCount} 💧</span>
          <span>Drag me!</span>
        </div>
      </div>
      <div id="lp-bot-sprite" title="LP-Bot 3D: Click to chat or drag anywhere!">
        <span id="lp-bot-zzz">Zzz</span>
        <canvas id="lp-bot-canvas" aria-label="3D walking desktop companion"></canvas>
      </div>
    `;
    document.body.appendChild(comp);

    const botBubble = comp.querySelector("#lp-bot-bubble");
    const botText = comp.querySelector("#lp-bot-text");
    const botSprite = comp.querySelector("#lp-bot-sprite");
    const botCount = comp.querySelector("#lp-bot-count");
    const botWalkBtn = comp.querySelector("#lp-bot-walk");
    const bCanvas = comp.querySelector("#lp-bot-canvas");
    const bCtx = bCanvas.getContext("2d");

    const BW = 86, BH = 102;
    const bDpr = Math.min(window.devicePixelRatio || 1, 2);
    bCanvas.width = BW * bDpr;
    bCanvas.height = BH * bDpr;
    bCtx.setTransform(bDpr, 0, 0, bDpr, 0, 0);

    const BOT_LINES = [
      "Hey! Quick check—drink some water! 💧",
      "I walk across your screen! Drag me anywhere ✨",
      "Tip: Check out the AWS Workshop cert!",
      "Psst... hit the ? block bottom-right!",
      "Need a Data Engineer? Click 'Contact Me' ↑"
    ];
    let bIdx = 0;
    let snoozeTimer = null;
    let walking = !REDUCED;
    let sleeping = false;
    let botX = 96;
    let botDir = 1; // 1 = right, -1 = left
    let botYaw = 0.45;
    let targetYaw = 0.45;
    let botSpin = 0;
    let jumpVel = 0;
    let jumpY = 0;
    let waveT = 0;
    let pauseTimer = 0;
    let manuallyPlaced = false;
    let cursorX = window.innerWidth / 2;
    let cursorY = window.innerHeight / 2;
    let walkPhase = 0;
    let blinkTimer = 0;
    let lastBotT = performance.now();

    document.addEventListener("mousemove", (e) => {
      cursorX = e.clientX;
      cursorY = e.clientY;
    }, { passive: true });

    const showBubble = (msg) => {
      sleeping = false;
      comp.classList.remove("is-sleeping");
      botSprite.classList.remove("is-sleeping");
      if (msg) botText.textContent = msg;
      botBubble.classList.remove("is-hidden");
    };

    const burstDrops = (emoji) => {
      const r = botSprite.getBoundingClientRect();
      for (let i = 0; i < 4; i++) {
        const d = document.createElement("div");
        d.className = "lp-drop-pop";
        d.textContent = emoji;
        d.style.left = `${r.left + r.width / 2 + (Math.random() - 0.5) * 28}px`;
        d.style.top = `${r.top + 8}px`;
        d.style.setProperty("--dx", `${Math.round((Math.random() - 0.5) * 44)}px`);
        d.style.setProperty("--dy", `${Math.round(-36 - Math.random() * 34)}px`);
        document.body.appendChild(d);
        setTimeout(() => d.remove(), 840);
      }
    };

    const triggerBotJump = (spin = false) => {
      if (jumpY < 2) jumpVel = 220;
      waveT = 1.2;
      if (spin) botSpin = Math.PI * 2;
    };

    /* Minimal Blinn-Phong 3D Box Renderer for LP-BOT */
    const bSub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
    const bCross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const bDot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const bNorm = (a) => {
      const l = Math.hypot(a[0], a[1], a[2]) || 1;
      return [a[0] / l, a[1] / l, a[2] / l];
    };
    const bRotX = (p, a) => { const c = Math.cos(a), s = Math.sin(a); return [p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c]; };
    const bRotY = (p, a) => { const c = Math.cos(a), s = Math.sin(a); return [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c]; };
    const bAdd = (p, t) => [p[0] + t[0], p[1] + t[1], p[2] + t[2]];
    const bLight = bNorm([0.5, 0.72, 0.65]);

    function make3DBox(w, h, d, color, pivotFn) {
      const hw = w / 2, hh = h / 2, hd = d / 2;
      const verts = [
        [-hw, -hh,  hd], [ hw, -hh,  hd], [ hw,  hh,  hd], [-hw,  hh,  hd],
        [-hw, -hh, -hd], [ hw, -hh, -hd], [ hw,  hh, -hd], [-hw,  hh, -hd]
      ].map(pivotFn);
      const faces = [
        [0, 1, 2, 3], [5, 4, 7, 6], [4, 0, 3, 7],
        [1, 5, 6, 2], [3, 2, 6, 7], [4, 5, 1, 0]
      ];
      return { verts, faces, color };
    }

    function renderBot3D(now) {
      const dt = Math.min(0.05, (now - lastBotT) / 1000);
      lastBotT = now;

      // Update jump & spin physics
      if (jumpY > 0 || jumpVel !== 0) {
        jumpY += jumpVel * dt;
        jumpVel -= 760 * dt;
        if (jumpY <= 0) { jumpY = 0; jumpVel = 0; }
      }
      if (botSpin > 0.02) botSpin *= 0.86; else botSpin = 0;
      if (waveT > 0) waveT = Math.max(0, waveT - dt);

      // Autonomous walking across the bottom desktop edge
      const minX = 18;
      const maxX = Math.max(120, window.innerWidth - 150);
      if (walking && !sleeping && !dragging && !manuallyPlaced) {
        if (pauseTimer > 0) {
          pauseTimer -= dt;
          targetYaw = 0; // face viewer during pause
        } else {
          botX += botDir * dt * 42;
          walkPhase += dt * 7.8;
          targetYaw = botDir > 0 ? 0.52 : -0.52;
          if (botX >= maxX) {
            botX = maxX;
            botDir = -1;
            pauseTimer = 1.8;
          } else if (botX <= minX) {
            botX = minX;
            botDir = 1;
            pauseTimer = 1.8;
          }
        }
        comp.style.left = `${botX.toFixed(1)}px`;
        comp.classList.toggle("is-right-edge", botX > window.innerWidth - 260);
      } else {
        targetYaw = sleeping ? 0.15 : 0;
        if (walking && !sleeping) walkPhase += dt * 2.2;
      }

      botYaw += (targetYaw - botYaw) * 0.1;
      blinkTimer += dt;
      const isBlink = sleeping || (blinkTimer % 4.2 > 4.02);

      const swing = (walking && !sleeping && pauseTimer <= 0 && !manuallyPlaced)
        ? Math.sin(walkPhase) * 0.62
        : 0;
      const bob = (walking && !sleeping && pauseTimer <= 0 && !manuallyPlaced)
        ? Math.abs(Math.sin(walkPhase)) * 0.12
        : Math.sin(now * 0.003) * 0.05;
      const sitDrop = sleeping ? -0.32 : 0;

      const worldYaw = botYaw + botSpin;
      const tiltX = -0.14; // slight charming isometric 3/4 view

      const toWorld = (p) => bRotX(bRotY(bAdd(p, [0, bob + sitDrop + (jumpY / 45), 0]), worldYaw), tiltX);

      // Character palette (exact poort3 theme + water cup cyan)
      const YEL = [255, 222, 0];
      const INK = [26, 28, 34];
      const WHITE = [244, 244, 246];
      const SKIN = [245, 208, 176];
      const WATER = [56, 189, 248];
      const CUP = [224, 242, 254];

      const boxes = [];
      // Head
      boxes.push(make3DBox(0.92, 0.72, 0.76, YEL, (p) => toWorld(bAdd(p, [0, 0.86, 0]))));
      // Visor face plate (slightly forward)
      boxes.push(make3DBox(0.76, 0.42, 0.12, INK, (p) => toWorld(bAdd(p, [0, 0.85, 0.36]))));
      // Antenna stem + bobble
      boxes.push(make3DBox(0.08, 0.24, 0.08, INK, (p) => toWorld(bAdd(p, [0, 1.32, 0]))));
      boxes.push(make3DBox(0.18, 0.18, 0.18, YEL, (p) => toWorld(bAdd(p, [0, 1.48, 0]))));
      // Side ear pods
      boxes.push(make3DBox(0.14, 0.26, 0.24, INK, (p) => toWorld(bAdd(p, [-0.50, 0.85, 0]))));
      boxes.push(make3DBox(0.14, 0.26, 0.24, INK, (p) => toWorld(bAdd(p, [ 0.50, 0.85, 0]))));
      // Torso (charcoal hoodie + yellow front chest stripe)
      boxes.push(make3DBox(0.68, 0.68, 0.46, INK, (p) => toWorld(bAdd(p, [0, 0.16, 0]))));
      boxes.push(make3DBox(0.42, 0.30, 0.08, YEL, (p) => toWorld(bAdd(p, [0, 0.20, 0.23]))));
      // Mini backpack
      boxes.push(make3DBox(0.50, 0.50, 0.22, WHITE, (p) => toWorld(bAdd(p, [0, 0.18, -0.32]))));

      // Eyes (cursor-tracking pupils inside visor)
      if (!isBlink) {
        const br = botSprite.getBoundingClientRect();
        const ex = Math.max(-0.06, Math.min(0.06, (cursorX - (br.left + br.width / 2)) / 650));
        const ey = Math.max(-0.04, Math.min(0.04, ((br.top + br.height / 2) - cursorY) / 650));
        boxes.push(make3DBox(0.13, 0.15, 0.06, YEL, (p) => toWorld(bAdd(p, [-0.18 + ex, 0.85 + ey, 0.43]))));
        boxes.push(make3DBox(0.13, 0.15, 0.06, YEL, (p) => toWorld(bAdd(p, [ 0.18 + ex, 0.85 + ey, 0.43]))));
      }

      // Left arm (waves when happy, otherwise swings opposite to right leg)
      const lArmSwing = waveT > 0 ? (-2.4 + Math.sin(now * 0.018) * 0.45) : -swing;
      boxes.push(make3DBox(0.20, 0.54, 0.20, WHITE, (p) => {
        let q = bAdd(p, [0, -0.22, 0]);
        q = bRotX(q, lArmSwing);
        return toWorld(bAdd(q, [-0.46, 0.40, 0]));
      }));

      // Right arm holding the little water cup 💧!
      const rArmSwing = sleeping ? 0.1 : (swing * 0.5 - 0.55);
      const rArmLocal = (p) => {
        let q = bAdd(p, [0, -0.22, 0]);
        q = bRotX(q, rArmSwing);
        return toWorld(bAdd(q, [0.46, 0.40, 0]));
      };
      boxes.push(make3DBox(0.20, 0.52, 0.20, SKIN, rArmLocal));
      // Translucent water cup & glowing water core in right hand
      boxes.push(make3DBox(0.24, 0.28, 0.24, CUP, (p) => rArmLocal(bAdd(p, [0.02, -0.28, 0.18]))));
      boxes.push(make3DBox(0.18, 0.18, 0.18, WATER, (p) => rArmLocal(bAdd(p, [0.02, -0.30, 0.18]))));

      // Legs & chunky boots
      const lLegRot = sleeping ? -1.1 : swing;
      const rLegRot = sleeping ? -1.1 : -swing;
      boxes.push(make3DBox(0.24, 0.44, 0.24, INK, (p) => {
        let q = bAdd(p, [0, -0.20, 0]);
        q = bRotX(q, lLegRot);
        return toWorld(bAdd(q, [-0.18, -0.16, 0]));
      }));
      boxes.push(make3DBox(0.24, 0.44, 0.24, INK, (p) => {
        let q = bAdd(p, [0, -0.20, 0]);
        q = bRotX(q, rLegRot);
        return toWorld(bAdd(q, [0.18, -0.16, 0]));
      }));
      // Yellow boot toes
      boxes.push(make3DBox(0.26, 0.14, 0.34, YEL, (p) => {
        let q = bAdd(p, [0, -0.44, 0.06]);
        q = bRotX(q, lLegRot);
        return toWorld(bAdd(q, [-0.18, -0.16, 0]));
      }));
      boxes.push(make3DBox(0.26, 0.14, 0.34, YEL, (p) => {
        let q = bAdd(p, [0, -0.44, 0.06]);
        q = bRotX(q, rLegRot);
        return toWorld(bAdd(q, [0.18, -0.16, 0]));
      }));

      // Clear & draw grounded soft shadow ellipse
      bCtx.clearRect(0, 0, BW, BH);
      const shScale = Math.max(0.45, 1 - jumpY / 110);
      bCtx.fillStyle = `rgba(18, 18, 18, ${(0.28 * shScale).toFixed(2)})`;
      bCtx.beginPath();
      bCtx.ellipse(BW / 2, BH - 10, 22 * shScale, 6 * shScale, 0, 0, Math.PI * 2);
      bCtx.fill();

      // Depth-sort & draw shaded 3D faces
      const cx = BW / 2, cy = BH - 37, fov = 148, camD = 4.6;
      const facesOut = [];
      for (const bx of boxes) {
        for (const f of bx.faces) {
          const v0 = bx.verts[f[0]], v1 = bx.verts[f[1]], v2 = bx.verts[f[2]];
          const n = bNorm(bCross(bSub(v1, v0), bSub(v2, v0)));
          if (n[2] < -0.05) continue;
          let cz = 0;
          for (const i of f) cz += bx.verts[i][2];
          cz /= f.length;
          const pts = f.map((i) => {
            const p = bx.verts[i];
            const s = fov / (camD - p[2]);
            return [cx + p[0] * s, cy - p[1] * s];
          });
          facesOut.push({ pts, cz, n, color: bx.color });
        }
      }
      facesOut.sort((a, b) => a.cz - b.cz);

      for (const f of facesOut) {
        const diff = Math.max(0, bDot(f.n, bLight));
        const rim = Math.pow(1 - Math.max(0, f.n[2]), 2.5) * 0.14;
        const lit = 0.42 + diff * 0.56 + rim;
        const r = Math.min(255, Math.round(f.color[0] * lit));
        const g = Math.min(255, Math.round(f.color[1] * lit));
        const b = Math.min(255, Math.round(f.color[2] * lit));
        bCtx.beginPath();
        bCtx.moveTo(f.pts[0][0], f.pts[0][1]);
        for (let i = 1; i < f.pts.length; i++) bCtx.lineTo(f.pts[i][0], f.pts[i][1]);
        bCtx.closePath();
        bCtx.fillStyle = `rgb(${r},${g},${b})`;
        bCtx.fill();
        bCtx.strokeStyle = "rgba(18, 18, 18, 0.55)";
        bCtx.lineWidth = 0.7;
        bCtx.stroke();
      }

      requestAnimationFrame(renderBot3D);
    }
    requestAnimationFrame(renderBot3D);

    // Show friendly hydration greeting shortly after the welcome intro finishes
    setTimeout(() => showBubble(BOT_LINES[0]), REDUCED ? 800 : 3800);

    // Periodic gentle hydration reminder every 3 minutes
    setInterval(() => {
      if (!sleeping) showBubble("Hydration break! Take a sip of water 💧");
    }, 180000);

    comp.querySelector("#lp-bot-close").addEventListener("click", (e) => {
      e.stopPropagation();
      botBubble.classList.add("is-hidden");
    });

    botWalkBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      walking = !walking;
      if (walking) manuallyPlaced = false;
      botWalkBtn.textContent = walking ? "Pause" : "Walk";
      showToast(walking ? "LP-BOT WALKING" : "LP-BOT PAUSED");
    });

    comp.querySelector("#lp-bot-water").addEventListener("click", (e) => {
      e.stopPropagation();
      waterCount++;
      try {
        localStorage.setItem(WATER_KEY, JSON.stringify({ date: todayStr, count: waterCount }));
      } catch (_) {}
      botCount.textContent = `Today: ${waterCount} 💧`;
      botText.textContent = waterCount % 3 === 0 ? "Hydration champion! 🏆" : "Nice! Stay hydrated! ★";
      triggerBotJump(true);
      burstDrops("💧");
      playTone("coin");
      showToast(`HYDRATION LOGGED: ${waterCount} TODAY`);
    });

    comp.querySelector("#lp-bot-snooze").addEventListener("click", (e) => {
      e.stopPropagation();
      botBubble.classList.add("is-hidden");
      sleeping = true;
      comp.classList.add("is-sleeping");
      botSprite.classList.add("is-sleeping");
      showToast("LP-BOT SNOOZING (CLICK TO WAKE)");
      clearTimeout(snoozeTimer);
      snoozeTimer = setTimeout(() => {
        showBubble("I'm back! Time for water? 💧");
      }, 600000);
    });

    comp.querySelector("#lp-bot-next").addEventListener("click", (e) => {
      e.stopPropagation();
      bIdx = (bIdx + 1) % BOT_LINES.length;
      botText.textContent = BOT_LINES[bIdx];
    });

    // Drag LP-Bot anywhere on screen (click wakes/waves/toggles bubble)
    let dragging = false, moved = false, startX = 0, startY = 0, origL = 0, origT = 0;
    botSprite.addEventListener("pointerdown", (e) => {
      dragging = true;
      moved = false;
      const r = comp.getBoundingClientRect();
      startX = e.clientX;
      startY = e.clientY;
      origL = r.left;
      origT = r.top;
      botSprite.setPointerCapture(e.pointerId);
    });
    botSprite.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.hypot(dx, dy) > 5) moved = true;
      if (!moved) return;
      manuallyPlaced = true;
      const nx = Math.max(8, Math.min(window.innerWidth - comp.offsetWidth - 8, origL + dx));
      const ny = Math.max(8, Math.min(window.innerHeight - comp.offsetHeight - 8, origT + dy));
      comp.style.left = `${nx}px`;
      comp.style.top = `${ny}px`;
      comp.style.bottom = "auto";
      comp.style.right = "auto";
      comp.classList.toggle("is-right-edge", nx > window.innerWidth - 260);
    });
    const endBotDrag = () => {
      if (!dragging) return;
      dragging = false;
      if (!moved) {
        if (sleeping || botBubble.classList.contains("is-hidden")) {
          showBubble(BOT_LINES[bIdx]);
        } else {
          bIdx = (bIdx + 1) % BOT_LINES.length;
          botText.textContent = BOT_LINES[bIdx];
        }
        triggerBotJump(false);
      }
    };
    botSprite.addEventListener("pointerup", endBotDrag);
    botSprite.addEventListener("pointercancel", endBotDrag);
  });
})();
