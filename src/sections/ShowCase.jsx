import React, { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { myProjects } from "../constants";
import GlowCard from "../components/glow-card";
import TitleHeader from "../components/header-title";

gsap.registerPlugin(ScrollTrigger);

const ShowCase = () => {
  const sectionRef = useRef(null);
  const project1Ref = useRef(null);
  const project2Ref = useRef(null);
  const project3Ref = useRef(null);
  const contentRef = useRef(null);
  const [showAll, setShowAll] = useState(false);

  // The 3 main projects requested
  const mainProj1 = myProjects[0]; // Real Estate
  const mainProj2 = myProjects[7]; // B2B Ecommerce Product
  const mainProj3 = myProjects[4]; // Customized LMS

  useGSAP(() => {
    const projects = [
      project1Ref.current,
      project2Ref.current,
      project3Ref.current,
    ];
    gsap.fromTo(
      sectionRef.current,
      {
        opacity: 0,
      },
      {
        opacity: 1,
        duration: 1,
        ease: "power2.inOut",
      },
    );
    projects.forEach((card, index) => {
      if (!card) return;
      gsap.fromTo(
        card,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power2.inOut",
          stagger: 0.2,
          delay: 0.3 * index,
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        },
      );
    });
  }, []);

  useGSAP(() => {
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" }
      );
    }
  }, [showAll]);

  return (
    <div id="work" className="app-showcase flex-col" ref={sectionRef}>
      <div className="w-full flex flex-col items-center gap-4">
        <TitleHeader title={"Featured Projects"} sub={"Work"} />
        <button
          onClick={() => setShowAll(!showAll)}
          className="text-white-50 hover:text-white underline underline-offset-4 transition-colors duration-300 md:text-lg"
        >
          {showAll ? "Show Less" : "View All Projects"}
        </button>
      </div>
      <div className="w-full md:mt-12 mt-6" ref={contentRef}>
        {/* Pinterest-style Grid for All Projects */}
        {showAll ? (
          <div className="columns-1 md:columns-3 lg:columns-4 gap-6 space-y-6">
            {myProjects.map((project, index) => (
              <GlowCard card={project} index={index}>
                <div className="relative w-full rounded-lg overflow-hidden bg-black-200">
                  <img
                    src={project.imgPath}
                    alt={project.title}
                    className="w-full h-auto object-cover rounded-lg hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex flex-col gap-2 p-2">
                  <h2 className="text-xl md:text-2xl font-semibold text-white line-clamp-2">
                    {project.title}
                  </h2>
                  <p className="text-white-50 text-base leading-relaxed line-clamp-4">
                    {project.desc}
                  </p>
                </div>
              </GlowCard>
            ))}
          </div>
        ) : (
          <div className="showcaselayout">
            <div className="first-project-wrapper" ref={project1Ref}>
              <div className="image-wrapper">
                <img src={mainProj1.imgPath} alt={mainProj1.title} />
              </div>
              <div className="text-content">
                <h2>{mainProj1.title}</h2>
                <p className="text-white-50 md:text-xl">{mainProj1.desc}</p>
              </div>
            </div>
            <div className="project-list-wrapper overflow-hidden">
              <div className="project" ref={project2Ref}>
                <div className="image-wrapper">
                  <img src={mainProj2.imgPath} alt={mainProj2.title} />
                </div>
                <h2>{mainProj2.title}</h2>
                <p className="text-white-50 text-sm mt-2 line-clamp-3">
                  {mainProj2.desc}
                </p>
              </div>
              <div className="project" ref={project3Ref}>
                <div className="image-wrapper">
                  <img src={mainProj3.imgPath} alt={mainProj3.title} />
                </div>
                <h2>{mainProj3.title}</h2>
                <p className="text-white-50 text-sm mt-2 line-clamp-3">
                  {mainProj3.desc}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShowCase;
