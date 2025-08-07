import React from 'react';

const Title = ({ title, subTitle, align = 'center', font = 'font-playfair' }) => {
  const alignmentClasses = align === 'left'
    ? 'items-start text-left'
    : 'items-center text-center';

  return (
    <div className={`flex flex-col ${alignmentClasses}`}>
      <h1 className={`text-3xl md:text-[40px] font-semibold ${font}`}>{title}</h1>
      <p className="text-sm md:text-base text-gray-500/90 mt-3 max-w-2xl">
        {subTitle}
      </p>
    </div>
  );
};

export default Title;
