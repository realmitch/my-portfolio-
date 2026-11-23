import { css3, expressjs, figma, javascript, mongodb, nodejs, react, tailwindcss } from "../assets/images";
import SkillCard from "./SkillCard";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const skillItem = [
  {
    imgUrl: figma,
    label: 'Figma',
    desc: 'Design tool'
  },
  {
    imgUrl: css3,
    label: 'CSS',
    desc: 'User Interface'
  },
  {
    imgUrl: javascript,
    label: 'JavaScript',
    desc: 'Interaction'
  },
  {
    imgUrl: nodejs,
    label: 'NodeJS',
    desc: 'Web Server'
  },
  {
    imgUrl: expressjs,
    label: 'ExpressJS',
    desc: 'Node Framework'
  },
  {
    imgUrl: mongodb,
    label: 'MongoDB',
    desc: 'Database'
  },
  {
    imgUrl: react,
    label: 'React',
    desc: 'Framework'
  },
  {
    imgUrl: tailwindcss,
    label: 'TailwindCSS',
    desc: 'User Interface'
  },
];

const Skill = () => {
  const grid = useRef(null);

  useGSAP(() => {
    const cards = gsap.utils.toArray(".skill-card");

    cards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { autoAlpha: 0, y: 40 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          delay: (i % 4) * 0.08,
          scrollTrigger: {
            trigger: card,
            start: "top 92%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  }, { scope: grid });

  return (
    <section className="section">
        <div className="container">

            <h2 className="headline-2 reveal-up">
                Essential Tools That I use
            </h2>
            <p className="text-zinc-400 mt-3 mb-8 max-w-[50ch] reveal-up">
                Discover the powerful tools and technologies I use to create exceptional, high-performing websites & applications.
            </p>

            <div ref={grid} className="grid gap-3 grid-cols-[repeat(auto-fill,_minmax(250px,_1fr))]">
                {
                  skillItem.map(({ imgUrl, label, desc }, key) => 
                  (
                    <SkillCard 
                      key={key}
                      imgUrl={imgUrl}
                      label={label}
                      desc={desc}
                      classes="skill-card"
                    />
                  ))
                }
            </div>
        </div>

    </section>
  )
}

export default Skill