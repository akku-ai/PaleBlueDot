import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from "../assets/logo2.jpg";

const resourcesLinks = [
  { to: "/docs", text: "Documentation" },
  { to: "/privacy", text: "Privacy Policy" },
  { to: "/terms", text: "Terms of use" },
  { to: "/disclaimer", text: "Disclaimer" },
];

const platformLinks = [
  { to: "/services#target-section", text: "Pricing" },
  { to: "/services#feature-info", text: "Features" },
];

const FooterSection = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/10 lg:border-none">
      <button
        className="flex w-full items-center justify-between py-4 lg:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-700 text-white">{title}</span>
        <svg
          className={`h-5 w-5 transform text-white transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>
      <div
        className={`transform overflow-hidden transition-all duration-300 lg:block ${
          isOpen ? 'max-h-96' : 'max-h-0 lg:max-h-full'
        }`}
      >
        <h3 className="hidden lg:block text-lg font-semibold text-white mb-4">{title}</h3>
        {children}
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <footer className="bg-[#00C2CB]  border-t-2 border-white lg:h-[568px] px-4 md:px-8 lg:px-20 py-6 lg:py-9">
      {/* Logo and Tagline Section */}
      <div className="flex flex-col lg:flex-row items-center lg:items-start lg:justify-between space-y-4 lg:space-y-0 mb-8 lg:mb-12">
        <div className="w-full lg:w-[40%]">
          <img
            className="h-24 lg:h-48 lg:pr-52 w-full object-contain"
            src={logo}
            alt="Logo"
          />
        </div>
        <div className="lg:w-[60%] text-center lg:text-left lg:pl-8">
          <h1 className="text-xl sm:text-2xl lg:text-3xl text-white font-700 lg:font-normal lg:pt-14">
            Work with us, as we try and preserve the only
            <br className="hidden lg:block" /> home we know. Our Pale Blue Dot.
          </h1>
        </div>
      </div>
      {/* Navigation Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8 lg:pl-20">
        <FooterSection title="Connect with us">
          <ul className="space-y-1 ">
            <li > <a href="https://x.com/PaleBlueDotUK" target="_blank" rel="noopener noreferrer" className="text-white hover:text-white/80">
        Twitter
      </a> </li>
            <li > <a href="https://www.linkedin.com/showcase/palebluedotuk/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-white/80">
        LinkedIn
      </a></li>
          </ul>
        </FooterSection>
        <FooterSection title="Our locations">
          <div className="text-white ">
            <p>
              Salvus House <br />
              Aykley Heads,
              <br /> Durham, DH1 5TS, <br /> United Kingdom.
            </p>
          </div>
        </FooterSection>
        <FooterSection title="Resources">
          <ul className="space-y-1 ">
            {resourcesLinks.map((link, index) => (
              <li key={index}>
                <Link
                  to={link.to}
                  className="text-white hover:text-white/80 transition-colors duration-300"
                >
                  {link.text}
                </Link>
              </li>
            ))}
          </ul>
        </FooterSection>
        <FooterSection title="Platform">
  <ul className="space-y-1">
    {platformLinks.map((link, index) => (
      <li key={index}>
        <Link
  to={link.to}
  state={{ scrollTo: link.to.split("#")[1] }}
  className="text-white hover:text-white/80 transition-colors duration-300"
>
  {link.text}
</Link>
      </li>
    ))}
  </ul>
</FooterSection>
      </div>
      {/* Footer Bottom */}
      <div className="mt-8 lg:mt-16 text-sm text-white font-semibold lg:pl-20 flex flex-col lg:flex-row items-start lg:justify-between space-y-4 lg:space-y-0">
  <p>hello@palebluedot.world</p>
  <p className="lg:text-right">© 2025 by Spinnovate Limited. All rights reserved.</p>
</div>

    </footer>
  );
};

export default Footer;