import { avatar1, avatar2 } from "../assets/images"

/* Components */
import { ButtonPrimary, ButtonOutLine } from "./Button"
import SpinningBadge from "./SpinningBadge"

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 lg:pt-36 min-h-screen flex items-center"
    >
      {/* Content */}
      <div className="container relative z-10">
        <div className="max-w-xl">
          <div className="flex items-center gap-3">
            <figure className="img-box w-9 h-9 rounded-lg">
              <img
                src={avatar2}
                alt="Portrait of Micheal Giwa"
                width={80}
                height={80}
                className="img-cover"
              />
            </figure>
            <div className="flex items-center gap-1.5 text-zinc-300 text-sm tracking-wide">
              <span className="relative w-2 h-2 rounded-full bg-emerald-400">
                <span className="absolute inset-0 w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              </span>
              Available for work
            </div>
          </div>

          <h2 className="headline-1 max-w-[15ch] sm:max-w-[20ch] mt-5 mb-8 lg:mb-10">
            Hello! I am Micheal (Mitch), A Software Engineer.
          </h2>

          <div className="flex items-center gap-3">
            <ButtonPrimary
              href="/cv.pdf"
              target="_blank"
              label="Download CV"
              icon="download"
            />

            <ButtonOutLine
              href="#about"
              label="Scroll down"
              icon="arrow_downward"
            />
          </div>
        </div>
      </div>
      <SpinningBadge
        label="HIRE ME"
        href="#contact"
        classes="absolute bottom-6 right-5 md:bottom-8 md:right-10 lg:bottom-10 lg:right-14 z-10"
      />
    </section>
  )
}

export default Hero