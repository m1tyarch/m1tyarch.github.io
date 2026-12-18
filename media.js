// Demo carousels: the slide in view plays from its start, the others wait.
// Visitors who asked the system for less motion keep the controls and
// start a video themselves. Without this script every video has controls
// and the track still scrolls and snaps.
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  for (const carousel of document.querySelectorAll("[data-carousel]")) {
    const track = carousel.querySelector(".carousel-track");
    const slides = [...carousel.querySelectorAll(".carousel-slide")];
    const controls = carousel.querySelector(".carousel-controls");
    const dotsBox = carousel.querySelector(".carousel-dots");
    const [prev, next] = carousel.querySelectorAll("[data-step]");
    let current = 0;

    const dots = slides.map((slide, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `${carousel.dataset.dotLabel} ${i + 1}`);
      dot.addEventListener("click", () => show(i));
      dotsBox.append(dot);
      return dot;
    });

    const show = (i) => {
      const slide = slides[Math.max(0, Math.min(i, slides.length - 1))];
      // Centred: on wide screens a slide is narrower than the track.
      track.scrollTo({
        left: slide.offsetLeft - track.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2,
        behavior: reduceMotion ? "auto" : "smooth",
      });
    };

    const markCurrent = (i) => {
      current = i;
      dots.forEach((dot, k) => dot.setAttribute("aria-current", String(k === i)));
      slides.forEach((slide, k) => slide.classList.toggle("is-current", k === i));
      prev.disabled = i === 0;
      next.disabled = i === slides.length - 1;
    };

    // The edge of a neighbour peeking in is a way to it, too.
    slides.forEach((slide, i) =>
      slide.addEventListener("click", () => {
        if (i !== current) show(i);
      }),
    );

    prev.addEventListener("click", () => show(current - 1));
    next.addEventListener("click", () => show(current + 1));

    for (const video of carousel.querySelectorAll("video")) {
      if (!reduceMotion) video.controls = false;
    }

    // A slide counts as shown when most of it is on screen: in the track
    // and in the page. Only then does its video play. The ratio, not
    // isIntersecting: a neighbour's edge peeking in intersects too.
    const SHOWN = 0.6;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const i = slides.indexOf(entry.target);
          const video = entry.target.querySelector("video");
          if (entry.intersectionRatio >= SHOWN) {
            markCurrent(i);
            if (!reduceMotion) {
              video.preload = "auto";
              video.currentTime = 0;
              video.play().catch(() => {});
            }
          } else {
            video.pause();
          }
        }
      },
      { threshold: SHOWN },
    );
    slides.forEach((slide) => observer.observe(slide));

    markCurrent(0);
    controls.hidden = false;
    carousel.classList.add("is-ready");
  }
})();
