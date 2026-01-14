import React, { useEffect } from "react";

function Profile({ userName, userEmail }) {
  useEffect(() => {
    console.log("userName:", userName); // Log userName for debugging
    console.log("userEmail:", userEmail); // Log userEmail for debugging
  }, [userName, userEmail]);

  return (
    <div className="h-screen bg-gradient-to-b from-[#003479] to-[#005F89] flex justify-center items-center px-4">
      <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8 lg:p-10 max-w-xs sm:max-w-md md:max-w-lg w-full text-center">
        <div className="flex flex-col items-center">
          {userName ? (
            <>
              <h1 className="text-2xl sm:text-3xl font-semibold text-[#003479] mb-4">
                Welcome, {userName}!
              </h1>
              {userEmail && (
                <p className="text-gray-600 text-sm sm:text-lg mb-6">
                  <strong>Email:</strong> {userEmail}
                </p>
              )}
            </>
          ) : (
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-[#003479] mb-4">
                User Profile
              </h2>
              <span className="text-sm sm:text-lg text-gray-600">
                Please log in to view your profile.
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
