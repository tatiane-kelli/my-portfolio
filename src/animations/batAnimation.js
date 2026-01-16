import { gsap } from "gsap";

export function playBatTransition(onComplete) {
  const tl = gsap.timeline({
    onComplete
  });

  tl
    .set("#bat-overlay", { opacity: 1 })
    .set("#bat", {
      x: -200,
      y: window.innerHeight + 200,
    })
    .to("#bat", {
      x: window.innerWidth + 200,
      y: -200,
      duration: 1,
      ease: "power2.inOut",
    })
    .to("#bat-overlay", {
      opacity: 0,
      duration: 0.2,
    });
}
