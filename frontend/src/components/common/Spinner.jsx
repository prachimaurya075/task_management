import React from 'react';

// This is a simple loading spinner component to indicate that
// something is being loaded, like fetching data from an API.
const Spinner = () => {
  return (
    // Centering container
    <div className="flex justify-center items-center my-16">
      {/* The spinner element */}
      <div
        className="
          h-16 w-16 
          border-8 border-gray-300 border-t-indigo-600 
          rounded-full 
          animate-spin
        "
      ></div>
    </div>
  );
};

export default Spinner;
