import design from "../assets/Design.jpg";

const Design = () => {
  return (
    <div className="bg-[#00C2CB] w-full py-8 md:py-12 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Top Content Section */}
        <div className="flex flex-col lg:flex-row items-start justify-between gap-6 md:gap-12 py-10">
          {/* Left Side: Heading */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-white leading-tight tracking-tighter">
              Track & report your impact in minutes.
            </h2>
          </div>

          {/* Right Side: Paragraph */}
          <div className="w-full lg:w-1/2">
            <p className="text-white text-lg md:text-xl font-700 text-justify">
              Pale Blue Dot is designed to generate an AI powered report on your
              Environmental, Social and Governance impact and Sustainability
              Strategy. Our mission is to help businesses track their ESG impact
              and showcase their sustainability journey with science led data,
              in a guided manner.
            </p>
          </div>
        </div>

        {/* Image Section */}
        <div className="mt-6 md:mt-12">
          <img
            src={design}
            alt="Coding"
            className="w-full h-auto max-h-[500px] object-contain rounded-lg shadow-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default Design;
