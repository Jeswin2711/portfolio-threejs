import React from "react";

const Button = ({ className, id, text }) => {
  const handleBtnClick = (e) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target && id) {
      const offset = window.innerHeight * 0.15;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({
        top,
        behavior: "smooth",
      });
    }
  };

  return (
    <a
      key={text}
      className={`${className} cta-wrapper`}
      onClick={handleBtnClick}
    >
      <div className="cta-button group">
        <div className="bg-circle" />
        <p className="text">{text}</p>
        <div className="arrow-wrapper">
          <img src="/images/arrow-down.svg" alt="arrow" />
        </div>
      </div>
    </a>
  );
};

export default Button;
