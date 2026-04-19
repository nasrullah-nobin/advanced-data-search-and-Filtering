import React from 'react';

const NotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
  
  <div className="text-6xl mb-4">🍽️</div>

  <h2 className="text-xl font-semibold text-gray-800">
    No food found
  </h2>

  <p className="text-gray-500 mt-2 max-w-sm">
    We couldn’t find any food matching your search or filter. Try adjusting your keywords or selecting a different category.
  </p>

  <button className="mt-5 px-5 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
    Reset Filters
  </button>

</div>
    );
};

export default NotFound;