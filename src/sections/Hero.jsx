import HeroExperience from "../components/hero-model/hero-experience";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Hero = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".hero-anim",
      {
        opacity: 0,
        y: 60,
        filter: "blur(10px)",
      },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out",
        delay: 0.5,
      },
    );

    gsap.fromTo(
      ".hero-3d-layout",
      {
        opacity: 0,
        filter: "brightness(0)",
      },
      {
        opacity: 1,
        filter: "brightness(1)",
        duration: 2,
        delay: 0.5,
        ease: "power2.inOut",
      },
    );
  });

  return (
    <section className="relative overflow-hidden" id="hero">
      {/* <div className="absolute top-0 left-0 z-10">
        <img src="/images/bg.png" alt="background" />
      </div> */}
      <div className="hero-layout">
        <figure className="absolute inset-0 w-full h-full">
          <div className="hero-3d-layout w-full h-full">
            <HeroExperience />
          </div>
        </figure>

        <div
          className="absolute inset-0 flex flex-col items-center justify-center text-center z-10 pointer-events-none px-5"
          style={{
            fontFamily: "Michroma",
          }}
        >
          <div className="flex flex-col items-center gap-4 max-w-5xl">
            <h1 className="hero-anim text-5xl md:text-7xl font-extrabold text-white tracking-wider uppercase">
              Jeswin
            </h1>
            <h2 className="hero-anim text-lg md:text-2xl text-white-50 font-medium tracking-wide">
              Full Stack Developer
            </h2>
          </div>
        </div>
      </div>
      {/* <AnimatedCounter /> */}
    </section>
  );
};

export default Hero;
