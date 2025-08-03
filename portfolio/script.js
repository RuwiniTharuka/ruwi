// Example: simple scroll animation (can use AOS or GSAP for more)
window.addEventListener("scroll", () => {
  document.querySelectorAll("section").forEach((sec) => {
    const rect = sec.getBoundingClientRect();
    if (rect.top < window.innerHeight - 150) {
      sec.classList.add("visible");
    }
  });
});
