import { Menu, User, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "../assets/bluelogo.svg";

const Navbar = ({ userName, setUserName, setUserEmail }) => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const mobileDrawerRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Services", path: "/services" },
    { label: "News", path: "/events" },
    { label: "Contact", path: "/contact" },
  ];

  useEffect(() => {
    const storedUser = localStorage.getItem("userName");
    const storedEmail = localStorage.getItem("userEmail");
    if (storedUser) setUserName(storedUser);
    if (storedEmail) setUserEmail(storedEmail);
  }, [setUserName, setUserEmail]);

  useEffect(() => {
    const currentPath = location.pathname;
    const index = navItems.findIndex(item => item.path === currentPath);
    if (index !== -1) setActiveIndex(index);
  }, [location.pathname]);

  const toggleNavbar = () => setMobileDrawerOpen(!mobileDrawerOpen);

  const handleNavigation = (path, index) => {
    if (location.pathname === path) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate(path);
    }
    setMobileDrawerOpen(false);
    setDropdownOpen(false);
  };

  const handleCloseDrawer = () => {
    if (location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      navigate("/");
    }
    setMobileDrawerOpen(false);
  };

  const handleLogout = () => {
    setUserEmail(null);
    localStorage.removeItem("userName");
    localStorage.removeItem("userEmail");
    setUserName(null);
    navigate("/");
    setMobileDrawerOpen(false);
    setDropdownOpen(false);
  };

  const handle = (path) => {
    navigate(path);
    setDropdownOpen(false);
  };

  // Dropdown outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen]);

  // MobileDrawer outside click
  useEffect(() => {
    const handleClickOutsideDrawer = (event) => {
      if (mobileDrawerOpen && mobileDrawerRef.current && !mobileDrawerRef.current.contains(event.target)) {
        setMobileDrawerOpen(false);
      }
    };

    if (mobileDrawerOpen) {
      document.addEventListener("mousedown", handleClickOutsideDrawer);
    } else {
      document.removeEventListener("mousedown", handleClickOutsideDrawer);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutsideDrawer);
    };
  }, [mobileDrawerOpen]);

  // Desktop UserDropdown component
  const DesktopUserDropdown = () => (
    <div className="relative flex items-center gap-2" ref={dropdownRef}>
      <span className="text-lg text-black font-semibold hidden md:block">
        Welcome, {userName}!
      </span>

      <button
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className="p-2 bg-[#00C2CB] hover:bg-[#00A2AB] rounded-full flex items-center transition-colors duration-200"
      >
        <User className="w-6 h-6 text-white" />
      </button>

      {dropdownOpen && (
        <div className="absolute right-0 top-12 w-52 bg-white rounded-lg shadow-lg border border-gray-200 z-50 py-2">
          <div className="px-3 py-2 border-b border-gray-100">
            <p className="text-sm text-gray-600 truncate">Signed in as</p>
            <p className="text-sm font-semibold text-gray-800 truncate">{userName}</p>
          </div>
          <div className="py-1">
            <button 
              onClick={() => handle("/profile")} 
              className="w-full text-left py-2 px-3 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-150"
            > 
              Profile 
            </button>
            <button 
              onClick={() => handle("/results")} 
              className="w-full text-left py-2 px-3 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-150"
            > 
              Results 
            </button>
            <button 
              onClick={() => handle("/reports")} 
              className="w-full text-left py-2 px-3 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-150"
            > 
              Saved Reports 
            </button>
            <button 
              onClick={() => handle("/billing")} 
              className="w-full text-left py-2 px-3 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-150"
            > 
              Billing Information 
            </button>
          </div>
          <div className="border-t border-gray-100 py-1">
            <button 
              onClick={handleLogout} 
              className="w-full text-left py-2 px-3 text-sm font-medium text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors duration-150"
            > 
              Logout 
            </button>
          </div>
        </div>
      )}
    </div>
  );

  // Mobile UserDropdown component
  const MobileUserDropdown = () => (
    <div className="relative flex items-center justify-between w-full" ref={dropdownRef}>
      <span className="text-lg text-gray-800 font-semibold">
        Welcome, {userName}!
      </span>

      <button
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className="p-2 bg-[#00C2CB] hover:bg-[#00A2AB] rounded-full flex items-center transition-colors duration-200"
      >
        <User className="w-6 h-6 text-white" />
      </button>

      {dropdownOpen && (
        <div className="absolute right-0 top-12 w-56 bg-white rounded-lg shadow-lg border border-gray-200 z-50 py-2">
          <div className="px-3 py-2 border-b border-gray-100">
            <p className="text-sm text-gray-600">Signed in as</p>
            <p className="text-sm font-semibold text-gray-800 truncate">{userName}</p>
          </div>
          <div className="py-1">
            <button 
              onClick={() => handle("/profile")} 
              className="w-full text-left py-3 px-3 text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-150"
            > 
              Profile 
            </button>
            <button 
              onClick={() => handle("/results")} 
              className="w-full text-left py-3 px-3 text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-150"
            > 
              Results 
            </button>
            <button 
              onClick={() => handle("/reports")} 
              className="w-full text-left py-3 px-3 text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-150"
            > 
              Saved Reports 
            </button>
            <button 
              onClick={() => handle("/billing")} 
              className="w-full text-left py-3 px-3 text-base font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-150"
            > 
              Billing Information 
            </button>
          </div>
          <div className="border-t border-gray-100 py-1">
            <button 
              onClick={handleLogout} 
              className="w-full text-left py-3 px-3 text-base font-medium text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors duration-150"
            > 
              Logout 
            </button>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <nav className="sticky top-0 z-50 bg-[#00C2CB] border-neutral-700/80 h-20">
      <div className="container md:px-4 mx-auto relative lg:text-sm">
        <div className="flex justify-between items-center">
          <div className="flex items-center flex-shrink-0 h-20 ">
            <img
              className="h-full w-28 cursor-pointer object-contain pt-2"
              onClick={handleCloseDrawer}
              src={logo}
              alt="Logo"
            />
          </div>

          <ul className="hidden lg:flex ml-14 space-x-8 font-Kantumruy tracking-widest ">
            {navItems.map((item, index) => (
              <li
                key={index}
                className={`px-4 py-2 border-b-2 text-base ${
                  activeIndex === index ? "border-red-500" : "border-transparent"
                } hover:transition duration-300 ease-in-out`}
              >
                <button
                  onClick={() => handleNavigation(item.path, index)}
                  className={`${
                    activeIndex === index ? "text-[#003479] font-bold" : "text-white font-bold"
                  } hover:text-[#003479] text-xl transition-colors duration-300`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex justify-center space-x-4 items-center">
            {!userName ? (
              <>
                <button
                  onClick={() => handleNavigation("/login")}
                  className=" text-white bg-[#003479] py-3 tracking-widest px-10 border-black rounded-3xl font-semibold "
                >
                  LOGIN
                </button>
                <button
                  onClick={() => handleNavigation("/signup")}
                  className="bg-[#003479] rounded-3xl tracking-widest py-3 px-8 border-black font-semibold text-white"
                >
                  SIGN UP
                </button>
              </>
            ) : (
              <DesktopUserDropdown />
            )}
          </div>

          <div className="lg:hidden md:flex flex-col justify-end pr-6">
            <button onClick={toggleNavbar}>
              {mobileDrawerOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {mobileDrawerOpen && (
          <div
            ref={mobileDrawerRef}
            className="mobile-drawer bg-white shadow-lg w-full p-6 flex flex-col justify-center items-center lg:hidden transition-transform transform"
          >
            {userName && (
              <div className="flex w-full justify-center items-center mb-6">
                <MobileUserDropdown />
              </div>
            )}

            <ul className="w-full">
              {navItems.map((item, index) => (
                <li key={index} className="py-3 border-b last:border-b-0 border-gray-200 w-full">
                  <button
                    onClick={() => handleNavigation(item.path, index)}
                    className="w-full text-center text-lg font-semibold text-gray-800 hover:text-blue-600 transition-all duration-300"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>

            {!userName && (
              <div className="flex space-x-4 mt-8">
                <button
                  onClick={() => handleNavigation("/login")}
                  className="py-2 px-4 text-sm font-medium text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-300"
                >
                  Login
                </button>
                <button
                  onClick={() => handleNavigation("/signup")}
                  className="py-2 px-4 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-all duration-300"
                >
                  Signup
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;