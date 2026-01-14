import { useEffect, useState } from "react";
import exhibiting from "../assets/exhi.png";
import meetus from "../assets/meetus.png";
import news6 from "../assets/news1.jpg";
import news5 from "../assets/news2.jpg";
import news4 from "../assets/news3.jpg";
import news8 from "../assets/news8.jpg";
import pbdposter from "../assets/pbdposter.png";
import post11 from "../assets/post11.jpg";
import post12 from "../assets/post12.jpg";
import post131 from "../assets/post13.1.jpg";
import post132 from "../assets/post13.2.jpg";
import post133 from "../assets/post13.3.jpg";
import post134 from "../assets/post13.4.jpg";
import post135 from "../assets/post13.5.jpg";
import post141 from "../assets/post14.1.jpeg";
import post142 from "../assets/post14.2.jpeg";
import post143 from "../assets/post14.3.jpeg";
import post151 from "../assets/post15.1.jpeg";
import post152 from "../assets/post15.2.jpeg";
import post153 from "../assets/post15.3.jpeg";
import post154 from "../assets/post15.4.jpeg";
import post161 from "../assets/post16.1.jpeg";
import post162 from "../assets/post16.2.jpeg";
import post163 from "../assets/post16.3.jpeg";
import post164 from "../assets/post16.4.jpeg";
import post171 from "../assets/post17.1.jpeg";
import post172 from "../assets/post17.2.jpeg";
import post173 from "../assets/post17.3.jpeg";
import post174 from "../assets/post17.4.jpeg";
import post14 from "../assets/post14.jpg";
import post8 from "../assets/post8.jpg";
import post9 from "../assets/post9.jpg";





