const tur = document.querySelector("feTurbulence");
const btn = document.querySelector(".btn-container");
const timeline = new gsap.timeline({
  paused: true,
  onUpdate() {
    tur.setAttribute("baseFrequency", `0 ${val.freq}`);
  },
});
const val = {
  freq: 0.1,
};

timeline.to(val, {
  freq: 0.4,
  duration: 0.1,
});
timeline.to(val, {
  freq: 0.000001,
  duration: 0.1,
});
btn.onmouseenter = () => timeline.restart();
