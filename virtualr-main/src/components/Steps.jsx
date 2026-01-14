import React from "react";
import { useNavigate } from "react-router-dom";

const Steps = ({userName}) => {
  const navigate = useNavigate();

 
  return (
    <div className="space-y-4">
      <div className="max-w-2xl text-white">
        <h1 className="text-4xl font-bold">
          Hi {userName}, <br /> <br />
          <span className="font-bold">Welcome to your Dashboard.</span>
        </h1>
        <div className="mt-6 space-y-4 text-lg">
          <p>Step 1: You will be taken through a guided questionnaire on the platform.</p>
          <p>Step 2: The answers will be collected as data for your report.</p>
          <p>Step 3: The information can be found from your HR, Operations, or CEO.</p>
          <p>Step 4: If you do not have a specific answer or it does not apply to you, just skip it.</p>
          <p>Step 5: The answers must be verifiable and auditable.</p>
          <p>Step 6: Finally, you can pay and you get to download your report.</p>
        </div>
        <div className="mt-8">
      
        </div>
      </div>
    </div>
  );
};

export default Steps;
