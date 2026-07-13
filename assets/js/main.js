document.addEventListener("DOMContentLoaded", () => {
  // Mobile nav toggle
  const header = document.getElementById("header");
  const navToggle = document.getElementById("navToggle");
  navToggle.addEventListener("click", () => header.classList.toggle("open"));
  document.querySelectorAll(".nav a").forEach((link) =>
    link.addEventListener("click", () => header.classList.remove("open"))
  );

  // Portfolio filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const videoCards = document.querySelectorAll(".video-card");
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
  document.querySelectorAll(".video-thumb").forEach((thumb) => {
    const video = thumb.querySelector("video");
    const playBtn = thumb.querySelector(".play-btn");
    thumb.addEventListener("click", () => {
      if (!video || !video.currentSrc) return;
      if (video.paused) {
        document.querySelectorAll(".video-thumb video").forEach((v) => {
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
