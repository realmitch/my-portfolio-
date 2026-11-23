import { useRef } from "react";
import { people1, people2, people3, people4, people5, people6, people7, client1, client3, client4, } from "../assets/images";
import ReviewCard from "./ReviewCard";

import { ReactLenis} from 'lenis/react'
import { gsap } from "gsap";
    
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    content: 'Exceptional web development! Delivered a seamless, responsive site with clean code and great UX.',
    name: 'Sophia Ramirez',
    imgSrc: people1,
    company: 'PixelForge'
  },
  {
    content: 'Impressive work! Fast loading times, intuitive design, and flawless backend integration. Highly recommend.',
    name: 'Ethan Caldwell',
    imgSrc: client4,
    company: 'NexaWave'
  },
  {
    content: 'Outstanding developer! Built a robust site with perfect functionality. Efficient and detail-oriented.',
    name: 'Liam Bennett',
    imgSrc: client1,
    company: 'CodeCraft'
  },
  {
    content: 'Creative and skilled! Produced a modern, user-friendly site that exceeded expectations. Great communication.',
    name: 'Ademuyiwa Sodiq',
    imgSrc: client3,
    company: 'CoolioData'
  },
  {
    content: 'Professional work! Delivered on time, with a polished design and smooth user experience. Top-notch developer.',
    name: 'Samuel Oyebanji',
    imgSrc: people7,
    company: 'TechMosaic'
  },
  {
    content: 'Excellent project execution! High-quality code, responsive design, and exceptional problem-solving skills.',
    name: 'Jonathan',
    imgSrc: people6,
    company: 'Skyline Digital'
  }
];

const Review = () => {
  const section = useRef(null);

  useGSAP(() => {
    const track = section.current.querySelector('.scrub-slide');

    gsap.to(track, {
      x: () => -Math.max(0, track.scrollWidth - window.innerWidth + 32),
      ease: 'none',
      scrollTrigger: {
        trigger: section.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
  }, { scope: section });

  return (
    <section
     ref={section}
     id="reviews" 
     className="section overflow-hidden"
    >
        <div className="container">
            <h2 className="headline-2 mb-8 reveal-up">
                What clients say
            </h2>
            <div className="scrub-slide flex items-stretch gap-3 w-fit">
                {reviews.map(({ content, name, imgSrc, company}, key) => (
                  <ReviewCard 
                    key={key}
                    name={name}
                    imgSrc={imgSrc}
                    company={company}
                    content={content}
                  />
                ))}
            </div>
        </div>

    </section>
  )
}

export default Review