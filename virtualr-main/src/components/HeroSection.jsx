import tri from "../assets/ture1.svg";
import { useNavigate } from "react-router-dom";
import drop from "../assets/sdrop.svg";
import { handleProductClick } from "../utils/navigation"; 

const HeroSection = ({ userName }) => {
  const navigate = useNavigate();


  return (
    <section className="relative bg-[#00c2cb] lg:h-[700px] 2xl:h-[768px] 2xl:px-20">
      <div className="container mx-auto px-4 md:px-6 lg:px-16 flex flex-col lg:flex-row items-center justify-between py-8">
        <div className="w-full lg:w-1/2 text-left lg:pr-8 max-w-xl">
          <h1 className="text-4xl sm:text-5xl lg:text-7xl tracking-wide text-white font-800 ">
            Simplified
            <span className="block mt-2">Sustainability</span>
            <span className="block mt-2">Reporting.</span>
          </h1>

          <p className="mt-5 lg:mt-10 text-lg sm:text-xl lg:text-2xl text-[#003479] font-700 leading-snug">
            Focused on the chemical & <br/>advanced materials companies.
          </p>

          <div className="mt-10 lg:mt-24 flex flex-wrap gap-4 sm:gap-6">

            <button
              onClick={() => handleProductClick(navigate, userName, "/services", "target-section")}
              className="w-full sm:w-auto py-3 px-6 rounded-3xl bg-[#003479] text-white text-sm md:text-base tracking-widest hover:bg-[#002a61] transition-colors duration-300"
            >
              START YOUR JOURNEY
            </button>

            <button
              onClick={() => navigate("/docs")}
              className="w-full sm:w-auto py-3 px-6 rounded-3xl bg-[#003479] text-white text-sm md:text-base tracking-widest hover:bg-[#002a61] transition-colors duration-300"
            >
              DOCUMENTATION
            </button>
          </div>
        </div>

        <div className="w-full lg:w-1/2 mt-2 lg:mt-4 relative">
          <div className="flex justify-center lg:justify-end relative">
            <img
              src={tri}
              alt="ESG Graphic"
              className="w-full max-w-[500px] h-auto object-contain"
            />
            <div className="absolute right-16 bottom-0">
              <img src={drop} alt="SP Droplet" className="w-48 h-56" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
