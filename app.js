// ====== TOTAL DOORS ======
/**
 * IMPORTANTE:
 * Cambia este número por el WhatsApp real (formato: 52 + lada + número).
 * Ejemplo: const WSP_NUMBER = "524491234567";
 */
const WSP_NUMBER = "52XXXXXXXXXX";

const qs = (s, el=document) => el.querySelector(s);
const qsa = (s, el=document) => [...el.querySelectorAll(s)];

function wspLink(message){
  const text = encodeURIComponent(message);
  return `https://wa.me/${WSP_NUMBER}?text=${text}`;
}

// ====== NAV (mobile toggle) ======
const toggle = qs(".navToggle");
const navLinks = qs("[data-navlinks]");

if (toggle && navLinks){
  toggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  qsa("a", navLinks).forEach(a => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ====== Reveal on scroll ======
const revealEls = qsa(".reveal");
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting){
      e.target.classList.add("is-visible");
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.14 });

revealEls.forEach(el => io.observe(el));

// ====== Footer year ======
const y = qs("#year");
if (y) y.textContent = new Date().getFullYear();

// ====== WhatsApp buttons ======
function wireWspButtons(){
  const buttons = qsa("[data-wsp]");
  buttons.forEach(btn => {
    btn.setAttribute("href", wspLink("Hola, quiero información y cotización de automatización con Total Doors."));
    btn.setAttribute("target", "_blank");
    btn.setAttribute("rel", "noopener");
  });
}
wireWspButtons();

// ====== Cotización form -> WhatsApp ======
const form = qs("#quoteForm");
if (form){
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const data = new FormData(form);

    const servicio = data.get("servicio") || "";
    const ciudad   = data.get("ciudad") || "";
    const medida   = data.get("medida") || "";
    const detalle  = data.get("detalle") || "";

    const msg =
`Hola Total Doors 👋
Quiero una cotización.

• Servicio: ${servicio}
• Ciudad: ${ciudad}
• Medida aprox.: ${medida || "No especificada"}
• Detalles: ${detalle || "Sin detalles adicionales"}

Gracias.`;

    window.open(wspLink(msg), "_blank", "noopener");
  });
}

// ====== Carousel ======
const car = qs("[data-carousel]");
if (car){
  const track = qs("[data-track]", car);
  const slides = qsa(".carSlide", car);
  const prev = qs("[data-prev]", car);
  const next = qs("[data-next]", car);
  const dotsWrap = qs("[data-dots]", car);

  let index = 0;

  function setIndex(i){
    index = (i + slides.length) % slides.length;
    const x = -index * 100;
    track.style.transform = `translateX(${x}%)`;
    if (dotsWrap){
      qsa(".dot", dotsWrap).forEach((d, di) => d.classList.toggle("active", di === index));
    }
  }

  // dots
  if (dotsWrap){
    dotsWrap.innerHTML = "";
    slides.forEach((_, i) => {
      const b = document.createElement("button");
      b.className = "dot" + (i === 0 ? " active" : "");
      b.setAttribute("aria-label", `Ir a slide ${i+1}`);
      b.addEventListener("click", () => setIndex(i));
      dotsWrap.appendChild(b);
    });
  }

  prev?.addEventListener("click", () => setIndex(index - 1));
  next?.addEventListener("click", () => setIndex(index + 1));

  // swipe (simple)
  let startX = 0;
  let dragging = false;
  const viewport = qs("[data-viewport]", car);

  viewport?.addEventListener("touchstart", (e) => {
    dragging = true;
    startX = e.touches[0].clientX;
  }, { passive: true });

  viewport?.addEventListener("touchend", (e) => {
    if (!dragging) return;
    const endX = (e.changedTouches && e.changedTouches[0]) ? e.changedTouches[0].clientX : startX;
    const dx = endX - startX;
    if (Math.abs(dx) > 40){
      setIndex(dx > 0 ? index - 1 : index + 1);
    }
    dragging = false;
  });

  // autoplay (optional)
  let timer = setInterval(() => setIndex(index + 1), 6000);
  car.addEventListener("mouseenter", () => clearInterval(timer));
  car.addEventListener("mouseleave", () => timer = setInterval(() => setIndex(index + 1), 6000));
}
