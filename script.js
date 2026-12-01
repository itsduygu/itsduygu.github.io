document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");
  const toast = document.getElementById("toast");
  const themeToggle = document.getElementById("theme-toggle");
  const langToggle = document.getElementById("lang-toggle");
  const craftEgg = document.getElementById("craft-egg");
  const footerCredit = document.getElementById("footer-credit");
  const petiborBadge = document.getElementById("petibor-badge");

  let toastTimer;
  let lampClickCount = 0;
  let lampResetTimer;
  let typedBuffer = "";
  let petiborHoverTimer;

  const translations = {
    en: {
      btnLabel: "TR",
      "hero-subtitle": "Building practical Python automation scripts and interactive web mini-projects.",
      "badge-soon": "Coming Soon...",
      "badge-progress": "Coming Soon...",
      "card1-title": "Coming Soon...",
      "card1-desc": "Coming Soon...",
      "card2-title": "Coming Soon...",
      "card2-desc": "Coming Soon...",
      "card3-title": "Coming Soon...",
      "card3-desc": "Coming Soon...",
      "preview-link": "Preview ↗",
      "toast-msg": "This mini-project is currently in the works ✨"
    },
    tr: {
      btnLabel: "EN",
      "hero-subtitle": "Pratik Python otomasyon scriptleri ve interaktif mini web projeleri üretiyorum.",
      "badge-soon": "Yakında",
      "badge-progress": "Yakında",
      "card1-title": "Yakında",
      "card1-desc": "Yakında",
      "card2-title": "Yakında",
      "card2-desc": "Yakında",
      "card3-title": "Yakında",
      "card3-desc": "Yakında",
      "preview-link": "Önizle ↗",
      "toast-msg": "Bu proje şu an yapım aşamasında ✨"
    }
  };

  function showToast(message, duration = 2600, variant = "") {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove("dexter");
    if (variant) {
      toast.classList.add(variant);
    }
    toast.classList.add("show");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
      toast.classList.remove("dexter");
    }, duration);
  }

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.en;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    if (langToggle) {
      langToggle.textContent = dict.btnLabel;
      langToggle.classList.toggle("active", lang === "tr");
    }
    document.documentElement.lang = lang;
    localStorage.setItem("lang", lang);
  }

  const savedLang = localStorage.getItem("lang") || "en";
  applyLanguage(savedLang);

  if (langToggle) {
    langToggle.addEventListener("click", () => {
      const currentLang = localStorage.getItem("lang") || "en";
      applyLanguage(currentLang === "en" ? "tr" : "en");
    });
  }

  if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-mode");
  }

  // 1) Lamba  Dexter 
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("light-mode");
      const isLight = document.body.classList.contains("light-mode");
      localStorage.setItem("theme", isLight ? "light" : "dark");

      lampClickCount += 1;
      clearTimeout(lampResetTimer);
      lampResetTimer = setTimeout(() => {
        lampClickCount = 0;
      }, 1800);

      if (lampClickCount >= 3) {
        lampClickCount = 0;
        showToast("Tonight's the night... to write another script.", 3000, "dexter");
      }
    });
  }

  // 2) code & craft B99
  if (craftEgg) {
    craftEgg.addEventListener("click", () => {
      showToast("Cool. cool, cool, cool, cool, no doubt, no doubt.", 2500);
    });
  }

  document.addEventListener("keydown", (e) => {
    const tag = e.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || e.metaKey || e.ctrlKey || e.altKey) {
      return;
    }
    if (e.key.length === 1) {
      typedBuffer = (typedBuffer + e.key.toLowerCase()).slice(-4);
      if (typedBuffer === "nine") {
        typedBuffer = "";
        showToast("Cool. cool, cool, cool, cool, no doubt, no doubt.", 2500);
      }
    }
  });

  // 3) Petibör approved 🐾
  if (footerCredit && petiborBadge) {
    footerCredit.addEventListener("mouseenter", () => {
      clearTimeout(petiborHoverTimer);
      petiborHoverTimer = setTimeout(() => {
        petiborBadge.classList.add("visible");
      }, 3000);
    });

    footerCredit.addEventListener("mouseleave", () => {
      clearTimeout(petiborHoverTimer);
      petiborBadge.classList.remove("visible");
    });
  }

  // Kart tıklama
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const targetUrl = card.getAttribute("data-url");

      if (targetUrl) {
        window.location.href = targetUrl;
        return;
      }

      const currentLang = localStorage.getItem("lang") || "en";
      const dict = translations[currentLang] || translations.en;
      showToast(dict["toast-msg"], 2600);
    });
  });

