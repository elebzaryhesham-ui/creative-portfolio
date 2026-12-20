(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = document.querySelector(".hero");
  const figure = document.querySelector(".hero-figure");
  const wordBack = document.querySelector(".word-back");
  const wordFront = document.querySelector(".word-front");

  if (!window.gsap || !window.ScrollTrigger || reducedMotion) return;

  gsap.registerPlugin(ScrollTrigger);

  gsap.timeline({
    scrollTrigger: {
      trigger: hero,
      start: "top top",
      end: "+=125%",
      scrub: 1,
      pin: true,
      anticipatePin: 1
    }
  })
    .to(figure, { yPercent: 28, scale: 0.62, xPercent: -92, transformOrigin: "50% 100%", ease: "none" }, 0)
    .to(wordBack, { xPercent: -19, yPercent: -35, scale: 1.2, ease: "none" }, 0)
    .to(wordFront, { xPercent: 19, yPercent: 38, scale: 0.9, clipPath: "inset(0 0 0 8%)", ease: "none" }, 0)
    .to(".hero-sticker", { rotation: 80, xPercent: 90, yPercent: -90, ease: "none" }, 0)
    .to(".orbit-one", { rotation: 70, scale: 1.4, opacity: 0.15, ease: "none" }, 0)
    .to(".orbit-two", { rotation: -55, scale: 0.75, opacity: 0.1, ease: "none" }, 0)
    .to(hero, { backgroundColor: "#304ffe", color: "#f5f2ea", ease: "none" }, 0.65);

  gsap.timeline({
    scrollTrigger: {
      trigger: ".manifesto",
      start: "top top",
      end: "+=85%",
      scrub: 1,
      pin: true,
      anticipatePin: 1
    }
  })
    .fromTo(".manifesto-title span:nth-child(1)", { xPercent: -12, opacity: 0.25 }, { xPercent: 0, opacity: 1, ease: "none" }, 0)
    .fromTo(".manifesto-title span:nth-child(2)", { xPercent: 10, opacity: 0.25 }, { xPercent: 0, opacity: 1, ease: "none" }, 0.08)
    .fromTo(".manifesto-title span:nth-child(3)", { xPercent: -8, opacity: 0.25 }, { xPercent: 0, opacity: 1, ease: "none" }, 0.15)
    .fromTo(".manifesto-title span:nth-child(4)", { xPercent: 12, opacity: 0.25 }, { xPercent: 0, opacity: 1, ease: "none" }, 0.22)
    .to(".manifesto-aside", { y: -18, rotation: -5, ease: "none" }, 0.25);

  gsap.utils.toArray(".project-art").forEach((art) => {
    gsap.fromTo(art, { y: 45 }, {
      y: -45,
      ease: "none",
      scrollTrigger: { trigger: art, start: "top bottom", end: "bottom top", scrub: 0.6 }
    });
  });

  gsap.from(".about-art", {
    rotation: -4,
    y: 80,
    ease: "none",
    scrollTrigger: { trigger: ".about-section", start: "top 75%", end: "center center", scrub: 1 }
  });
})();
