import React from "react";
import { abilities } from "../constants";
import GlowCard from "../components/glow-card";
import TitleHeader from "../components/header-title";

const FeaturedCards = () => {
  return (
    <div className="w-full padding-x-lg">
      <TitleHeader title={"How I Work"} sub={"My Approach"} />
      <div className="mx-auto grid-3-cols md:mt-16 mt-8">
        {abilities.map((card, index) => (
          <GlowCard card={card} index={index}>
            <div className="size-14 flex items-center justify-center rounded-xl">
              <img src={card?.imgPath} alt={card?.title} />
            </div>
            <h3 className="text-white text-2xl font-semibold mt-2">
              {card?.title}
            </h3>
            <p className="text-white-50 text-lg mt-2">{card?.desc}</p>
          </GlowCard>
        ))}
      </div>
    </div>
  );
};

export default FeaturedCards;
