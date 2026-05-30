import React from "react";
import TitleHeader from "../components/header-title";
import { techStackIcons } from "../constants";
import TechIcon from "../components/models/tech-icon";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import * as THREE from "three";

const TechStack = () => {
  useGSAP(() => {
    gsap.utils.toArray(".tech-card").forEach((card) => {
      gsap.from(card, {
        opacity: 0,
        y: 100,
        scrollTrigger: {
          trigger: card,
          start: "top bottom",
          end: "bottom top",
        },
      });
    });
  }, []);

  return (
    <div id="skills" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader title={"My Tech Stack"} sub={"Skills"} />
        <div className="tech-grid">
          {techStackIcons.map((icon) => (
            <div
              key={icon.name}
              className="card card-border tech-card overflow-hidden group rounded-lg"
            >
              <div className="tech-card-content">
                <div className="tech-icon-wrapper">
                  <TechIcon model={icon} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechStack;
