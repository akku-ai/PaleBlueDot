import { useNavigate } from "react-router-dom";
import png10 from "../assets/10.png";
import png8 from "../assets/8.png";
import png9 from "../assets/9.png";
import akash from "../assets/Akash.svg";
import esg1 from "../assets/esg1.jpg";
import esg2 from "../assets/esg2.jpg";
import esg3 from "../assets/esg3.jpg";
import Harish from "../assets/Harish.jpeg";
import mam from "../assets/mam.jpg";
import Navonil from "../assets/Navonil.png";
import pale from "../assets/palebluedot.jpg";
import repo from "../assets/Picture4.png";
import shishir from "../assets/Shishir.jpg";
import v from "../assets/V.png";
import { handleProductClick } from "../utils/navigation";

const About = ({ userName }) => {
  const navigate = useNavigate();

  return (
    <div className="relative">
      {/* Hero Section */}
      <div className="relative px-10 py-7 lg:h-[700px] 2xl:h-[768px] bg-[#003479] flex flex-col items-center justify-center text-center text-white">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-800 tracking-wide ">
          Welcome to the Pale Blue Dot 
        </h1>
        <p className="pt-12 text-xl max-w-4xl leading-relaxed pb-20 ">
          At Pale Blue Dot, we offer a streamlined solution for generating
          carbon footprint and sustainability reports tailored for the chemical
          industry. Our platform aligns your ESG efforts with global standards,
          making sustainability reporting easy, impactful, and insightful.
        </p>

        <button
          onClick={() =>
            handleProductClick(
              navigate,
              userName,
              "/services",
              "target-section"
            )
          }
          className="bg-[#00C2CB] text-white py-2 px-16 rounded-3xl font-700 "
        >
          GET STARTED
        </button>
      </div>

      {/* What does Pale Blue Dot mean? */}
      <div className="bg-[#00c2cb] lg:h-[700px] 2xl:h-[768px] flex flex-col md:flex-row">
        {/* Text Section */}
        <div className="w-full md:w-1/2 p-6 lg:p-24 lg:ml-14 flex flex-col justify-center">
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold mb-6 text-white">
            What does Pale <br className="hidden sm:block" /> Blue Dot mean?
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-white font-bold">
            Pale Blue Dot is a photograph of Earth taken by the Voyager 1 space
            probe from 6 billion kms and the scientist Carl Sagan said "this
            distant image of our tiny world - to me, it underscores our
            responsibility to deal more kindly and compassionately with one
            another and to preserve and cherish that pale blue dot, the only
            home we've ever known."
            <span className="block ">
              That's what we're trying to do: preserve the only home we know.
            </span>
          </p>
        </div>

        {/* Image Section */}
        <div className="w-full md:w-1/2 flex flex-col justify-center p-6 md:p-0 items-start">
          {pale && (
            <img
              src={pale}
              alt="Pale Blue Dot"
              className="w-full max-w-[32rem] h-auto md:h-[28rem] object-cover rounded-md shadow-md "
            />
          )}
        </div>
      </div>

      {/* About Us */}
      <div className="bg-[#003479] lg:h-[700px] 2xl:h-[768px] flex flex-col lg:flex-row md:flex-row">
        {/* Image Grid Section */}
        <div className="w-full md:w-1/2 p-4 md:p-0 flex justify-center items-center lg:ml-8">
          <div className="w-full md:w-10/12 h-[400px] md:h-4/6 flex flex-row gap-2">
            <div className="w-1/2 h-full flex flex-col gap-2">
              <div className="w-full h-1/2">
                <img
                  className="w-full h-full object-cover"
                  src={esg2}
                  alt="ESG Image 2"
                />
              </div>
              <div className="w-full h-1/2">
                <img
                  className="w-full h-full object-cover"
                  src={esg3}
                  alt="ESG Image 3"
                />
              </div>
            </div>
            <div className="w-1/2 h-full">
              <img
                className="w-full h-full object-cover"
                src={esg1}
                alt="ESG Image 1"
              />
            </div>
          </div>
        </div>

        {/* Text Section */}
        <div className="w-full md:w-1/2 text-white flex flex-col justify-center p-6 md:pl-8 lg:pr-48 md:pr-20">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold mb-4">
            ABOUT US
          </h1>
          <div className="text-base md:text-lg text-justify">
            <p>
              Pale Blue dot is a tech company with expertise in chemistry and
              sustainability. We aim to empower organisations to meet current
              needs without compromising future generations. We focus on
              accountability, transparency and driving sustainable actions.
            </p>
            <p className="mt-8">
              Our mission is to empower small and medium-sized enterprises in
              the chemical and materials manufacturing sector to confidently
              navigate the complexities of Environmental, Social, and Governance
              (ESG) reporting and sustainable strategy development.
            </p>
          </div>
        </div>
      </div>

      {/* What We Stand For */}
      <div className="bg-[#003479]  py-12 text-center lg:h-[800px] px-7 md:px-24  ">
        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-800 text-white  py-2 lg:py-6">
          What We Stand For
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap:10 sm:gap-28  pt-7">
          {/* Expertise */}

          <div className="flex flex-col text-white items-center space-y-4 sm:space-y-4 md:space-y-4">
            <img
              src={png8}
              alt="logoformat"
              className="h-24 sm:h-28 md:h-40 w-24 sm:w-32 md:w-36"
            />
            <h3 className="text-2xl font-700 mb-5 ">Our Expertise</h3>
            <p className="text-lg  text-left font-500">
              ESG data analysis and reporting. We provide customized solutions
              to help organizations navigate the complexities of sustainability.
            </p>
            <ul className="list-disc list-inside  text-lg font-500 text-left">
              <li>ESG data collection and analysis</li>
              <li>Customized ESG reporting solutions</li>
              <li>ESG benchmarking and ratings</li>
              <li>Sustainable Development Goals (SDG) alignment</li>
            </ul>
          </div>

          {/* Impact */}
          <div className="flex flex-col text-white items-center space-y-4 sm:space-y-4 md:space-y-4">
            <img
              src={png9}
              alt="logoformat"
              className="h-24 sm:h-28 md:h-40  w-24 sm:w-32 md:w-36"
            />
            <h3 className="text-2xl font-bold mb-5 ">Our Impact</h3>
            <p className="text-lg   text-left font-500">
              Pale Blue Dot is committed to driving measurable impacts across
              environmental, social, and governance practices. Our contibutions
              include:
            </p>
            <ul className="list-disc list-inside  text-lg  text-left font-500">
              <li>Reducing carbon footprints for clients</li>
              <li>Improving labor practices and human rights</li>
              <li>Enhancing transparency and accountability</li>
            </ul>
          </div>

          {/* Benchmark */}
          <div className="flex flex-col text-white items-center space-y-4 sm:space-y-4 md:space-y-4">
            <img
              src={png10}
              alt="logoformat"
              className="h-24 sm:h-28 md:h-40  w-24 sm:w-32 md:w-36"
            />
            <h3 className="text-2xl font-bold mb-5 ">Our Benchmark</h3>
            <p className="text-lg  text-left font-500">
              Pale Blue Dot aligns its efforts with global sustainability
              benchmarks and leading organizations to drive impactful ESG
              practices.
            </p>
            <ul className="list-disc list-inside  text-lg  text-left font-500">
              <li>United Nations Sustainability Development Goals</li>
              <li>Global Reporting Initiative</li>
              <li>UK Government GHG Conversion Factors</li>
            </ul>
          </div>
        </div>
      </div>

      {/* photo section */}
      <div className="lg:h-[700px] 2xl:h-[768px] bg-gradient-to-b from-[#00c2cb] to-[#003479] flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 h-[50vh] md:h-full">
          <img
            className="h-full w-full object-cover"
            src={repo}
            alt="reportIMG"
          />
        </div>
        <div className="w-full md:w-1/2 py-12 md:py-0 flex flex-col justify-center items-center">
          <div className="flex flex-col justify-center items-center w-11/12 md:w-2/3 gap-8 md:gap-12 px-4 md:px-0">
            <h1 className="font-800 text-3xl md:text-4xl lg:text-5xl text-left text-white ">
              Manage & simplify your sustainability reporting today.
            </h1>
            <button
              onClick={() =>
                handleProductClick(
                  navigate,
                  userName,
                  "/services",
                  "target-section"
                )
              }
              className="bg-[#003479] text-white py-2 px-8 md:px-16 rounded-3xl font-700 hover:bg-black  transition-colors"
            >
              GET STARTED
            </button>
          </div>
        </div>
      </div>

      {/* Our Team */}
   <div className="bg-[#00c2cb] py-10 px-4 sm:px-6 lg:px-10">
  {/* Heading */}
  <div className="h-[100px] sm:h-[200px] flex items-center justify-center">
    <h1 className="text-4xl md:text-5xl font-extrabold text-black text-center">
      Meet our team
    </h1>
  </div>

  {/* Team Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 sm:gap-10 lg:gap-12 justify-items-center text-center">
    {/* Team Member 1 */}
    <div className="w-full max-w-sm">
      <img
        src={mam}
        alt="Shashi Pandya"
        className="shadow-lg bg-white w-full h-64 sm:h-72 lg:h-72 object-cover mb-4 rounded-md transform transition-transform duration-300 hover:scale-105"
        loading="lazy"
      />
      <h2 className="text-xl md:text-2xl text-[#003479] font-extrabold p-2">
        Shashi Pandya
      </h2>
      <p className="text-[#003479] text-lg font-bold">
        Founder, Director
        <span className="text-[#003479] text-sm block font-semibold leading-relaxed mt-2">
          Experience in executing innovative Deep-Tech projects. Driving
          sustainability in the chemical/materials sector.
        </span>
      </p>
    </div>

    {/* Team Member 2 */}
    <div className="w-full max-w-sm">
      <img
        src={akash}
        alt="Akash Gupta"
        className="shadow-lg bg-white w-full h-64 sm:h-72 lg:h-72 object-cover object-top mb-4 rounded-md transform transition-transform duration-300 hover:scale-105"
        loading="lazy"
      />
      <h2 className="text-xl md:text-2xl text-[#003479] font-extrabold p-2">
        Akash Gupta
      </h2>
      <p className="text-[#003479] text-lg font-bold">
        Software Developer
        <span className="text-[#003479] text-sm block font-semibold leading-relaxed mt-2">
          Expertise in MERN stack, B. Tech in Computer Science
        </span>
      </p>
    </div>

    {/* Team Member 3 */}
    <div className="w-full max-w-sm">
      <img
        src={shishir}
        alt="Shishir Pratap Singh"
        className="shadow-lg bg-white w-full h-64 sm:h-72 lg:h-72 object-cover object-top mb-4 rounded-md transform transition-transform duration-300 hover:scale-105"
        loading="lazy"
      />
      <h2 className="text-xl md:text-2xl text-[#003479] font-extrabold p-2">
        Shishir Pratap Singh
      </h2>
      <p className="text-[#003479] text-lg font-bold">
        Software Developer
        <span className="text-[#003479] text-sm block font-semibold leading-relaxed mt-2">
          Expertise in MERN stack, B. Tech in Computer Science
        </span>
      </p>
    </div>

    {/* Team Member 4 */}
    <div className="w-full max-w-sm">
      <img
        src={v}
        alt="Vaishali Anand"
        className="shadow-lg bg-white w-full h-64 sm:h-72 lg:h-72 object-cover mb-4 rounded-md transform transition-transform duration-300 hover:scale-105"
        loading="lazy"
      />
      <h2 className="text-xl md:text-2xl text-[#003479] font-extrabold p-2">
        Vaishali Anand
      </h2>
      <p className="text-[#003479] text-lg font-bold">
        Marketing Manager
        <span className="text-[#003479] text-sm block font-semibold leading-relaxed mt-2">
          A Dev turned marketing wiz who is passionate about sustainability.
        </span>
      </p>
    </div>

    {/* Team Member 5 */}
    <div className="w-full max-w-sm">
      <img
        src={Harish}
        alt="Harish Sai Prasath"
        className="shadow-lg bg-white w-full h-64 sm:h-72 lg:h-72 object-cover mb-4 rounded-md transform transition-transform duration-300 hover:scale-105"
        loading="lazy"
      />
      <h2 className="text-xl md:text-2xl text-[#003479] font-extrabold p-2">
        Harish Sai Prasath
      </h2>
      <p className="text-[#003479] text-lg font-bold">
        Data Scientist
        <span className="text-[#003479] text-sm block font-semibold leading-relaxed mt-2">
          MSc Data Science, Newcastle University <br />
          B.E. in Computer Science and Engineering, Anna University.
        </span>
      </p>
    </div>

    {/* Team Member 6 */}
    <div className="w-full max-w-sm">
      <img
        src={Navonil}
        alt="Navonil Banerjee"
        className="shadow-lg bg-white w-full h-64 sm:h-72 lg:h-72 object-cover mb-4 rounded-md transform transition-transform duration-300 hover:scale-105"
        loading="lazy"
      />
      <h2 className="text-xl md:text-2xl text-[#003479] font-extrabold p-2">
        Navonil Banerjee
      </h2>
      <p className="text-[#003479] text-lg font-bold">
        Business Development Lead
         <span className="text-[#003479] text-sm block font-semibold leading-relaxed mt-2">
        MBA, Newcastle University Business School, UK 
B. Tech, Chemical Engineering, Vellore Institute OF Technology, India
        </span>
      </p>
    </div>
  </div>
</div>

    </div>
  );
};

export default About;
