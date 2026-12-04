// Highlight the sidebar link of the section currently on screen
const links = document.querySelectorAll("nav a");

function setActive(id) {
  links.forEach((link) => {
    link.classList.toggle("on", link.getAttribute("href") === "#" + id);
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) setActive(entry.target.id);
    });
  },
  { rootMargin: "-30% 0px -60% 0px" }
);

document.querySelectorAll("main section").forEach((section) => observer.observe(section));

// The last section is short, so highlight "Contact" when the page reaches the bottom
window.addEventListener("scroll", () => {
  const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
  if (atBottom) setActive("contact");
});
