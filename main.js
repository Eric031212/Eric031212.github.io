// Light page motion: fade-in sections and a few bubbles in the "Beyond research" corner.

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Fade sections in as they scroll into view.
const blocks = document.querySelectorAll(".block");
if ("IntersectionObserver" in window && !reduceMotion) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) { e.target.classList.add("seen"); io.unobserve(e.target); }
    }
  }, { threshold: 0.12 });
  blocks.forEach((b) => { b.classList.add("reveal"); io.observe(b); });
}

// Assemble email links at runtime so the address is not plain text in the HTML.
document.querySelectorAll(".js-email").forEach((a) => {
  const addr = `${a.dataset.user}@${a.dataset.domain}`;
  const subject = a.dataset.subject ? `?subject=${encodeURIComponent(a.dataset.subject)}` : "";
  a.href = `mailto:${addr}${subject}`;
  if (a.hasAttribute("data-show")) a.textContent = addr;
});

// Mobile menu toggle.
const nav = document.querySelector(".nav");
const menuBtn = document.querySelector(".menu-btn");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
nav.querySelectorAll(".nav-links a").forEach((a) => a.addEventListener("click", () => {
  nav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
}));

// Bubbles drifting up behind the hobby tiles.
const layer = document.querySelector(".playground .bubbles");
if (layer && !reduceMotion) {
  for (let i = 0; i < 14; i++) {
    const b = document.createElement("span");
    const size = 8 + Math.random() * 22;
    b.className = "bubble";
    b.style.width = b.style.height = size + "px";
    b.style.left = Math.random() * 100 + "%";
    b.style.animationDuration = 7 + Math.random() * 8 + "s";
    b.style.animationDelay = -Math.random() * 12 + "s";
    layer.appendChild(b);
  }
}

// Projects / Publications tabs. Without JS both panels simply stay visible.
const tabs = [...document.querySelectorAll(".tab")];
function selectTab(id, focus) {
  tabs.forEach((t) => {
    const on = t.getAttribute("aria-controls") === id;
    t.setAttribute("aria-selected", on);
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    if (on && focus) t.focus();
  });
}
if (tabs.length) {
  document.documentElement.classList.add("js-tabs");
  selectTab(location.hash === "#pubs" ? "pubs" : "projects");
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => selectTab(t.getAttribute("aria-controls")));
    t.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      selectTab(next.getAttribute("aria-controls"), true);
    });
  });
  // Nav link "Publications" opens that tab and scrolls to the tab bar.
  document.querySelectorAll('a[data-tab]').forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    selectTab(a.dataset.tab);
    document.querySelector(".tabs").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", "#" + a.dataset.tab);
  }));
}

// Project filter chips (See / Interact / Other).
const chips = document.querySelectorAll(".filters .chip");
chips.forEach((c) => c.addEventListener("click", () => {
  chips.forEach((x) => { x.classList.toggle("on", x === c); x.setAttribute("aria-pressed", x === c); });
  document.querySelectorAll(".proj").forEach((p) => {
    p.hidden = c.dataset.filter !== "all" && p.dataset.cat !== c.dataset.filter;
  });
}));