function Events() {
    const images = [post131, post132, post133, post134, post135]; // your imported image variables
  const [currentIndex, setCurrentIndex] = useState(0);

   const images2 = [post141, post142, post143]; // your imported image variables
  const [currentIndex2, setCurrentIndex2] = useState(0);

   const images3 = [post151, post152, post153 ,post154 ]; // your imported image variables
  const [currentIndex3, setCurrentIndex3] = useState(0);

   const images4 = [post161, post162, post163 ,post164 ]; // your imported image variables
  const [currentIndex4, setCurrentIndex4] = useState(0);

     const images5 = [post171, post172, post173 ,post174 ]; // your imported image variables
  const [currentIndex5, setCurrentIndex5] = useState(0);


  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval); // Clean up on unmount
  }, [images.length]);

    useEffect(() => {
    const interval2 = setInterval(() => {
      setCurrentIndex2((prev) => (prev + 1) % images2.length);
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval2); // Clean up on unmount
  }, [images2.length]);

    useEffect(() => {
    const interval3 = setInterval(() => {
      setCurrentIndex3((prev) => (prev + 1) % images3.length);
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval3); // Clean up on unmount
  }, [images3.length]);

   useEffect(() => {
    const interval4 = setInterval(() => {
      setCurrentIndex4((prev) => (prev + 1) % images4.length);
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval4); // Clean up on unmount
  }, [images4.length]);

   useEffect(() => {
    const interval5 = setInterval(() => {
      setCurrentIndex5((prev) => (prev + 1) % images5.length);
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval5); // Clean up on unmount
  }, [images5.length]);


  return (
    <div className="relative">

{/*Seventeenth Section */}
<div className="bg-white py-12 md:py-16 flex flex-col items-center justify-start px-4 md:px-16 gap-6 md:gap-8">
  {/* Highlighted H1 Heading */}
  <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 text-center w-full md:w-3/4 mb-6 md:mb-8">
     Governance: The Backbone of Credible ESG Strategy

  </h1>
  



  <div className="flex flex-col lg:flex-row items-center justify-center w-full gap-6 md:gap-8">
    {/* Text Section */}
    <div className="w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left">
      <p className="text-gray-700 font-medium leading-relaxed">
        Governance isn’t a checkbox; it is what makes ESG commitments credible and actionable.
      </p>

      <h2 className="mt-6 text-xl md:text-2xl font-bold text-gray-800">
        Procter & Gamble: A case study in strong ESG governance
      </h2>
      <ul className="mt-4 text-gray-700 font-medium list-disc list-inside space-y-1">
        <li>
          <strong>Transparent, sustainable tax practices:</strong> P&G publicly shares its approach to tax, committing to pay taxes where value is created and aligning with OECD guidelines and the B Team Responsible Tax Principles.
        </li>
        <li>
          <strong>Board oversight of ESG:</strong> P&G’s Public Policy and Sustainability Committee regularly reviews ESG progress, ensuring governance is embedded at the highest level.
        </li>
        <li>
          <strong>Clear governance framework:</strong> P&G’s governance guidelines integrate ESG, covering ethics, risk management, board independence, and transparency.
        </li>
      </ul>

      <h3 className="mt-6 text-lg md:text-xl font-bold text-gray-800">Why this matters</h3>
      <ul className="mt-4 text-gray-700 font-medium list-disc list-inside space-y-1">
        <li>Governance ensures ESG goals lead to systematic action, not greenwashing</li>
        <li>Investors assess tax transparency, board oversight, and ethics as indicators of resilience</li>
        <li>Customers and regulators demand accountability and traceability</li>
      </ul>

      <h3 className="mt-6 text-lg md:text-xl font-bold text-gray-800">How Pale Blue Dot can help</h3>
      <ul className="mt-4 text-gray-700 font-medium list-disc list-inside space-y-1">
        <li>Align ESG targets with board-level oversight and executive KPIs</li>
        <li>Create auditable ESG reporting aligned with CSRD, GRI, and SASB</li>
        <li>Integrate ESG risk management, supplier governance, and ethics tracking</li>
      </ul>

      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        We help transform ESG governance from policy into a <strong>competitive advantage</strong>.
      </p>
      <p className="mt-4 text-gray-700 font-medium italic">
        🤝 Is your organisation ready to operationalise ESG governance for measurable impact? Let’s connect.
      </p>

      <p className="mt-4 text-gray-700 font-medium">
        ✉️ <a href="mailto:hello@palebluedot.world" className="text-blue-600 hover:underline">hello@palebluedot.world</a>
      </p>
      <p className="mt-2 text-gray-700 font-medium">
        🌐 <a href="https://palebluedot.world" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">DEMO MASTERPACK</a>
      </p>
    </div>

    {/* Image Section */}
    <div className="w-full lg:w-1/2 flex justify-center items-center">
      <img
        src={images5[currentIndex5]} // Replace with your governance image array/index
        alt={`Governance ${currentIndex5 + 1}`}
        className="max-h-[600px] w-auto object-contain rounded-lg shadow-md transition-opacity duration-700 ease-in-out"
      />
    </div>
  </div>
</div>


{/*Sixteenth section */}
<div className="bg-gray-50 py-12 md:py-16 flex flex-col items-center justify-start px-4 md:px-16 gap-6 md:gap-8">
  {/* Highlighted H1 Heading */}
  <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 text-center w-full md:w-3/4 mb-6 md:mb-8">
    Why Social Impact is the Next Competitive Edge in ESG
  </h1>

  <div className="flex flex-col lg:flex-row items-center justify-center w-full gap-6 md:gap-8">
    {/* Text Section */}
    <div className="w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left">
      <h2 className="text-xl md:text-2xl font-bold text-gray-800">
        Unilever proves the ‘S’ in ESG isn’t just ethics — it’s strategy.
      </h2>
      <ul className="mt-4 text-gray-700 font-medium list-disc list-inside space-y-1">
        <li><strong>55% of global managers are women (2023)</strong></li>
        <li><strong>Living wage commitment</strong> across its supply chain by 2030</li>
        <li><strong>Dove Self-Esteem Project:</strong> Reached 135M+ young people, targeting 250M by 2030</li>
      </ul>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        Social performance is fast becoming a <strong>core value driver</strong> — not just a reputational add-on.
      </p>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        <strong>Why it matters:</strong> Investors, regulators, and customers are rewarding companies that deliver tangible social impact across diversity, wages, and community outcomes.
      </p>
      <h3 className="mt-6 text-lg md:text-xl font-bold text-gray-800">Social Impact = Business Resilience</h3>
      <ul className="mt-4 text-gray-700 font-medium list-disc list-inside space-y-1">
        <li>Attract & retain top talent with inclusive, purpose-driven culture</li>
        <li>Strengthen supplier relations with transparent, fair practices</li>
        <li>Enter premium markets & build local community trust</li>
        <li>Reduce reputational and operational risk</li>
      </ul>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        At <strong>PaleBlueDot</strong>, we help organisations move from intention to implementation. Our <strong>ESG MasterPack</strong> provides the tools to:
      </p>
      <ul className="mt-4 text-gray-700 font-medium list-disc list-inside space-y-1">
        <li>Measure DEI data, wage gaps, and supplier compliance</li>
        <li>Map community impact and social risks across value chains</li>
        <li>Integrate social data into ESG reports aligned to CSRD, GRI, SASB</li>
      </ul>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        Social impact is no longer just about responsibility — it’s about <strong>competitive advantage</strong>.
      </p>
      <p className="mt-4 text-gray-700 font-medium italic">
        🤝 Is your company ready to turn social impact into a growth driver? Let’s connect.
      </p>
      <p className="mt-4 text-gray-700 font-medium">
        ✉️ <a 
          href="mailto:hello@palebluedot.world" 
          className="text-blue-600 hover:underline"
        >
          hello@palebluedot.world
        </a>
      </p>
      <p className="mt-2 text-gray-700 font-medium">
        🌐 <a 
          href="https://palebluedot.world" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-blue-600 hover:underline"
        >
          DEMO MASTERPACK
        </a>
      </p>
    </div>

    {/* Image Section (reuse existing carousel or provide a new one) */}
    <div className="w-full lg:w-1/2 flex justify-center items-center">
      <img
        src={images4[currentIndex4]}
        alt={`Social Impact ${currentIndex4 + 1}`}
        className="max-h-[600px] w-auto object-contain rounded-lg shadow-md transition-opacity duration-700 ease-in-out"
      />
    </div>
  </div>
</div>


{/*fifteenth section */}
<div className="bg-white py-12 md:py-16 flex flex-col items-center justify-start px-4 md:px-16 gap-6 md:gap-8">
  {/* Highlighted H1 Heading */}
  <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 text-center w-full md:w-3/4 mb-6 md:mb-8">
    Why Scope 3 Emissions Will Decide Whether Heavy Industry Hits the 1.5°C Target
  </h1>

  <div className="flex flex-col lg:flex-row items-center justify-center w-full gap-6 md:gap-8">
    {/* Text Section */}
    <div className="w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left">
      <h2 className="text-xl md:text-2xl font-bold text-gray-800">
        BASF has made real progress — but Scope 3 remains the elephant in the room.
      </h2>
      <ul className="mt-4 text-gray-700 font-medium list-disc list-inside space-y-1">
        <li><strong>14% GHG emissions cut (2019–2023)</strong>, another <strong>22% projected by 2030</strong></li>
        <li><strong>Investments in renewables, efficiency, circular solutions</strong></li>
      </ul>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        Yet <strong>Scope 3 emissions still make up 83%</strong> of BASF’s footprint — 53% upstream, 30% downstream — and remain largely unaddressed.
      </p>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        For most manufacturers and chemical companies, Scope 3 accounts for <strong>70–90% of emissions</strong>. Without tackling this, even industry leaders remain on a 2°C trajectory.
      </p>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        <strong>Why it matters:</strong> Regulators and investors are zeroing in on Scope 3 to assess <strong>transition risk, supply chain resilience</strong>, and <strong>climate credibility</strong>.
      </p>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        Ignoring Scope 3 now risks <strong>losing access to green financing</strong>, <strong>premium markets</strong>, and <strong>customer trust</strong>.
      </p>
      <h3 className="mt-6 text-lg md:text-xl font-bold text-gray-800">Scope 3 is a Strategic Lever</h3>
      <ul className="mt-4 text-gray-700 font-medium list-disc list-inside space-y-1">
        <li>Future-proof supply chains against carbon pricing & disruption</li>
        <li>Co-create lower-carbon products to meet growing demand</li>
        <li>Strengthen supplier relationships through shared goals</li>
        <li>Win early-mover advantage in decarbonising sectors</li>
      </ul>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        <strong>PaleBlueDot MasterPack</strong> helps you go from delay to action — fast. Identify Scope 1, 2, and 3 hotspots in minutes and unlock a clear, actionable roadmap.
      </p>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        Scope 3 leadership is no longer optional. It’s the path to competitive edge, capital access, and real impact.
      </p>
      <p className="mt-4 text-gray-700 font-medium italic">
        🤝 Is your company ready to turn Scope 3 from a blind spot into a growth driver?
      </p>
      <p className="mt-4 text-gray-700 font-medium">
        ✉️ <a 
          href="mailto:hello@palebluedot.world" 
          className="text-blue-600 hover:underline"
        >
          hello@palebluedot.world
        </a>
      </p>
      <p className="mt-2 text-gray-700 font-medium">
        🌐 <a 
          href="https://palebluedot.world" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-blue-600 hover:underline"
        >
          DEMO MASTERPACK
        </a>
      </p>
    </div>

    {/* Image Section (reuses carousel) */}
    <div className="w-full lg:w-1/2 flex justify-center items-center">
      <img
        src={images3[currentIndex3]}
        alt={`Scope 3 Insight ${currentIndex3 + 1}`}
        className="max-h-[600px] w-auto object-contain rounded-lg shadow-md transition-opacity duration-700 ease-in-out"
      />
    </div>
  </div>
</div>
     

{/*Fourteenth section */}
<div className="bg-gray-50 py-12 md:py-16 flex flex-col items-center justify-start px-4 md:px-16 gap-6 md:gap-8">
  {/* Highlighted H1 Heading */}
  <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 text-center w-full md:w-3/4 mb-6 md:mb-8">
    Sustainability Isn’t a Cost — It’s a Billion-Dollar Opportunity
  </h1>

  <div className="flex flex-col lg:flex-row items-center justify-center w-full gap-6 md:gap-8">
    {/* Text Section */}
    <div className="w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left">
      <h2 className="text-xl md:text-2xl font-bold text-gray-800">
        Think sustainability is just a compliance checkbox?
      </h2>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        Take a page from P&G’s playbook. The Tide Pods innovation didn’t just simplify laundry — it unlocked <strong>massive environmental benefits</strong> and <strong>billion-dollar returns</strong>.
      </p>
      <ul className="mt-4 text-gray-700 font-medium list-disc list-inside space-y-1">
        <li><strong>Water & Plastic Savings</strong>: Concentrated formulas mean less packaging and reduced water usage.</li>
        <li><strong>Precision Efficiency</strong>: Pre-measured pods eliminate waste and optimise detergent usage.</li>
      </ul>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        Today, Tide Pods capture nearly two-thirds of the U.S. unit-dose laundry market — $1.8B out of $2.7B. Consumers are paying more for <strong>convenience</strong> and <strong>eco-consciousness</strong>. That’s the new standard.
      </p>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        At <strong>PaleBlueDot</strong>, we help companies uncover and amplify these strategic sustainability wins. Our platform transforms ESG reporting from a burden into a driver of <strong>growth, market leadership,</strong> and <strong>ROI</strong>.
      </p>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        ➡️ Swipe to see how PaleBlueDot <strong>Masterpack</strong> helps unlock your next billion-dollar innovation.
      </p>
      <ul className="mt-4 text-gray-700 font-medium list-disc list-inside space-y-1">
        <li><strong>Slash Costs & Skyrocket ROI</strong></li>
        <li><strong>Optimise Your Time, Maximise Impact</strong></li>
        <li><strong>Build Future-Ready Resilience</strong></li>
      </ul>
      <p className="mt-4 text-gray-700 font-medium">
        🌐 <a 
          href="https://palebluedot.world" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-blue-600 hover:underline"
        >
          DEMO PALEBLUEDOT MASTERPACK
        </a>
      </p>
      <p className="mt-2 text-gray-700 font-medium">
        ✉️ <a 
          href="mailto:hello@palebluedot.world" 
          className="text-blue-600 hover:underline"
        >
          hello@palebluedot.world
        </a>
      </p>
      <p className="mt-4 text-gray-700 font-medium italic">
        What if sustainability was your biggest growth lever?
      </p>
    </div>

    {/* Image Section (same carousel logic as above) */}
    <div className="w-full lg:w-1/2 flex justify-center items-center">
      <img
        src={images2[currentIndex2]}
        alt={`PaleBlueDot Impact ${currentIndex2 + 1}`}
        className="max-h-[600px] w-auto object-contain rounded-lg shadow-md transition-opacity duration-700 ease-in-out"
      />
    </div>
  </div>
</div>


{/*thirteen section */}
<div className="bg-white py-12 md:py-16 flex flex-col items-center justify-start px-4 md:px-16 gap-6 md:gap-8">
  {/* Highlighted H1 Heading */}
  <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 text-center w-full md:w-3/4 mb-6 md:mb-8">
    Sustainability Reporting Reimagined with PaleBlueDot
  </h1>

  <div className="flex flex-col lg:flex-row items-center justify-center w-full gap-6 md:gap-8">
    {/* Text Section */}
    <div className="w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left">
      <h2 className="text-xl md:text-2xl font-bold text-gray-800">
        Manual reporting? Disconnected data? Mounting regulations?
      </h2>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        Sustainability reporting shouldn’t be a burden — it should be your <strong>secret weapon for growth</strong>.
      </p>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        Meet <strong>PaleBlueDot</strong> — your antidote to reporting nightmares. We’re not just offering software; we’re giving you back your <strong>time</strong>, <strong>money</strong>, and <strong>competitive edge</strong>.
      </p>
      <ul className="mt-4 text-gray-700 font-medium list-disc list-inside space-y-1">
        <li><strong>Slash Costs, Skyrocket ROI</strong>: Say goodbye to expensive consultants and costly manual errors.</li>
        <li><strong>Time Machine for Your Team</strong>: Free your team from hours of data drudgery and focus on real sustainability action.</li>
        <li><strong>Future-Proof Your Business</strong>: Stay compliant, attract ethical capital, and lead with confidence.</li>
      </ul>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        Ready to ditch the data dread and embrace sustainable leadership? The future of your business depends on it.
      </p>
      <p className="mt-4 text-gray-700 font-medium">
        ✉️ <a 
          href="mailto:hello@palebluedot.world" 
          className="text-blue-600 hover:underline"
        >
          hello@palebluedot.world
        </a>
      </p>
      <p className="mt-2 text-gray-700 font-medium">
        ➡️ <a 
          href="https://palebluedot.world/" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-blue-600 hover:underline"
        >
          DEMO OUR MAGIC
        </a>
      </p>
      <p className="mt-4 text-gray-700 font-medium italic">
        What’s the most frustrating part of ESG for you right now? Let us know.
      </p>
    </div>

    {/* Image Section */}
<div className="w-full lg:w-1/2 flex justify-center items-center">
  <img
    src={images[currentIndex]}
    alt={`PaleBlueDot ESG ${currentIndex + 1}`}
    className="max-h-[600px] w-auto object-contain rounded-lg shadow-md transition-opacity duration-700 ease-in-out"
  />
</div>



  </div>
</div>



{/*twelve section */}
<div className="bg-gray-100 py-12 md:py-16 flex flex-col items-center justify-start px-4 md:px-16 gap-6 md:gap-8">
  {/* Highlighted H1 Heading */}
  <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 text-center w-full md:w-3/4 mb-6 md:mb-8">
    Navigating the Net-Zero Imperative: Innovation Prevails Despite Headwinds
  </h1>

  <div className="flex flex-col lg:flex-row items-center justify-center w-full gap-6 md:gap-8">
    {/* Text Section */}
    <div className="w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left">
      <p className="text-gray-700 font-medium leading-relaxed">
        In an era defined by global macroeconomic shifts and fluctuating policy landscapes, a powerful truth is emerging: industries worldwide are accelerating their journey toward net-zero, driven not just by regulation, but by relentless innovation and a clear understanding of long-term value.
      </p>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        While global challenges may temper some ESG policy momentum, the private sector's commitment remains robust. This image captures that spirit of innovation and sustainability, showcasing the core elements driving the net-zero transition in a clean, modern style. Consider the data:
      </p>
      <ul className="mt-2 text-gray-700 font-medium list-disc list-inside space-y-1">
        <li>
          <strong>Growing Commitments:</strong> Net-zero target setting increased by 23% over the past 18 months, with over 1,750 entities now committed (up from 769 in Dec 2020). <span className="italic text-sm">(Source: Net Zero Tracker)</span>
        </li>
        <li>
          <strong>Economic Opportunity:</strong> The UK's net-zero economy grew by 10.1% since 2023, contributing £28.8B and supporting 273,000 full-time jobs in 2024. <span className="italic text-sm">(Source: CBI)</span>
        </li>
        <li>
          <strong>Rising Investment:</strong> Net-zero investments in the EU surged to $334B in 2023, showing strong investor confidence. <span className="italic text-sm">(Source: Strategic Perspectives)</span>
        </li>
      </ul>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        These figures underscore a critical point: first-movers in the net-zero transition are not just mitigating risk — they are attracting investment, shaping future markets, and creating new economic opportunities.
      </p>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        At <strong>PaleBlueDot</strong>, we empower businesses to navigate this evolving landscape with tools for precise carbon footprint analysis and robust ESG reporting.
      </p>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        Understanding your impact is the first step towards leveraging innovation for a sustainable, resilient future.
      </p>
      <div className="mt-4 text-gray-700 font-medium space-y-1">
        <p>📧 <a href="mailto:hello@palebluedot.world" className="text-blue-600 hover:underline">hello@palebluedot.world</a></p>
        <p>🌐 <a href="https://palebluedot.world/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">palebluedot.world</a></p>
      </div>
    </div>

    {/* Image Section */}
    <div className="w-full lg:w-1/2 flex justify-center">
      <img 
        src={post14} 
        alt="Net Zero Innovation" 
        className="w-full h-auto max-h-[600px] object-contain rounded-lg shadow-lg"
      />
    </div>
  </div>
</div>


{/*eleventh Section*/}
<div className="bg-white py-12 md:py-16 flex flex-col items-center justify-start px-4 md:px-16 gap-6 md:gap-8">
  {/* Highlighted H1 Heading */}
  <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 text-center w-full md:w-3/4 mb-6 md:mb-8">
    New Financial Year, New ESG Opportunities
  </h1>

  <div className="flex flex-col lg:flex-row items-center justify-center w-full gap-6 md:gap-8">
    {/* Text Section */}
    <div className="w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left">
      <h2 className="text-xl md:text-2xl font-bold text-gray-800">
        Is ESG in your 2025/26 budget?
      </h2>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        The new UK financial year has officially begun. But here’s the question many SMEs aren’t asking:
     
        Have you allocated any of your 2025/26 budget toward <strong>ESG</strong>?
     
        Whether you’re a growing manufacturer or part of a larger supply chain — ESG is no longer a “nice to have.” It’s now a procurement filter, a funding requirement, and increasingly — an investor expectation.
     
        That’s why we created <strong>MasterPack by PaleBlueDot</strong> — a smart ESG platform designed for SMEs:
      </p>
      <ul className="mt-2 text-gray-700 font-medium list-disc list-inside space-y-1">
        <li>Audit-ready</li>
        <li>Scope 3 enabled</li>
        <li>Created in minutes</li>
      </ul>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        Let Q2 be the moment you future-proof your business — not scramble when the ESG question is finally asked.
      </p>
      <p className="mt-4 text-gray-700 font-medium">
        📧 <a 
          href="mailto:hello@palebluedot.world" 
          className="text-blue-600 hover:underline"
        >
          hello@palebluedot.world
        </a>
      </p>
      <p className="mt-2 text-gray-700 font-medium">
        🌐 <a 
          href="https://palebluedot.world/" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-blue-600 hover:underline"
        >
          palebluedot.world
        </a>
      </p>
    </div>

    {/* Image Section */}
    <div className="w-full lg:w-1/2 flex justify-center">
      <img 
        src={post12} 
        alt="ESG Budget Planning" 
        className="w-full h-auto max-h-[400px] object-contain rounded-lg shadow-lg"
      />
    </div>
  </div>
</div>


{/*tenth Section*/}
<div className="bg-gray-100 py-12 md:py-16 flex flex-col items-center justify-start px-4 md:px-16 gap-6 md:gap-8">
  {/* Highlighted H1 Heading */}
  <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 text-center w-full md:w-3/4 mb-6 md:mb-8">
    Tackling Scope 3 Emissions with MasterPack
  </h1>

  <div className="flex flex-col lg:flex-row items-center justify-center w-full gap-6 md:gap-8">
    {/* Text Section */}
    <div className="w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left">
      <h2 className="text-xl md:text-2xl font-bold text-gray-800">
        From Carbon Ambition to Carbon Accountability
      </h2>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        Scope 3 emissions are one of the biggest reporting challenges in the pharmaceutical sector — especially for SMEs navigating ESG regulations and buyer demands.
      </p>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        At the InspireMed workshop, our founder <strong>Dr. Shashi Pandya</strong> spoke about transforming carbon ambition into carbon accountability through better data, measurement, and tools.
      </p>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        That’s why we built <strong>MasterPack by PaleBlueDot</strong> — an ESG platform tailored for SMEs in chemicals, pharmaceuticals, and advanced materials manufacturing:
      </p>
      <ul className="mt-2 text-gray-700 font-medium list-disc list-inside space-y-1">
        <li>Baseline Scope 1, 2 & 3 emissions</li>
        <li>Align with UN SDGs and UK Net Zero targets</li>
        <li>Track, manage, and report ESG performance with ease</li>
      </ul>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        No spreadsheets. No guesswork. Just actionable ESG tools for real impact.
      </p>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        Interested in a free walkthrough or pilot opportunity? We’d love to connect!
      </p>
      <p className="mt-4 text-gray-700 font-medium">
        📧 <a 
          href="mailto:hello@palebluedot.world" 
          className="text-blue-600 hover:underline"
        >
          hello@palebluedot.world
        </a>
      </p>
      <p className="mt-2 text-gray-700 font-medium">
        🌐 <a 
          href="https://palebluedot.world/" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-blue-600 hover:underline"
        >
          palebluedot.world
        </a>
      </p>
    </div>

    {/* Image Section */}
    <div className="w-full lg:w-1/2 flex justify-center">
      <img 
        src={post11} 
        alt="Scope 3 ESG Reporting" 
        className="w-full h-auto max-h-[400px] object-contain rounded-lg shadow-lg"
      />
    </div>
  </div>
</div>


{/*Ninth Section*/}
<div className="bg-white py-12 md:py-16 flex flex-col items-center justify-start px-4 md:px-16 gap-6 md:gap-8">
  {/* Highlighted H1 Heading */}
  <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 text-center w-full md:w-3/4 mb-6 md:mb-8">
    InspireMed Sustainable Medicines Manufacturing Workshop
  </h1>

  <div className="flex flex-col lg:flex-row items-center justify-center w-full gap-6 md:gap-8">
    {/* Text Section */}
    <div className="w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left">
      <h2 className="text-xl md:text-2xl font-bold text-gray-800">
        Spinnovate at the University of Strathclyde
      </h2>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
      Spinnovate was proud to take part in the InspireMed Sustainable Medicines Manufacturing Workshop at the University of Strathclyde - a day full of collaboration, innovation, and big conversations around the future of pharmaceutical manufacturing.
<br/>
A huge thank you to the organisers for creating such a well-curated programme, and to the incredible lineup of speakers who brought depth and energy to every session along with our founder – Dr Shashi Pandya who spoke on Sustainability Impact Assessment and ESG Metrics:

      </p>
      
      <ul className="mt-2 text-gray-700 font-medium list-disc list-inside space-y-1">
        <li><strong>Deborah McElhone</strong> – CPI / MMIC (Industry Overview & ESG Perspective)</li>
        <li><strong>Andrew Anderson</strong> – Johnson & Johnson (Small Molecule Challenges)</li>
        <li><strong>John Murphy</strong> – Particology (Formulations & Sustainability)</li>
        <li><strong>Daniel Myatt</strong> – CPI (Tackling Large Molecule Production Challenges)</li>
        <li><strong>Henry Bookey</strong> – Fraunhofer CAP (Emerging Photonics Technologies)</li>
      </ul>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
      We’re grateful for the opportunity to contribute to this vital conversation and to connect with others who are driving responsible, data-informed transformation across pharma.

Thank you again to InspireMed and the University of Strathclyde for making this event such a success.

Here’s to scaling sustainable impact — together !

      </p>
    </div>

   
    <div className="w-full lg:w-1/2 flex justify-center">
      <img 
        src={post9} 
        alt="InspireMed Workshop" 
        className="w-full h-auto max-h-[400px] object-contain rounded-lg shadow-lg"
      />
    </div>
  </div>
</div>


 {/*Eight Section */}
 <div className="bg-gray-100 py-12 md:py-16 flex flex-col items-center justify-start px-4 md:px-16 gap-6 md:gap-8">
  {/* Highlighted H1 Heading */}
  <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 text-center w-full md:w-3/4 mb-6 md:mb-8">
    Welcoming New Interns!
  </h1>

  <div className="flex flex-col lg:flex-row items-center justify-center w-full gap-6 md:gap-8">
    {/* Text Section */}
    <div className="w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left">
      <h2 className="text-xl md:text-2xl font-bold text-gray-800">
      Welcoming new Interns!
      </h2>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        Our team is growing! We are thrilled to announce three amazing interns that have joined Pale Blue Dot in the last week. 
      </p>
      <p className="mt-2 text-gray-700 font-medium leading-relaxed">
        - <strong>Oliver Taite Jupp</strong> — Web Developer  
        - <strong>Harish Sainath</strong> — In-house Data Scientist  
        - <strong>Navonil Banerjee</strong> — Market Research & Strategy  
      </p>
      <p className="mt-4 text-gray-700 font-medium leading-relaxed">
        Huge thanks to <strong>Newcastle University</strong>, <strong>Jess Leech</strong>, and <strong>Kate Chambers</strong> for making this happen. Welcome aboard!
      </p>

      <p className="mt-4 text-gray-700 font-medium">
        🔗 <a 
          href="https://www.ncl.ac.uk/careers/" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="text-blue-600 hover:underline"
        >
          Newcastle University Careers
        </a>
      </p>
    </div>

    {/* Image Section */}
    <div className="w-full lg:w-1/2 flex justify-center">
      <img 
        src={post8} 
        alt="New Interns" 
        className="w-full h-auto max-h-[400px] object-contain rounded-lg shadow-lg"
      />
    </div>
  </div>
</div>



{/*Seventh Section */}
<div className="bg-white py-12 md:py-16 flex flex-col items-center justify-start px-4 md:px-16 gap-6 md:gap-8">
  {/* Highlighted H1 Heading */}
  <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 text-center w-full md:w-3/4 mb-6 md:mb-8">
    Talk at InSPIREmed Project Workshop, Glasgow
  </h1>

  <div className="flex flex-col lg:flex-row items-center lg:items-center lg:justify-between w-full gap-6 md:gap-8">
    {/* Text Section */}
    <div className="w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left">
      <h2 className="text-xl md:text-2xl font-bold text-gray-800">
        Sustainability Impact Assessment 
      </h2>
      <p className="mt-4 text-gray-600">
      Our founder <strong>Shashi Pandya </strong> will be speaking at <strong>InSPIREmed Project Workshop </strong>, bringing together medicines manufacturing and 
      advanced photonics for sustainability impacts, on the <strong>26th of March, 2025 at 2:20pm  </strong>at University of Strathclyde's Technology 
      and Innovation Centre in Glasgow.<br/><br/> The event is part of building a consortium for Innovate UK, DHSC Sustainable Medicines
       Manufacturing Innovation Programme (SMMIP), being spearheaded by <strong>Fraunhofer UK Research Ltd, University of Strathclyde 
       and National Physical Laboratory (NPL). <br/><br/></strong> She will be addressing the topic "Sustainability Impact Assessment", which you
        can attend remotely as well.
      </p>
     
      <p className="mt-4 text-gray-600 font-medium">
        <a href="https://lnkd.in/e5MYZBcb" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">
          Click here to register for this event.
        </a>
      </p>
    </div>

    {/* Image Section */}
    <div className="w-full lg:w-1/2 flex justify-center">
      <img src={news8} alt="InSPIREmed Workshop" 
        className="w-full h-auto max-h-[400px] object-contain rounded-lg shadow-lg" />
    </div>
  </div>
</div>


  {/* Sixth Section */}
  <div className="bg-gray-100 py-12 md:py-16 flex flex-col items-center justify-start px-4 md:px-16 gap-6 md:gap-8">
  {/* Highlighted H1 Heading */}
  <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 text-center w-full md:w-3/4 mb-6 md:mb-8">
     Workshop with National Innovation Centre for Data
  </h1>

  <div className="flex flex-col lg:flex-row items-center lg:items-center lg:justify-between w-full gap-6 md:gap-8">
    {/* Text Section */}
    <div className="w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left">
      <h2 className="text-xl md:text-2xl font-bold text-gray-800">Enhancing Pale Blue Dot Through Data Innovation</h2>
      <p className="mt-4 text-gray-600">
        The Pale Blue Dot team attended a workshop facilitated by the National Innovation Centre for Data, 
        powered by Newcastle University. The workshop was an insightful experience focused on optimizing our platform’s data processes.
      </p>
      <p className="mt-4 text-gray-600">
        Our key goals were:
      </p>
      <ul className="mt-2 text-gray-700 font-medium list-disc list-inside">
        <li>Automating the process of maintaining accurate datasets for environmental scoring</li>
        <li>Improving the user experience in filling out environmental impact forms</li>
        <li>Enhancing the way data is displayed in the final sustainability reports</li>
      </ul>
      <p className="mt-4 text-gray-600">
        The workshop, led by Matt Edwards, Georgia Atkinson, Louise Braithwaite, and Georgia Carr, was incredibly informative 
        and opened up new possibilities for Pale Blue Dot in data-driven sustainability solutions.
      </p>
      
    
    </div>

    {/* Image Section */}
    <div className="w-full lg:w-1/2 flex justify-center">
      <img src={news5} alt="NICD Workshop" 
        className="w-full h-auto max-h-[400px] object-contain rounded-lg shadow-lg" />
    </div>
  </div>
</div>
 {/* Fifth Section */}
 <div className="bg-white py-12 md:py-16 flex flex-col items-center justify-start px-4 md:px-16 gap-6 md:gap-8 mb-12">
  {/* Highlighted H1 Heading */}
  <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 text-center w-full md:w-3/4 mb-6 md:mb-8">
  Innovate UK Funding
  </h1>

  <div className="flex flex-col lg:flex-row items-center lg:items-center lg:justify-between w-full gap-6 md:gap-8">
    {/* Text Section */}
    <div className="w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left">
      <h2 className="text-xl md:text-2xl font-bold text-gray-800">New Innovators in Digital Technology</h2>
      
      <p className="mt-4 text-gray-600">
      The <strong>Pale Blue Dot</strong> team was successful in the competition <strong>“New Innovators in digital technology, North East
       England”</strong> and received a sizable funding from Innovate UK. <br/><br/>We are extremely grateful for their support and 
       excited to explore the opportunities it opens up for us.
      </p>
      
      {/* Button */}
      <a href="https://www.gov.uk/government/organisations/innovate-uk" target="_blank"
        className="inline-block mt-6 px-6 py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition">
        Learn More
      </a>
    </div>

    {/* Image Section */}
    <div className="w-full lg:w-1/2 flex justify-center">
      <img src={news4} alt="Pale Blue Dot Award" 
        className="w-full h-auto max-h-[400px] object-contain rounded-lg shadow-lg" />
    </div>
  </div>
</div>

     {/* Fourth Section */}
     <div className="bg-gray-100 py-12 md:py-16 flex flex-col items-center justify-start px-4 md:px-16 gap-6 md:gap-8 mb-12">
  {/* Highlighted H1 Heading */}
  <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 text-center w-full md:w-3/4 mb-6 md:mb-8">
    Pale Blue Dot at Get Set Green
  </h1>

  <div className="flex flex-col lg:flex-row items-center lg:items-center lg:justify-between w-full gap-6 md:gap-8">
    {/* Text Section - Now properly aligned */}
    <div className="w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left">
      <h2 className="text-xl md:text-2xl font-bold text-gray-800">We’re Exhibiting at Get Set Green!</h2>
      <p className="mt-4 text-gray-600">
        On <strong>19th February 2025</strong>, the <strong>Pale Blue Dot</strong> team exhibited at the 
        <strong>Get Set Green </strong> event in Ramside Hall Hotel, Durham, alongside <strong>250+ professionals </strong> 
         from some of the best sustainability and environment-focused companies in the North East of England.
      </p>
      <p className="mt-4 text-gray-600">
        The event, coordinated by <strong>Business Durham</strong> and <strong>Durham County Council’s Low Carbon Team</strong>, 
        was a huge success and marked our official public launch.
      </p>
    </div>

    {/* Image Section - Always aligned on the right for large screens */}
    <div className="w-full lg:w-1/2 flex justify-center">
      <img src={news6} alt="Get Set Green Event" 
        className="w-full h-auto max-h-[400px] object-contain rounded-lg shadow-lg" />
    </div>
  </div>
</div>

{/* Third Section */}
<div className="bg-white py-12 md:py-16 flex flex-col items-center justify-start px-4 md:px-16 gap-6 md:gap-8">
      {/* Highlighted H1 Heading */}
      <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 text-center w-full md:w-3/4 mb-6 md:mb-8">
        Connect with Us on the Green Path
      </h1>
  
      <div className="flex flex-col lg:flex-row items-center justify-center w-full gap-6 md:gap-8">
        {/* Text Section */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left">
          <h2 className="text-xl md:text-2xl font-bold text-gray-800">
            Find Us at Get Set Green!
          </h2>
          <p className="mt-4 text-gray-600">
            Join us at <strong>Get Set Green</strong> on <strong>19th February</strong> at Ramside Hall Hotel, Durham.
          </p>
          <p className="mt-2 text-gray-700 font-medium">📅 Date: 19th February 2025</p>
          <p className="text-gray-700 font-medium">📍 Location: Ramside Hall Hotel, Durham</p>
          <p className="mt-4 text-gray-600">
            Connect with our team and learn more about our vision for a sustainable future.
          </p>
          <p className="text-gray-700 font-medium">📧 Contact: 
          <a href="mailto:hello@palebluedot.world" className="text-blue-600 underline"> hello@palebluedot.world</a>
        </p>
        
        <p className="text-gray-700 font-medium mt-1">
          🔗 <a href="https://www.linkedin.com/showcase/palebluedotuk/" target="_blank" className="text-blue-600 underline">LinkedIn</a> | 
          <a href="https://x.com/PaleBlueDotUK" target="_blank" className="text-blue-600 underline ml-2">Twitter</a>
        </p>
    
      {/* Team Members */}
     
         
        </div>
  
        {/* Image Section */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <img src={pbdposter} alt="Get Set Green Event" className="w-full h-auto max-h-[400px] object-contain rounded-lg shadow-lg" />
        </div>
      </div>
    </div>
   
    {/* Second Section */}
    <div className="bg-gray-100 py-12 md:py-16 flex flex-col items-center justify-start px-4 md:px-16 gap-6 md:gap-8 mb-12">
      {/* Highlighted H1 Heading */}
      <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 text-center w-full md:w-3/4 mb-6 md:mb-8">
        Experience Green Innovation with Us
      </h1>
  
      <div className="flex flex-col lg:flex-row items-center justify-center w-full gap-6 md:gap-8">
        {/* Text Section */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left">
          <h2 className="text-xl md:text-2xl font-bold text-gray-800">Meet Us at Get Set Green!</h2>
          <p className="mt-4 text-gray-600">
            We’re excited to announce that we will be exhibiting at <strong>Get Set Green</strong> on <strong>19th February</strong> at Ramside Hall Hotel, Durham.
          </p>
          <p className="mt-2 text-gray-700 font-medium">📅 Date: 19th February 2025</p>
          <p className="text-gray-700 font-medium">📍 Location: Ramside Hall Hotel, Durham</p>
          <p className="mt-4 text-gray-600">
          This event is all about connecting businesses, driving sustainability, and showcasing innovation. We’ll be there alongside 30+ exhibitors, 250+ attendees, and key industry players.
<br/>Come and visit our stand to learn more about us and how we’re making a difference in the green economy.

          </p>
          
          <p className="mt-4 text-gray-600">
          See you there! <br/>
#GetSetGreen #SustainableBusiness #NetworkingEvent


          </p>
        </div>
  
        {/* Image Section */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <img src={meetus} alt="Meet Us at Get Set Green" className="w-full h-auto max-h-[400px] object-contain rounded-lg shadow-lg" />
        </div>
      </div>
    </div>

     {/* First Section */}
     <div className="bg-white py-12 md:py-16 flex flex-col items-center justify-start px-4 md:px-16 gap-6 md:gap-8 mb-12">
      {/* Highlighted H1 Heading */}
      <h1 className="text-2xl md:text-4xl font-extrabold text-gray-900 text-center w-full md:w-3/4 mb-6 md:mb-8">
        Discover Sustainability Innovation at Get Set Green
      </h1>
  
      <div className="flex flex-col lg:flex-row items-center justify-center w-full gap-6 md:gap-8">
        {/* Text Section */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center text-center lg:text-left">
          <h2 className="text-xl md:text-2xl font-bold text-gray-800">We’re Exhibiting at Get Set Green!</h2>
          <p className="mt-4 text-gray-600">
            Exciting news! We are thrilled to be exhibiting at <strong>Get Set Green</strong>, the must-attend sustainability and business growth event.
          </p>
          <p className="mt-2 text-gray-700 font-medium">📅 Date: Wednesday 19th February 2025</p>
          <p className="text-gray-700 font-medium">📍 Location: Ramside Hall Hotel, Durham</p>
          <p className="mt-4 text-gray-600">
            Join us and <strong>250+ professionals</strong> to explore the latest in green innovation, sustainability, and business networking.We’ll be showcasing (mention product/service focus) and would love to connect with you!

          </p>
         
          <p className="mt-4 text-gray-600">
          #GetSetGreen #Sustainability #Networking #GreenBusiness

          </p>
        </div>
  
        {/* Image Section */}
        <div className="w-full lg:w-1/2 flex justify-center">
          <img src={exhibiting} alt="Get Set Green Event" className="w-full h-auto max-h-[400px] object-contain rounded-lg shadow-lg" />
        </div>
      </div>
    </div>
  </div>
  
   
  )
}

export default Events