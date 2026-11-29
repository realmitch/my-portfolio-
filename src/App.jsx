import { Header, Hero, Process, About, Skill, Work, Review, Contact, Footer } from "./components";

import { Micheal } from "./assets/images";

import { ReactLenis, useLenis} from 'lenis/react'
import { gsap } from "gsap";
    
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  useLenis(ScrollTrigger.update)

  useGSAP(() => {
    const elements = gsap.utils.toArray('.reveal-up');
    
    elements.forEach((element) => {
      gsap.to(element, {
        scrollTrigger: {
          trigger: element,
          start: '-200 bottom',
          end: 'bottom 80%',
          scrub: true,
        },
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power2.out'
      })
    });
  })

  return (
    <ReactLenis root>
      <Header />
      <main>
        <div className="relative">
          {/* Shared background: stays in view while the sections scroll over it */}
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="sticky top-0 h-screen">
              <div
                className="absolute inset-0 bg-cover bg-no-repeat bg-[position:65%_top] lg:bg-contain lg:bg-right-top"
                style={{ backgroundImage: `url(${Micheal})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-zinc-900/95 via-zinc-900/80 to-zinc-900/60" />
            </div>
          </div>

          {/* Fade into the Skills section */}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-zinc-900 to-transparent pointer-events-none" aria-hidden="true" />

          <div className="relative z-10">
            <Hero />
            <Process />
            <About />
          </div>
        </div>

        <Skill />
        <Work />
        <Review />
        <Contact />
      </main>
      <Footer />
    
    </ReactLenis>  
  )
}

export default App;