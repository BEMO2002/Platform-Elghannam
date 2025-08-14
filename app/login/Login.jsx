"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";
import { HiEye, HiEyeOff, HiDocumentText } from "react-icons/hi";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const { login, loading } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(formData.email, formData.password);
    if (result.success) {
      router.push("/"); // الانتقال للصفحة الرئيسية بعد تسجيل الدخول
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen  relative">
      {/* Background Pattern */}
      <div className="">
        <div className="absolute inset-0" 
                        style={{
                          backgroundImage: "url('/imgi_6_bg-light.svg')",
                          backgroundSize: "cover",
                          backgroundPosition: "center",
                        }}
        ></div>
      </div>

      {/* Main Container */}
      <div className="relative z-10 min-h-screen flex items-center justify-center md:p-4 p-2">
        <div className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full ">
          <div className="flex">
            {/* Left Section - Form */}
            <div className="w-full lg:w-1/2 p-8 lg:p-12">
              {/* Title */}
              <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-[#f3830a] mb-2">تسجيل دخول</h1>
                <div className="w-24 h-1 bg-[#f3830a] mx-auto"></div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email/Phone Field */}
                <div>
                  <input
                    type="text"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f3830a] focus:border-transparent transition-all duration-200"
                    placeholder="اكتب ايميلك او رقم التليفون"
                  />
                </div>

                {/* Password Field */}
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f3830a] focus:border-transparent transition-all duration-200"
                    placeholder="اكتب كلمة السر"
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 left-0 pl-3 flex items-center"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <HiEyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                    ) : (
                      <HiEye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                    )}
                  </button>
                </div>

                {/* Forgot Password */}
                <div className="text-right">
                  <Link
                    href="/forgot-password"
                    className="text-sm text-gray-600 hover:text-[#f3830a] transition-colors duration-200"
                  >
                    هل نسيت كلمة المرور؟
                  </Link>
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#f3830a] text-white py-3 px-6 rounded-lg font-semibold text-lg hover:bg-[#e67600] transition-all duration-300 flash-button  disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {loading ? "جاري تسجيل الدخول..." : "تسجيل"}
                </button>

                {/* Sign Up Link */}
                <div className="text-center">
                  <Link
                    href="/SignUp"
                    className="text-gray-600 hover:text-[#f3830a] transition-colors duration-200"
                  >
                    ليس لديك حساب؟ تسجيل جديد
                  </Link>
                </div>

                {/* Instructions Button */}
                <button
                  type="button"
                  className="w-full border-2 border-[#f3830a] text-[#f3830a] bg-white py-3 px-6 rounded-lg font-semibold text-lg hover:bg-[#f3830a] hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <HiDocumentText className="text-xl" />
                  عرض التعليمات
                </button>
              </form>
            </div>

            {/* Right Section - Image */}
            <div className="hidden lg:flex lg:w-1/2 relative">
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: "url('/loginandsignup.png')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 bg-opacity-40"></div>
              </div>

              {/* Decorative Element */}
              <div className="absolute -top-4 -left-8 ">
                <img src="/shape.svg" alt="" />
              </div>

              {/* Content */}
              <div className="relative z-10 flex flex-col justify-center items-center text-white text-center mt-50 p-12">
                <div className="max-w-md space-y-6">
                  <h2 className="text-4xl font-bold leading-tight">
                    مرحباً بك في عالم الفيزياء المتقدمة
                  </h2>
                  <p className="text-xl leading-relaxed">
                    منصة تعليمية متخصصة في فيزياء الثانوية العامة
                  </p>
                  <p className="text-lg">
                    انضم إلى رحلة الاكتشاف العلمي{" "}
                    <span className="text-yellow-300 font-bold">معنا!</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;