import React from "react";
import { Link } from "react-router";

const CategoryCard = ({ name, icon, count, link, className = "" }) => {
  return (
    <Link
      to={link || `/quotes?category=${encodeURIComponent(name)}`}
      className={`card bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 ${className}`}
    >
      <div className="card-body text-center">
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="card-title justify-center text-gray-800 mb-2">{name}</h3>
        {count && <p className="text-gray-600">{count} quotes</p>}
      </div>
    </Link>
  );
};

export default CategoryCard;
