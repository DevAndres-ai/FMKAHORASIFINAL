const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const navMenu = document.querySelector("[data-nav-menu]");
const gallery = document.querySelector("[data-gallery]");
const lightbox = document.querySelector("[data-lightbox]");
const lightboxImage = document.querySelector("[data-lightbox-image]");
const lightboxClose = document.querySelector("[data-lightbox-close]");
const loginButton = document.getElementById("btnLogin");
const loginModal = document.getElementById("loginModal");
const loginClose = document.querySelector(".closeLogin");
const loginForm = document.getElementById("loginForm");

const setOverlayScroll = () => {
  const lightboxOpen = Boolean(lightbox && !lightbox.hidden);
  const loginOpen = Boolean(loginModal && !loginModal.hidden);
  document.body.style.overflow = lightboxOpen || loginOpen ? "hidden" : "";
};

const setHeaderState = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 12);
};

const closeMenu = () => {
  navMenu?.classList.remove("is-open");
  navToggle?.setAttribute("aria-expanded", "false");
};

navToggle?.addEventListener("click", () => {
  const isOpen = navMenu?.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
});

navMenu?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) closeMenu();
});

window.addEventListener("scroll", setHeaderState, { passive: true });
setHeaderState();

gallery?.addEventListener("click", (event) => {
  const button = event.target instanceof Element ? event.target.closest(".gallery-item") : null;
  const image = button?.querySelector("img");
  if (!image || !lightbox || !lightboxImage) return;
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightbox.hidden = false;
  setOverlayScroll();
  lightboxClose?.focus();
});

const closeLightbox = () => {
  if (!lightbox || !lightboxImage) return;
  lightbox.hidden = true;
  lightboxImage.src = "";
  setOverlayScroll();
};

lightboxClose?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

const openLogin = () => {
  if (!loginModal) return;
  loginModal.hidden = false;
  setOverlayScroll();
  loginModal.querySelector("input")?.focus();
};

const closeLogin = () => {
  if (!loginModal) return;
  loginModal.hidden = true;
  setOverlayScroll();
  loginButton?.focus();
};

loginButton?.addEventListener("click", () => {
  closeMenu();
  openLogin();
});
loginClose?.addEventListener("click", closeLogin);
loginModal?.addEventListener("click", (event) => {
  if (event.target === loginModal) closeLogin();
});
loginForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  window.location.href = "app.html";
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
    closeLightbox();
    closeLogin();
  }
});
