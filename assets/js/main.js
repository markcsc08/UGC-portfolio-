document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("header");
  const navToggle = document.getElementById("navToggle");

  // Mobile nav toggle
  navToggle.addEventListener("click", () => header.classList.toggle("open"));
  document.querySelectorAll(".nav a").forEach((link) =>
    link.addEventListener("click", () => header.classList.remove("open"))
  );

  // Header shrink/shadow on scroll
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Scroll-triggered reveal animations
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  // Count-up animated stats
  const statEls = document.querySelectorAll(".stat-num");
  const animateCount = (el) => {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const decimals = parseInt(el.dataset.decimal || "0", 10);
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = value.toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ("IntersectionObserver" in window && statEls.length) {
    const statIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            statIo.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    statEls.forEach((el) => statIo.observe(el));
  }

  // Subtle parallax on hero blobs
  const parallaxEls = document.querySelectorAll("[data-parallax]");
  if (parallaxEls.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.addEventListener(
      "scroll",
      () => {
        const y = window.scrollY;
        parallaxEls.forEach((el) => {
          const speed = parseFloat(el.dataset.parallax);
          el.style.transform = `translateY(${y * speed}px)`;
        });
      },
      { passive: true }
    );
  }

  // Portfolio filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const videoCards = document.querySelectorAll(".phone-card");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      videoCards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !show);
      });
    });
  });

  // Play video on click, pause others
  document.querySelectorAll(".phone-frame").forEach((frame) => {
    const video = frame.querySelector("video");
    const playBtn = frame.querySelector(".phone-play");
    playBtn.addEventListener("click", () => {
      if (!video || !video.currentSrc) return;
      if (video.paused) {
        document.querySelectorAll(".phone-frame video").forEach((v) => {
          if (v !== video) v.pause();
        });
        video.play();
        playBtn.style.opacity = "0";
      } else {
        video.pause();
        playBtn.style.opacity = "1";
      }
    });
  });

  // Contact form (static site — no backend wired up yet)
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    note.textContent = "Thanks for reaching out! (Connect this form to an email service like Formspree or EmailJS to receive submissions.)";
    form.reset();
  });

  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();
});
