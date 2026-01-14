import React from 'react';
import river from "../assets/7161412.jpg";
import r from "../assets/SDG.png";



const Aligned = () => {
  return (
    <>
<div className="text-center mb-15">
<h2 className="text-3xl sm:text-5xl lg:text-6xl tracking-wide font-bold mt-10">
    Aligned With:
    </h2>
</div>
<div className="flex justify-center space-x-4 mt-10"> {/* Use flexbox for horizontal alignment */}
  <div className="p-4"> {/* Padding around the image box */}
    <div className="relative w-32 h-32"> {/* Create a circular container */}
      <img 
        src={river} 
        alt="Coding" 
        className="absolute inset-0 w-full h-full object-cover rounded-full" // Use object-cover to maintain aspect ratio
      />
    </div>
  </div>
  
  <div className="p-4"> {/* Padding around the image box */}
    <div className="relative w-32 h-32"> {/* Create a circular container */}
      <img 
        src={r} 
        alt="Coding" 
        className="absolute inset-0 w-full h-full object-cover rounded-full" // Use object-cover to maintain aspect ratio
      />
    </div>
  </div>
</div>


   </>
  );
};

export default Aligned;
