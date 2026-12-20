(() => {
  const portrait = document.querySelector(".hero-portrait");
  const configuredPortrait = portrait?.dataset.portraitSrc.trim();
  const placeholderAlt = portrait?.alt;
  const fallbackPortrait = "assets/portrait/portrait-placeholder.svg";

  if (portrait && configuredPortrait) {
    portrait.addEventListener("error", () => {
      portrait.src = fallbackPortrait;
      portrait.alt = placeholderAlt;
    }, { once: true });
    portrait.alt = portrait.dataset.portraitAlt || placeholderAlt;
    portrait.src = configuredPortrait;
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) return;

  const gsapReady = window.gsap && window.ScrollTrigger;

  if (gsapReady) {
    gsap.registerPlugin(ScrollTrigger);

    gsap.timeline({
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "+=110%",
        scrub: 1,
        pin: true,
        anticipatePin: 1
      }
    })
      .to(".hero-portrait", { yPercent: 24, scale: 0.72, xPercent: -48, transformOrigin: "50% 100%", ease: "none" }, 0)
      .to(".title-line:first-child", { xPercent: -14, yPercent: -25, ease: "none" }, 0)
      .to(".title-second", { xPercent: 16, yPercent: 24, ease: "none" }, 0)
      .to(".hero-stamp", { rotation: 65, xPercent: 75, yPercent: -80, ease: "none" }, 0)
      .to(".hero", { backgroundColor: "#253dff", color: "#f4f1e9", ease: "none" }, 0.68);

    gsap.timeline({
      scrollTrigger: {
        trigger: ".manifesto",
        start: "top top",
        end: "+=75%",
        scrub: 1,
        pin: true,
        anticipatePin: 1
      }
    })
      .fromTo(".manifesto-title span:nth-child(1)", { xPercent: -10, opacity: 0.35 }, { xPercent: 0, opacity: 1, ease: "none" }, 0)
      .fromTo(".manifesto-title span:nth-child(2)", { xPercent: 8, opacity: 0.35 }, { xPercent: 0, opacity: 1, ease: "none" }, 0.08)
      .fromTo(".manifesto-title span:nth-child(3)", { xPercent: -7, opacity: 0.35 }, { xPercent: 0, opacity: 1, ease: "none" }, 0.16)
      .fromTo(".manifesto-title span:nth-child(4)", { xPercent: 10, opacity: 0.35 }, { xPercent: 0, opacity: 1, ease: "none" }, 0.24);

    gsap.utils.toArray(".project-art").forEach((art) => {
      gsap.fromTo(art, { y: 35 }, {
        y: -35,
        ease: "none",
        scrollTrigger: { trigger: art, start: "top bottom", end: "bottom top", scrub: 0.6 }
      });
    });
  } else {
    const revealTargets = document.querySelectorAll(".project, .about-copy, .about-art, .service-row");
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    revealTargets.forEach((target) => {
      target.classList.add("reveal");
      observer.observe(target);
    });
  }
})();
