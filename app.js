// Console Branding
console.log(
  "%c M. LOKPRASAD // DATA ENGINEER PORTFOLIO v2.0.26 %c ACTIVE SYSTEM ",
  "color: #121212; background: #FFDE00; font-weight: bold; font-family: monospace; padding: 4px; border: 1px solid #121212;",
  "color: #FAF9F6; background: #121212; font-family: monospace; padding: 4px;"
);

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("subscribe-form");
  const emailInput = document.getElementById("email");
  const formMessage = document.getElementById("form-message");

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const emailValue = emailInput.value.trim();

      if (!validateEmail(emailValue)) {
        showStatus("ERROR: INVALID ENVELOPE FORMAT", "#D9383A");
        return;
      }

      const key = window.LP_WEB3FORMS_KEY || "";
      if (!key) {
        const url =
          "https://mail.google.com/mail/?view=cm&fs=1&to=loke25529@gmail.com" +
          `&su=${encodeURIComponent(`New Subscriber: ${emailValue}`)}` +
          `&body=${encodeURIComponent(`${emailValue} subscribed from your portfolio footer.`)}`;
        showStatus("OPENING GMAIL TO CONFIRM SUBSCRIPTION...", "#FFDE00");
        window.open(url, "_blank", "noopener");
        return;
      }

      showStatus("TRANSMITTING TO GMAIL...", "#FFDE00");

      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            access_key: key,
            subject: `New Portfolio Subscriber: ${emailValue}`,
            email: emailValue,
            message: `${emailValue} subscribed from your portfolio footer.`
          })
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && data.success) {
          showStatus(`SUCCESS: ${emailValue.toUpperCase()} SENT TO GMAIL`, "#2B8C3E");
          emailInput.value = "";
        } else {
          throw new Error(data.message || "Delivery failed");
        }
      } catch (_) {
        showStatus("COULD NOT SEND — EMAIL loke25529@gmail.com DIRECTLY", "#D9383A");
      }
    });
  }

  // Helper function to validate email
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }

  // Display status messages in terminal style
  function showStatus(text, color) {
    formMessage.style.display = "block";
    formMessage.style.color = color;
    formMessage.textContent = `>>> ${text}`;
  }

  // Smooth scroll logic for layout links
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach(link => {
    link.addEventListener("click", function(e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });

  // Source Code Link Simulation
  const sourceCodeLink = document.querySelector(".source-code-link");
  if (sourceCodeLink) {
    sourceCodeLink.addEventListener("click", (e) => {
      e.preventDefault();
      alert(">>> SYSTEM MESSAGE: ACCESS GRANTED.\n\nRedirecting to local files.\nPress OK to view workspace source code.");
      window.location.reload();
    });
  }

  // Align footer to 24px grid and generate pixelated divider SVG
  function alignFooterAndGenerateDivider() {
    const footer = document.querySelector('footer');
    const divider = document.querySelector('.pixel-divider');
    if (!footer || !divider) return;

    // Reset margin-top to measure clean state
    footer.style.marginTop = '0px';

    const rect = footer.getBoundingClientRect();
    const absoluteTop = window.scrollY + rect.top;
    
    // Find the offset to align footer top to 24px grid
    const offset = absoluteTop % 24;
    if (offset !== 0) {
      const adjustment = 24 - offset;
      footer.style.marginTop = `${adjustment}px`;
    }

    // Generate the SVG divider based on viewport width
    const width = window.innerWidth;
    const cols = Math.ceil(width / 24);
    
    // Define the custom pixel pattern matching the user's screenshot
    const pattern = [
      { height: 2, blocks: [], notches: [] },
      { height: 2, blocks: [], notches: [] },
      { height: 2, blocks: [], notches: [] },
      { height: 2, blocks: [], notches: [] },
      { height: 2, blocks: [], notches: [] },
      { height: 2, blocks: [], notches: [] },
      { height: 2, blocks: [3], notches: [0, 1] }, // notch at bottom (row 0,1), black block at row 3
      { height: 2, blocks: [], notches: [] },
      { height: 2, blocks: [], notches: [] },
      { height: 2, blocks: [], notches: [] },
      { height: 2, blocks: [], notches: [] },
      { height: 2, blocks: [], notches: [] },
      { height: 2, blocks: [], notches: [] },
      { height: 3, blocks: [], notches: [] }, // step up to 3
      { height: 2, blocks: [3], notches: [] }, // diagonal block
      { height: 2, blocks: [3], notches: [] }, // diagonal block
      { height: 2, blocks: [], notches: [] },
      { height: 2, blocks: [], notches: [] },
      { height: 2, blocks: [], notches: [] },
      { height: 2, blocks: [], notches: [] },
      { height: 2, blocks: [], notches: [] },
      { height: 2, blocks: [], notches: [] },
      { height: 2, blocks: [], notches: [] },
      { height: 1, blocks: [], notches: [] }, // step down to 1
      { height: 1, blocks: [], notches: [] },
      { height: 1, blocks: [], notches: [] },
      { height: 1, blocks: [], notches: [] },
      { height: 1, blocks: [], notches: [] },
      { height: 1, blocks: [], notches: [] },
      { height: 1, blocks: [], notches: [] },
      { height: 1, blocks: [], notches: [] },
      { height: 1, blocks: [], notches: [] },
      { height: 1, blocks: [], notches: [] },
      { height: 3, blocks: [], notches: [] }, // rectangular step up to 3
      { height: 3, blocks: [], notches: [] },
      { height: 3, blocks: [], notches: [] },
      { height: 3, blocks: [], notches: [] },
      { height: 3, blocks: [], notches: [] },
      { height: 2, blocks: [], notches: [] }, // step down to 2
      { height: 2, blocks: [1, 2], notches: [0] }, // vine column 1: notch at 0, block at 1, 2
      { height: 1, blocks: [2, 3, 4], notches: [] }, // vine column 2: block at 2, 3, 4
      { height: 1, blocks: [5], notches: [] }, // vine column 3: block at 5
      { height: 1, blocks: [6], notches: [] }, // vine column 4: block at 6 (floating)
      { height: 1, blocks: [], notches: [] },
      { height: 2, blocks: [], notches: [] }, // step up to 2
      { height: 2, blocks: [], notches: [] },
      { height: 2, blocks: [], notches: [] },
      { height: 1, blocks: [], notches: [] }, // step down to 1
      { height: 1, blocks: [], notches: [] },
      { height: 2, blocks: [], notches: [] }  // step up to 2
    ];

    let svgContent = '';
    
    // Draw SVG rects using integer grid coords
    for (let c = 0; c < cols; c++) {
      const p = pattern[c % pattern.length];
      
      // Solid part (columns filled from bottom y=0 to height)
      for (let r = 0; r < p.height; r++) {
        if (!p.notches.includes(r)) {
          // Row r corresponds to y = 6 - r in SVG (where bottom of the SVG is y=7)
          const svgY = 6 - r;
          svgContent += `<rect x="${c}" y="${svgY}" width="1" height="1" fill="#121212" />`;
        }
      }
      
      // Extra blocks
      for (const r of p.blocks) {
        const svgY = 6 - r;
        svgContent += `<rect x="${c}" y="${svgY}" width="1" height="1" fill="#121212" />`;
      }
    }

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${cols} 7" width="${cols * 24}" height="168" shape-rendering="crispEdges">
      ${svgContent}
    </svg>`;
    
    const encodedSvg = btoa(unescape(encodeURIComponent(svg)));
    divider.style.backgroundImage = `url("data:image/svg+xml;base64,${encodedSvg}")`;
    divider.style.width = `${cols * 24}px`;
    divider.style.height = `168px`;
  }

  // Initial call
  alignFooterAndGenerateDivider();

  // Re-align on resize
  window.addEventListener('resize', alignFooterAndGenerateDivider);

  // Trigger TV glitch effect on hero card bg on initial load only
  const heroBg = document.querySelector('.hero-card-bg');
  if (heroBg) {
    heroBg.classList.add('glitching');
  }

  // Scroll Reveal Animations
  const revealElements = document.querySelectorAll('.reveal, .reveal-stagger');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target); // Animates once on scroll
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px' // small offset to prevent premature trigger at bottom of viewport
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });
});
