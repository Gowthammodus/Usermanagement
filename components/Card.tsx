
import React from 'react';
import { Link } from 'react-router-dom';

interface CardProps {
  title: string;
  description: string;
  linkTo: string;
  icon: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, description, linkTo, icon }) => {
  return (
    <Link
      to={linkTo}
      className="block bg-brand-surface p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1"
    >
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 text-brand-primary bg-brand-light p-3 rounded-full">
          {icon}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-brand-text-primary">{title}</h3>
          <p className="mt-1 text-brand-text-secondary">{description}</p>
        </div>
      </div>
    </Link>
  );
};

export default Card;
