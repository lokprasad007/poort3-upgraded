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
  });
})();
