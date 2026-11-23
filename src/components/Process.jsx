import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { tag: "01 · Plan", title: "Start with the idea." },
  { tag: "02 · Build", title: "Turn it into clean code." },
  { tag: "03 · Ship", title: "Launch something fast." },
];

const Process = () => {
  const root = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray(".step");
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: `+=${items.length * 100}%`,
          scrub: true,
          pin: true,
        },
      });
      items.forEach((el, i) => {
        tl.fromTo(el, { opacity: 0, y: 60 }, { opacity: 1, y: 0 }, i);
        if (i < items.length - 1) tl.to(el, { opacity: 0, y: -60 }, i + 0.8);
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative h-screen">
      {steps.map(({ tag, title }) => (
        <div key={tag} className="step absolute inset-0 grid place-content-center container opacity-0">
          <p className="text-sky-400 text-sm tracking-widest mb-3">{tag}</p>
          <h2 className="headline-1">{title}</h2>
        </div>
      ))}
    </section>
  );
};

export default Process;