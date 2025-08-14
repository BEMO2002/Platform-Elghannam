"use client";
import React, { useState, useEffect, useRef } from "react";
import Lottie from "lottie-react";
import Link from "next/link";
import { useAuth } from "../context/AuthContext";
import {
  HiMenu,
  HiX,
  HiChevronDown,
  HiSearch,
  HiArrowRight,
  HiUserAdd,
  HiLogout,
} from "react-icons/hi";
import atomAnimation from "../../public/atom-animation.json";

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const [isStagesOpen, setIsStagesOpen] = useState(false);
  const [isSubjectsOpen, setIsSubjectsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isRegisterPopupOpen, setIsRegisterPopupOpen] = useState(false);

  // References to the dropdown menus
  const stagesRef = useRef(null);
  const subjectsRef = useRef(null);
  const popupRef = useRef(null);

  // Handle clicks outside dropdowns for desktop only
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Check if the screen width is >= 768px (md breakpoint in Tailwind)
      if (window.innerWidth >= 768) {
        if (stagesRef.current && !stagesRef.current.contains(event.target)) {
          setIsStagesOpen(false);
        }
        if (
          subjectsRef.current &&
          !subjectsRef.current.contains(event.target)
        ) {
          setIsSubjectsOpen(false);
        }
      }

      // Close popup when clicking outside
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setIsRegisterPopupOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Toggle function for Study Materials to ensure only one dropdown is open
  const toggleSubjects = () => {
    setIsSubjectsOpen(!isSubjectsOpen);
    if (!isSubjectsOpen) {
      setIsStagesOpen(false); // Close the Academic Stages dropdown
    }
  };

  return (
    <>
      <nav className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo Section - Center on mobile, Right on desktop */}
            <div className="flex items-center space-x-4 gap-1 lg:flex-1">
              <img
                src="/logo.png"
                alt="logo"
                className="lg:w-16 lg:h-16 w-12 h-12"
              />
              <div className="items-center gap-1 hidden lg:flex">
                <h2 className="text-3xl font-bold text-black font-marhey">
                  فيزياء
                </h2>
                <span className="text-3xl font-bold text-[#f3830a] font-marhey">
                  الغنام
                </span>
              </div>
            </div>

            {/* Navigation Menu - Center */}
            <div className="hidden md:flex items-center space-x-8 space-x-reverse gap-8 ml-14">
              {/* Academic Stages Dropdown */}
              <div className="relative" ref={stagesRef}>
                <button
                  onClick={() => setIsStagesOpen(!isStagesOpen)}
                  className="flex items-center text-gray-700 hover:text-[#f3830a] transition-colors duration-200"
                >
                  <span className="text-lg font-medium">المراحل الدراسية</span>
                  <HiChevronDown
                    className={`w-4 h-4 mr-1 transition-transform duration-200 ${
                      isStagesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isStagesOpen && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
                    <div className="py-1">
                      <Link
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#fef2e6] duration-300"
                      >
                        الصف الاول الثانوي
                      </Link>
                      <Link
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#fef2e6] duration-300"
                      >
                        الصف الثاني الثانوي
                      </Link>
                      <Link
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#fef2e6] duration-300"
                      >
                        الصف الثالث الثانوي
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Study Materials Dropdown */}
              <div className="relative" ref={subjectsRef}>
                <button
                  onClick={() => setIsSubjectsOpen(!isSubjectsOpen)}
                  className="flex items-center text-gray-700 hover:text-[#f3830a] transition-colors duration-300"
                >
                  <span className="text-lg font-medium">المواد الدراسية</span>
                  <HiChevronDown
                    className={`w-4 h-4 mr-1 transition-transform duration-200 ${
                      isSubjectsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isSubjectsOpen && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-50">
                    <div className="py-1">
                      <Link
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#fef2e6] duration-300"
                      >
                        فيزياء 2 ثانوي
                      </Link>
                      <Link
                        href="#"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-[#fef2e6] duration-300"
                      >
                        فيزياء 3 ثانوي
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Leadership Board */}
              <Link
                href="#"
                className="text-lg font-medium text-gray-700 hover:text-[#f3830a] transition-colors duration-200"
              >
                لائحة الصدارة
              </Link>

              {/* Instructions */}
              <Link
                href="#"
                className="text-lg font-medium text-gray-700 hover:text-[#f3830a] transition-colors duration-200"
              >
                التعليمات
              </Link>
            </div>

            {/* Auth Section - Left side */}
            <div className="flex items-center space-x-4 space-x-reverse">
              {isAuthenticated() ? (
                // User is logged in - show user info and logout button
                <div className="flex items-center space-x-3 space-x-reverse">


                  {/* Logout Button - Compact */}
                  <div className="relative group">
                    <button
                      onClick={logout}
                      className="flex items-center gap-1.5 px-6 py-4 bg-gradient-to-r from-red-600 to-red-800 text-white rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg border border-red-400"
                    >
                      <HiLogout className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-12" />
                      <span className="text-md font-semibold hidden sm:inline">
                        تسجيل خروج
                      </span>
                    </button>
                  </div>
                </div>
              ) : (
                // User is not logged in - show register button
                <button
                  onClick={() => setIsRegisterPopupOpen(true)}
                  className="relative lg:w-48 lg:h-16 w-32 h-12 hover:scale-105 transition-transform duration-200"
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  <div className="absolute inset-0">
                    <img
                      src="/sign_upbtn (1).svg"
                      alt="sign up background"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="relative flex items-center justify-center h-full ">
                    <div className="w-8 h-8 lg:w-10 lg:h-10 ml-2 flex items-center justify-center">
                      <Lottie
                        animationData={atomAnimation}
                        loop={true}
                        autoplay={true}
                        speed={isHovered ? 2 : 1}
                        style={{ width: "100%", height: "100%" }}
                      />
                    </div>
                    <span className="text-sm lg:text-lg font-medium text-black font-marhey flex items-center gap-1">
                      سجل
                      <span className="text-sm lg:text-lg font-medium text-[#f3830a] font-marhey">
                        معانا!
                      </span>
                    </span>
                  </div>
                </button>
              )}

              {/* Mobile Menu Button */}
              <button
                className="lg:hidden p-2 transition-all duration-300"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <div className="relative w-6 h-6">
                  <HiMenu
                    className={`absolute inset-0 w-6 h-6 text-[#f3830a] transition-all duration-300 ${
                      isMobileMenuOpen
                        ? "opacity-0 rotate-90"
                        : "opacity-100 rotate-0"
                    }`}
                  />
                  <HiX
                    className={`absolute inset-0 w-6 h-6 text-[#f3830a] transition-all duration-300 ${
                      isMobileMenuOpen
                        ? "opacity-100 rotate-0"
                        : "opacity-0 -rotate-90"
                    }`}
                  />
                </div>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden bg-white border-t border-gray-200 py-4">
              <div className="px-8 space-y-4">
                {/* Academic Stages */}
                <div>
                  <button
                    onClick={() => setIsStagesOpen(!isStagesOpen)}
                    className="flex items-center justify-between w-full text-gray-700 hover:text-[#f3830a] transition-colors duration-200"
                  >
                    <span className="text-lg font-medium">
                      المراحل الدراسية
                    </span>
                    <HiChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isStagesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isStagesOpen && (
                    <div className="mt-2 space-y-2 pr-4 bg-gray-200 p-3 rounded-md ">
                      <Link
                        href="#"
                        className="block text-gray-700 hover:text-[#f3830a] duration-300"
                      >
                        الصف الاول الثانوي
                      </Link>
                      <Link
                        href="#"
                        className="block text-gray-700 hover:text-[#f3830a] duration-300"
                      >
                        الصف الثاني الثانوي
                      </Link>
                      <Link
                        href="#"
                        className="block text-gray-700 hover:text-[#f3830a] duration-300"
                      >
                        الصف الثالث الثانوي
                      </Link>
                    </div>
                  )}
                </div>

                {/* Study Materials */}
                <div>
                  <button
                    onClick={toggleSubjects}
                    className="flex items-center justify-between w-full text-gray-700 hover:text-[#f3830a] transition-colors duration-200"
                  >
                    <span className="text-lg font-medium">المواد الدراسية</span>
                    <HiChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isSubjectsOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isSubjectsOpen && (
                    <div className="mt-2 space-y-2 pr-4 bg-gray-200 p-3 rounded-md">
                      <Link
                        href="#"
                        className="block text-gray-700 hover:text-[#f3830a] duration-300"
                      >
                        الفيزياء
                      </Link>
                      <Link
                        href="#"
                        className="block text-gray-700 hover:text-[#f3830a] duration-300"
                      >
                        الكيمياء
                      </Link>
                      <Link
                        href="#"
                        className="block text-gray-700 hover:text-[#f3830a] duration-300"
                      >
                        الرياضيات
                      </Link>
                    </div>
                  )}
                </div>

                {/* Other Menu Items */}
                <Link
                  href="#"
                  className="block text-lg font-medium text-gray-700 hover:text-[#f3830a] duration-300"
                >
                  لائحة الصدارة
                </Link>
                <Link
                  href="#"
                  className="block text-lg font-medium text-gray-700 hover:text-[#f3830a] duration-300"
                >
                  التعليمات
                </Link>

                {/* Auth Section for Mobile */}
                {isAuthenticated() ? (
                  <div className="pt-4 border-t border-gray-200">

                    {/* Logout Button - Mobile */}
                    <button
                      onClick={logout}
                      className="w-full flex items-center justify-center gap-2 px-3 py-2.5 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-300 transform hover:scale-[1.02] shadow-md hover:shadow-lg border border-red-400 font-semibold"
                    >
                      <HiLogout className="w-4 h-4 transition-transform duration-300" />
                      <span className="text-sm font-semibold">تسجيل خروج</span>
                    </button>
                  </div>
                ) : (
                  <div className="pt-4 border-t border-gray-200 space-y-3">
                    <Link
                      href="/login"
                      className="block w-full text-center py-3 px-4 bg-[#f3830a] text-white rounded-lg hover:bg-[#e67600] transition-colors duration-200"
                    >
                      تسجيل دخول
                    </Link>
                    <Link
                      href="/SignUp"
                      className="block w-full text-center py-3 px-4 border-2 border-[#f3830a] text-[#f3830a] rounded-lg hover:bg-[#f3830a] hover:text-white transition-colors duration-200"
                    >
                      تسجيل جديد
                    </Link>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Register Popup */}
      {isRegisterPopupOpen && (
        <div className="fixed inset-0 bg-black/20 bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div
            ref={popupRef}
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden"
          >
            {/* Background Image with Blur */}
            <div className="relative h-48 bg-gradient-to-br from-black to-primary">
              <div className="absolute inset-0 bg-black/20"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white">
                  <h1 className="text-2xl font-bold mb-2">
                    منصة أ. احمد الغنام للفيزياء
                  </h1>
                  <p className="text-lg font-semibold">الصف الثالث الثانوي</p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              <p className="text-gray-600 text-center mb-8 text-lg">
                ابدأ رحلتك العلمية معنا
              </p>

              {/* Buttons */}
              <div className="space-y-4">
                {/* Login Button */}
                <Link
                  href="/login"
                  onClick={() => setIsRegisterPopupOpen(false)}
                  className="w-full py-4 px-6 rounded-xl text-white font-semibold text-lg flex items-center justify-center gap-3 bg-gradient-to-l from-orange-400 to-yellow-400 hover:from-orange-500 hover:to-yellow-500 transition-all duration-300 transform hover:scale-105"
                >
                  <HiArrowRight className="text-xl" />
                  تسجيل الدخول
                </Link>

                {/* Register Button */}
                <Link
                  href="/SignUp"
                  onClick={() => setIsRegisterPopupOpen(false)}
                  className="w-full py-4 px-6 rounded-xl text-white font-semibold text-lg flex items-center justify-center gap-3 bg-gradient-to-l from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105"
                >
                  <HiUserAdd className="text-xl" />
                  تسجيل جديد
                </Link>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setIsRegisterPopupOpen(false)}
                className="absolute top-4 left-4 text-black transition-colors duration-200"
              >
                <HiX className="text-4xl" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
