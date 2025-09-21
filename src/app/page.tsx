import React from 'react';

const HomePage = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to MealMania</h1>
      <p className="mb-6">Discover delicious recipes and culinary inspirations!</p>

      {/* Small Banner Image */}
      <img
        src="/imag.jpeg"      // public folder me image
        alt="Delicious Food"
        className="mx-auto rounded-lg shadow-lg w-64 h-40 object-cover"
      />
    </div>
  );
};

export default HomePage;
