import React from "react";

const StatsCard = ({ value, title, className = "" }) => {
  return (
    <div className={`stat ${className}`}>
      <div className="stat-value text-white">{value}</div>
      <div className="stat-title text-white opacity-80">{title}</div>
    </div>
  );
};

export default StatsCard;
