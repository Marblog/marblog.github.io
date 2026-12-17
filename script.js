(function () {
  "use strict";

  /* ---- 年份 ---- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- 导航：滚动状态 + 移动端菜单 ---- */
  const header = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");

  window.addEventListener("scroll", function () {
    if (header) header.classList.toggle("scrolled", window.scrollY > 10);
  }, { passive: true });

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      navToggle.classList.toggle("active", open);
      navToggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("open");
        navToggle.classList.remove("active");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---- 打字机 ---- */
  const words = ["构建可靠的系统", "设计清晰的架构", "打磨优雅的体验", "解决真实的问题"];
  const typingEl = document.getElementById("typing");
  if (typingEl) {
    let wordIndex = 0, charIndex = 0, deleting = false;
    function type() {
      const word = words[wordIndex];
      if (!deleting) {
        typingEl.textContent = word.slice(0, ++charIndex);
        if (charIndex === word.length) {
          deleting = true;
          return setTimeout(type, 1800);
        }
      } else {
        typingEl.textContent = word.slice(0, --charIndex);
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
        }
      }
      setTimeout(type, deleting ? 55 : 110);
    }
    setTimeout(type, 600);
  }

  /* ---- 滚动显现 ---- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---- 数字递增 ---- */
  const stats = document.querySelectorAll(".stat-num");
  if ("IntersectionObserver" in window && stats.length) {
    const statObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.getAttribute("data-count"), 10);
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 40));
        const timer = setInterval(function () {
          current += step;
          if (current >= target) {
            el.textContent = target + (el.getAttribute("data-count") === "20" ? "" : "");
            clearInterval(timer);
          } else {
            el.textContent = current;
          }
        }, 28);
        statObserver.unobserve(el);
      });
    }, { threshold: 0.5 });
    stats.forEach(function (el) { statObserver.observe(el); });
  }
})();
