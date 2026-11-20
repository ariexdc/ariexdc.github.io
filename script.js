// Fade in any element with class="fade" when it scrolls into view.
const fadeEls = document.querySelectorAll(".fade");

if ("IntersectionObserver" in window) {
  const fadeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          fadeObserver.unobserve(entry.target); // fade once, then stay visible
        }
      });
    },
    { threshold: 0.2 }
  );
  fadeEls.forEach((el) => fadeObserver.observe(el));
} else {
  fadeEls.forEach((el) => el.classList.add("visible"));
}

// Rotate the greeting in the name every five seconds.
// EDIT: add or remove greetings here. "lang" helps browsers pick the right font.
const greetings = [
  { text: "Hi", lang: "en" },
  { text: "Kumusta", lang: "tl" },
  { text: "안녕하세요", lang: "ko" },
  { text: "こんにちは", lang: "ja" },
];
const greetingEl = document.querySelector(".greeting");

if (greetingEl) {
  let current = 0;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  setInterval(() => {
    current = (current + 1) % greetings.length;
    const next = greetings[current];
    const swap = () => {
      greetingEl.textContent = next.text;
      greetingEl.lang = next.lang;
      greetingEl.classList.remove("flip-out");
    };
    if (reduceMotion) return swap();
    greetingEl.classList.add("flip-out");     // flip away...
    setTimeout(swap, 350);                    // ...then flip back in with the new word
  }, 5000);
}

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
