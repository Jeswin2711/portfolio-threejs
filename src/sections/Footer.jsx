import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full section-padding border-t border-[#1C1C21] mt-20">
      <div className="w-full h-full md:px-10 md:py-5 py-2.5 px-5 flex md:flex-row flex-col justify-between items-center md:gap-5 gap-1">
        <p className="text-white-50 text-lg">
          &copy; {currentYear} Jeswin. All rights reserved.
        </p>
        <div className="flex items-center space-x-8">
          <a
            href="https://www.linkedin.com/in/jeswin2711/"
            target="_blank"
            rel="noreferrer"
            className="text-white-50 hover:text-white transition-colors duration-300 text-lg group flex items-center gap-2"
          >
            LinkedIn
            <span className="block w-0 group-hover:w-full transition-all duration-300 h-0.5 bg-white absolute bottom-[-4px]"></span>
          </a>
          <a
            href="https://github.com/Jeswin2711"
            target="_blank"
            rel="noreferrer"
            className="text-white-50 hover:text-white transition-colors duration-300 text-lg group flex items-center gap-2 relative"
          >
            GitHub
            <span className="block w-0 group-hover:w-full transition-all duration-300 h-0.5 bg-white absolute bottom-[-4px]"></span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
