import React from "react";
import { Link } from "react-router";

const CallToAction = ({
  title,
  description,
  primaryButtonText,
  primaryButtonLink,
  secondaryButtonText,
  secondaryButtonLink,
  className = "",
}) => {
  return (
    <div className={`max-w-4xl mx-auto text-center ${className}`}>
      <h2 className="text-4xl font-bold text-gray-800 mb-6">{title}</h2>
      <p className="text-xl text-gray-600 mb-8">{description}</p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        {primaryButtonText && primaryButtonLink && (
          <Link to={primaryButtonLink} className="btn btn-primary btn-lg">
            {primaryButtonText}
          </Link>
        )}
        {secondaryButtonText && secondaryButtonLink && (
          <Link to={secondaryButtonLink} className="btn btn-outline btn-lg">
            {secondaryButtonText}
          </Link>
        )}
      </div>
    </div>
  );
};

export default CallToAction;
