// Fade-in Hero Section
gsap.from("#hero-1 .overlay", {
  opacity: 0,
  y: 100,
  duration: 5.5,
  ease: "power4.out"
});

// Fade-in stacked hero buttons
gsap.utils.toArray(".hero-button").forEach(button => {
  gsap.from(button.querySelector(".overlay"), {
    opacity: 0,
    y: 100,
    duration: 1,
    ease: "power4.out",
    scrollTrigger: {
      trigger: button,
      start: "top 80%",
      toggleActions: "play none none none"
    }
  });
});
