// Demo videos play on their own, except for visitors who asked the system
// for less motion: they get the first frame and controls to start it.
(() => {
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  for (const video of document.querySelectorAll("video[autoplay]")) {
    video.removeAttribute("autoplay");
    video.pause();
    video.controls = true;
  }
})();
