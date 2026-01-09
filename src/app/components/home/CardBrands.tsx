import React from 'react';

interface CardBrandsProps {
  id: string;
  title: string;
  description: string;
}

export const CardBrands = ({ id, title, description }: CardBrandsProps) => {
  return (
    <div>
      <div className="p-5 lg:m-10">
        <div className="flex items-end">
          <h1 className="text-white opacity-25 relative z-10 text-6xl font-bold">{id}</h1>
          <p className="text-white relative z-10 -ml-6 mb-1 text-title font-commissioner">
            {title}
          </p>
        </div>
        <div className="mt-5">
          <p className="text-white text-normal font-commissioner">{description}</p>
        </div>
      </div>
    </div>
  );
};