// Kedi 
  const catTrigger = document.getElementById("cat-runner-trigger");
  const catModal = document.getElementById("cat-modal");
  const catCanvas = document.getElementById("cat-canvas");

  if (catTrigger && catModal && catCanvas) {
    const ctx = catCanvas.getContext("2d");
    const scoreEl = document.getElementById("cat-score");
    const overlayEl = document.getElementById("cat-overlay");
    const gameOverTextEl = document.getElementById("cat-gameover-text");
    const restartBtn = document.getElementById("cat-restart-btn");
    const closeBtn = document.getElementById("cat-close-btn");

    let rafId = null;
    let cleanupFn = null;
    let sessionId = 0;
    let score = 0;

    function setScore(val) {
      score = val;
      if (scoreEl) {
        const currentLang = localStorage.getItem("lang") || "en";
        const label = currentLang === "tr" ? "Skor" : "Score";
        scoreEl.textContent = `${label}: ${score}`;
      }
    }

    function stopGame() {
      sessionId += 1;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (typeof cleanupFn === "function") {
        cleanupFn();
        cleanupFn = null;
      }
    }

    function finishGame(msg) {
      stopGame();
      if (gameOverTextEl) gameOverTextEl.textContent = msg;
      if (overlayEl) overlayEl.classList.remove("hidden");
    }

    function drawCat(x, y, legStep) {
      // Kedi gövde
      ctx.fillStyle = "#f4f4f6";
      ctx.fillRect(x, y - 20, 24, 18);

      // Kulak
      ctx.beginPath();
      ctx.moveTo(x + 2, y - 20);
      ctx.lineTo(x + 6, y - 28);
      ctx.lineTo(x + 10, y - 20);
      ctx.moveTo(x + 14, y - 20);
      ctx.lineTo(x + 18, y - 28);
      ctx.lineTo(x + 22, y - 20);
      ctx.fill();

      // Göz
      ctx.fillStyle = "#6d28d9";
      ctx.fillRect(x + 14, y - 14, 3, 3);
      ctx.fillRect(x + 19, y - 14, 3, 3);

      // Ayak
      const offset = legStep % 2 === 0 ? 0 : 3;
      ctx.fillStyle = "#e4e4e7";
      ctx.fillRect(x + 3, y - 2 + (offset ? -2 : 0), 5, 4);
      ctx.fillRect(x + 15, y - 2 - (offset ? -2 : 0), 5, 4);

      // Kuyruk
      ctx.strokeStyle = "#c4b5fd";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(x, y - 10);
      ctx.quadraticCurveTo(x - 10, y - 20, x - 6, y - 25);
      ctx.stroke();
    }

    function startCatGame() {
      stopGame();
      if (document.activeElement && typeof document.activeElement.blur === "function") {
        document.activeElement.blur();
      }
      if (overlayEl) overlayEl.classList.add("hidden");
      setScore(0);

      const mySession = sessionId;
      const groundY = 205;
      const cat = { x: 52, y: groundY, vy: 0, grounded: true };
      const gravity = 0.62;
      const jumpPower = -11.2;
      const obstacles = [];
      let frame = 0;
      let speed = 4.2;
      let ended = false;

      function jump() {
        if (ended || mySession !== sessionId) return;
        if (cat.grounded) {
          cat.vy = jumpPower;
          cat.grounded = false;
        }
      }

      function onKeyDown(e) {
        if (!catModal.classList.contains("open")) return;
        if (e.code === "Space" || e.key === "ArrowUp" || e.key.toLowerCase() === "w") {
          e.preventDefault();
          jump();
        }
      }

      window.addEventListener("keydown", onKeyDown);
      catCanvas.addEventListener("pointerdown", jump);

      cleanupFn = () => {
        ended = true;
        window.removeEventListener("keydown", onKeyDown);
        catCanvas.removeEventListener("pointerdown", jump);
      };

      function step() {
        if (ended || mySession !== sessionId) return;

        frame += 1;
        if (frame % 6 === 0) setScore(score + 1);
        if (frame % 320 === 0) speed += 0.35;

        const spawnInterval = Math.max(58, Math.floor(96 - speed * 4));
        if (frame % spawnInterval === 0) {
          const h = 20 + Math.random() * 18;
          obstacles.push({
            x: catCanvas.width + 10,
            y: groundY - h,
            w: 16,
            h
          });
        }

        cat.vy += gravity;
        cat.y += cat.vy;
        if (cat.y >= groundY) {
          cat.y = groundY;
          cat.vy = 0;
          cat.grounded = true;
        }

        ctx.fillStyle = "#0b0b10";
        ctx.fillRect(0, 0, catCanvas.width, catCanvas.height);

        ctx.strokeStyle = "rgba(167, 139, 250, 0.45)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, groundY);
        ctx.lineTo(catCanvas.width, groundY);
        ctx.stroke();

        const legStep = cat.grounded ? Math.floor(frame / 7) : 0;
        drawCat(cat.x, cat.y, legStep);

        for (let i = obstacles.length - 1; i >= 0; i -= 1) {
          const ob = obstacles[i];
          ob.x -= speed;

          ctx.fillStyle = "#a855f7";
          ctx.fillRect(ob.x, ob.y, ob.w, ob.h);

          const hitX = cat.x + 20 > ob.x + 3 && cat.x + 4 < ob.x + ob.w - 3;
          const hitY = cat.y > ob.y + 4;
          if (hitX && hitY) {
            ended = true;
            const currentLang = localStorage.getItem("lang") || "en";
            const msg = currentLang === "tr"
              ? `Engele takıldın! Skor: ${score}`
              : `Bumped into an obstacle! Score: ${score}`;
            finishGame(msg);
            return;
          }

          if (ob.x + ob.w < 0) {
            obstacles.splice(i, 1);
          }
        }

        rafId = requestAnimationFrame(step);
      }

      step();
      rafId = requestAnimationFrame(step);
    }

    function openCatModal() {
      catModal.classList.add("open");
      catModal.setAttribute("aria-hidden", "false");
      startCatGame();
    }

    function closeCatModal() {
      stopGame();
      catModal.classList.remove("open");
      catModal.setAttribute("aria-hidden", "true");
    }

    catTrigger.addEventListener("click", openCatModal);
    catTrigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openCatModal();
      }
    });

    if (restartBtn) {
        restartBtn.addEventListener("click", () => {
        restartBtn.blur();
        startCatGame();
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", closeCatModal);
    }

    catModal.addEventListener("click", (e) => {
      if (e.target === catModal) closeCatModal();
    });
  }
});
