import React from "react";
import { Link } from "react-router";

const Hero = ({
  title,
  subtitle,
  primaryButtonText,
  primaryButtonLink,
  secondaryButtonText,
  secondaryButtonLink,
  backgroundGradient = "from-green-600 to-blue-600",
}) => {
  return (
    <section
      className={`hero min-h-screen bg-gradient-to-r ${backgroundGradient} text-white`}
    >
      <div className="hero-content text-center">
        <div className="max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">{title}</h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">{subtitle}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {primaryButtonText && primaryButtonLink && (
              <Link to={primaryButtonLink} className="btn btn-primary btn-lg">
                {primaryButtonText}
              </Link>
            )}
            {secondaryButtonText && secondaryButtonLink && (
              <Link
                to={secondaryButtonLink}
                className="btn btn-outline btn-lg text-white border-white hover:bg-white hover:text-green-600"
              >
                {secondaryButtonText}
              </Link>
            )}
          </div>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          ></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
