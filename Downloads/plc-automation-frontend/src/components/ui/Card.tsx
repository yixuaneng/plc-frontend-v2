import React from "react";

interface Props {
  title: string;
  description: string;
}

const Card: React.FC<Props> = ({ title, description }) => {
  return (
    <div className="bg-white shadow-sm hover:shadow-md transition rounded-lg p-6 border border-gray-100">
      <h3 className="text-lg font-semibold text-primary mb-3">
        {title}
      </h3>
      <p className="text-gray-600 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
};

export default Card;