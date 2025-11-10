import React from "react";

const FeatureCard = ({ feature }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-6 text-center">
      <img
        src={feature.icon}
        alt={feature.title}
        className="w-12 h-12 mx-auto mb-4"
      />
      <h3 className="text-lg font-bold text-gray-800">{feature.title}</h3>
      <p className="text-gray-600 mt-2">{feature.description}</p>
    </div>
  );
};

export default FeatureCard;
