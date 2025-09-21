import React from 'react';

const AboutPage = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">About MealMania</h1>
      <p className="mb-4">
        MealMania is your go-to website for delicious recipes, cooking tips, and culinary inspiration. 
        Explore our curated recipes and make every meal special!
      </p>

      {/* Small Image */}
      <img
        src="/img.jpeg"        // public folder me image
        alt="Delicious Recipe"
        className="mx-auto rounded-lg shadow-md w-40 h-40 object-cover"
      />
    </div>
  );
};

export default AboutPage;
