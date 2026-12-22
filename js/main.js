document.addEventListener("DOMContentLoaded", () => {
  initCardGlowEffect();
  initGmailComposeLinks();
});

/**
 * Tracks pointer position on project cards to power the radial hover glow.
 */
function initCardGlowEffect() {
  document.querySelectorAll(".app").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--y", `${event.clientY - rect.top}px`);
    });
  });
}

/**
 * Converts mailto links into Gmail web compose links opening in a new tab.
 */
function initGmailComposeLinks() {
  document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
    const email = link.getAttribute("href").slice(7);
    link.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
}
