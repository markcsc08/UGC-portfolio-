document.addEventListener("DOMContentLoaded", () => {
  const header = document.getElementById("header");
  const navToggle = document.getElementById("navToggle");

  navToggle.addEventListener("click", () => header.classList.toggle("open"));
  document.querySelectorAll(".nav a").forEach((link) =>
    link.addEventListener("click", () => header.classList.remove("open"))
  );

  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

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
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  // Collab filter chips
  const chips = document.querySelectorAll(".chip");
  const collabCards = document.querySelectorAll(".collab-card");
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      const filter = chip.dataset.filter;
      collabCards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !show);
      });
    });
  });

  // Play video on click for cards with a custom play button
  document.querySelectorAll(".collab-frame").forEach((frame) => {
    const video = frame.querySelector("video");
    const playBtn = frame.querySelector(".collab-play");
    if (!playBtn) return;
    playBtn.addEventListener("click", () => {
      if (!video || !video.currentSrc) return;
      if (video.paused) {
        document.querySelectorAll(".collab-frame video").forEach((v) => {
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

  // Contact form
  const form = document.getElementById("kitForm");
  const note = document.getElementById("formNote");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    note.textContent = "Thanks for reaching out! (Connect this form to an email service like Formspree or EmailJS to receive submissions.)";
    form.reset();
  });

  document.getElementById("year").textContent = new Date().getFullYear();
});
