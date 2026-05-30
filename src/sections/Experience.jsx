import React from "react";
import TitleHeader from "../components/header-title";
import { expCards } from "../constants";
import GlowCard from "../components/glow-card";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  useGSAP(() => {
    gsap.utils.toArray(".timeline-card").forEach((card) =>
      gsap.from(card, {
        xPercent: -100,
        duration: 0.8,
        opacity: 0,
        transformOrigin: "left left",
        ease: "power1.out",
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
        },
      }),
    );
    gsap.utils.toArray(".expText").forEach((text) =>
      gsap.from(text, {
        opacity: 0,
        scrollTrigger: {
          trigger: text,
          start: "top 60%",
        },
      }),
    );
    gsap.to(".timeline", {
      transformOrigin: "bottom bottom",
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: ".timeline",
        start: "top center",
        end: "70% center",
        onUpdate: (self) => {
          gsap.to(".timeline", {
            scaleY: 1 - self.progress,
          });
        },
      },
    });
  }, []);

  return (
    <section
      id="experience"
      className="w-full md:mt-40 mt-20 section-padding xl:px-0"
    >
      <div className="w-full h-full md:px-20 px-5">
        <TitleHeader
          title={"Professional Work Experience"}
          sub={"My Career Overview"}
        />
        <div className="mt-32 relative">
          <div className="relative z-50 xl:space-y-32 space-y-10">
            {expCards.map((card, index) => (
              <div className="exp-card-wrapper" id={card.title}>
                <div className="xl:w-2/6">
                  <GlowCard card={card} index={index} showStars></GlowCard>
                </div>
                <div className="xl:w-4/6">
                  <div className="flex items-start">
                    <div className="timeline-wrapper">
                      <div className="timeline" />
                      <div className="gradient-line w-1 h-full" />
                    </div>
                    <div className="expText flex xl:gap-20 md:gap-10 gap-5 relative z-30">
                      <div className="timeline-logo">
                        <img src={card.logoPath} alt={card.title} />
                      </div>
                      <div className="">
                        <h1 className="font-semibold text-3xl">{card.title}</h1>
                        <p className="my-5 text-white-50">{card.date}</p>
                        <p className="text-[#839cb5] italic">
                          Responsibilities
                        </p>
                        <ul className="list-disc ms-5 mt-5 flex flex-col gap-5 text-white-50">
                          {card.responsibilities.map((responsilbity) => (
                            <li key={responsilbity} className="text-lg">
                              {responsilbity}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
