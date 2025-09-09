import React from "react";

const Section = ({
  title,
  subtitle,
  children,
  className = "",
  backgroundColor = "bg-white",
  titleColor = "text-gray-800",
  subtitleColor = "text-gray-600",
}) => {
  return (
    <section className={`py-20 px-4 ${backgroundColor} ${className}`}>
      <div className="max-w-6xl mx-auto">
        {(title || subtitle) && (
          <div className="text-center mb-16">
            {title && (
              <h2 className={`text-4xl font-bold ${titleColor} mb-4`}>
                {title}
              </h2>
            )}
            {subtitle && (
              <p className={`text-xl ${subtitleColor}`}>{subtitle}</p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
};

export default Section;
