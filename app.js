const menuButton = document.querySelector(".mobile-menu");
const mobileNav = document.querySelector("#mobile-nav");
const imageDialog = document.querySelector(".image-dialog");
const toast = document.querySelector(".toast");
let toastTimer;

menuButton.addEventListener("click", () => {
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!expanded));
  mobileNav.hidden = expanded;
});

mobileNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    mobileNav.hidden = true;
    menuButton.setAttribute("aria-expanded", "false");
  }
});

document.querySelectorAll(".image-button").forEach((button) => {
  button.addEventListener("click", () => {
    imageDialog.querySelector("img").src = button.dataset.image;
    imageDialog.querySelector("p").textContent = button.dataset.caption || "";
    imageDialog.showModal();
  });
});

imageDialog.querySelector(".dialog-close").addEventListener("click", () => imageDialog.close());
imageDialog.addEventListener("click", (event) => {
  if (event.target === imageDialog) imageDialog.close();
});

document.querySelectorAll(".copy-button").forEach((button) => {
  button.addEventListener("click", async () => {
    const target = document.getElementById(`${button.dataset.copy}-code`);
    if (!target) return;
    try {
      await navigator.clipboard.writeText(target.textContent);
      showToast("Copied. Replace the example values before using it.");
    } catch (error) {
      console.error("Could not copy guide snippet:", error);
      showToast("Copy failed. Select and copy the code manually.");
    }
  });
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

const sections = [...document.querySelectorAll(".doc-section[id]")];
const navLinks = [...document.querySelectorAll(".side-link[href^='#']")];
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => link.classList.toggle("active", link.hash === `#${entry.target.id}`));
    });
  }, { rootMargin: "-20% 0px -65% 0px" });
  sections.forEach((section) => observer.observe(section));
}

document.addEventListener("keydown", (event) => {
  const active = document.activeElement;
  const typing = active && /^(INPUT|TEXTAREA)$/.test(active.tagName);
  if (event.key === "/" && !typing) {
    event.preventDefault();
    document.querySelector("#quickstart").scrollIntoView({ behavior: "smooth" });
  }
});
