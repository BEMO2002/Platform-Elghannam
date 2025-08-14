"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import axios from "axios";
import {
  HiEye,
  HiEyeOff,
  HiUser,
  HiMail,
  HiPhone,
  HiLockClosed,
  HiArrowRight,
  HiArrowLeft,
  HiLocationMarker,
  HiIdentification,
  HiAcademicCap,
  HiPhotograph,
} from "react-icons/hi";

const SignUp = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    studentMobile: "",
    parentMobile: "",
    city: "",
    governorate: "",
    nationalId: "",
    country: "مصر",
    password: "",
    confirmPassword: "",
    educationalCategory: "",
    educationalLevel: "",
    registrationType: "",
    image: null,
  });

  const router = useRouter();

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData({
      ...formData,
      [name]: type === "file" ? files[0] : value,
    });
  };

  const validateStep = (step) => {
    const arabicRegex = /^[\u0600-\u06FF\s]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^01[0-2,5]{1}[0-9]{8}$/;
    const nationalIdRegex = /^[0-9]{14}$/;

    switch (step) {
      case 1:
        // التحقق من الاسم الكامل
        if (!formData.fullName.trim()) {
          toast.error("يرجى إدخال الاسم الكامل");
          return false;
        }
        if (!arabicRegex.test(formData.fullName.trim())) {
          toast.error("يرجى إدخال الاسم باللغة العربية فقط");
          return false;
        }
        if (formData.fullName.trim().length < 3) {
          toast.error("الاسم يجب أن يكون 3 أحرف على الأقل");
          return false;
        }

        // التحقق من البريد الإلكتروني
        if (!formData.email.trim()) {
          toast.error("يرجى إدخال البريد الإلكتروني");
          return false;
        }
        if (!emailRegex.test(formData.email)) {
          toast.error("يرجى إدخال بريد إلكتروني صحيح");
          return false;
        }

        // التحقق من رقم هاتف الطالب
        if (!formData.studentMobile.trim()) {
          toast.error("يرجى إدخال رقم هاتف الطالب");
          return false;
        }
        if (!phoneRegex.test(formData.studentMobile.trim())) {
          toast.error("يرجى إدخال رقم هاتف مصري صحيح (مثال: 01234567890)");
          return false;
        }

        // التحقق من رقم هاتف ولي الأمر
        if (!formData.parentMobile.trim()) {
          toast.error("يرجى إدخال رقم هاتف ولي الأمر");
          return false;
        }
        if (!phoneRegex.test(formData.parentMobile.trim())) {
          toast.error("يرجى إدخال رقم هاتف مصري صحيح لولي الأمر");
          return false;
        }

        // التحقق من المدينة
        if (formData.city.trim() && !arabicRegex.test(formData.city.trim())) {
          toast.error("يرجى إدخال اسم المدينة باللغة العربية");
          return false;
        }

        // التحقق من المحافظة
        if (
          formData.governorate.trim() &&
          !arabicRegex.test(formData.governorate.trim())
        ) {
          toast.error("يرجى إدخال اسم المحافظة باللغة العربية");
          return false;
        }

        // التحقق من الرقم القومي
        if (
          formData.nationalId.trim() &&
          !nationalIdRegex.test(formData.nationalId.trim())
        ) {
          toast.error("الرقم القومي يجب أن يكون 14 رقم");
          return false;
        }

        break;

      case 2:
        // التحقق من كلمة المرور
        if (!formData.password) {
          toast.error("يرجى إدخال كلمة المرور");
          return false;
        }
        if (formData.password.length < 8) {
          toast.error("كلمة المرور يجب أن تكون 8 أحرف على الأقل");
          return false;
        }
        if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
          toast.error("كلمة المرور يجب أن تحتوي على حرف كبير وحرف صغير ورقم");
          return false;
        }

        // التحقق من تأكيد كلمة المرور
        if (!formData.confirmPassword) {
          toast.error("يرجى تأكيد كلمة المرور");
          return false;
        }
        if (formData.password !== formData.confirmPassword) {
          toast.error("كلمات المرور غير متطابقة");
          return false;
        }

        break;

      case 3:
        // التحقق من الفئة التعليمية
        if (!formData.educationalCategory.trim()) {
          toast.error("يرجى إدخال الفئة التعليمية");
          return false;
        }
        if (!arabicRegex.test(formData.educationalCategory.trim())) {
          toast.error("يرجى إدخال الفئة التعليمية باللغة العربية");
          return false;
        }

        // التحقق من المستوى التعليمي
        if (!formData.educationalLevel.trim()) {
          toast.error("يرجى إدخال المستوى التعليمي");
          return false;
        }
        if (!arabicRegex.test(formData.educationalLevel.trim())) {
          toast.error("يرجى إدخال المستوى التعليمي باللغة العربية");
          return false;
        }

        // التحقق من نوع التسجيل
        if (!formData.registrationType.trim()) {
          toast.error("يرجى إدخال نوع التسجيل");
          return false;
        }
        if (!arabicRegex.test(formData.registrationType.trim())) {
          toast.error("يرجى إدخال نوع التسجيل باللغة العربية");
          return false;
        }

        break;
    }

    return true;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep < 3) {
        setCurrentStep(currentStep + 1);
        toast.success("تم الانتقال للمرحلة التالية");
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      toast.info("تم العودة للمرحلة السابقة");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // التحقق من صحة جميع المراحل قبل الإرسال
    if (!validateStep(1) || !validateStep(2) || !validateStep(3)) {
      return;
    }

    setLoading(true);

    // إنشاء FormData للـ API
    const submitData = new FormData();
    submitData.append("email", formData.email.trim());
    submitData.append("password", formData.password);
    submitData.append("confirmPassword", formData.confirmPassword);
    submitData.append("fullName", formData.fullName.trim());
    submitData.append("studentMobile", formData.studentMobile.trim());
    submitData.append("parentMobile", formData.parentMobile.trim());
    submitData.append(
      "educationalCategory",
      formData.educationalCategory.trim()
    );
    submitData.append("educationalLevel", formData.educationalLevel.trim());
    submitData.append("registrationType", formData.registrationType.trim());
    submitData.append("nationalId", formData.nationalId.trim() || "");
    submitData.append("city", formData.city.trim() || "");
    submitData.append("governorate", formData.governorate.trim() || "");
    submitData.append("country", formData.country);
    if (formData.image) {
      submitData.append("image", formData.image);
    }

    try {
      console.log("Form Data being sent:");
      for (let [key, value] of submitData.entries()) {
        console.log(`${key}: ${value}`);
      }

      const response = await axios.post(
        "https://crsplatform.runasp.net/api/Account/register",
        submitData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      toast.success("تم التسجيل بنجاح! سيتم توجيهك لصفحة تسجيل الدخول");
      setTimeout(() => {
        router.push("/login");
      }, 2000);
    } catch (error) {
      console.error("Registration error:", error);
      console.error("Error response data:", error.response?.data);

      if (error.response?.data?.errors) {
        error.response.data.errors.forEach((errorMsg) => {
          toast.error(errorMsg);
        });
      } else if (error.response?.data?.message) {
        toast.error(`خطأ في التسجيل: ${error.response.data.message}`);
      } else {
        toast.error("حدث خطأ في الاتصال بالخادم");
      }
    } finally {
      setLoading(false);
    }
  };

  const renderStepIndicator = () => (
    <div className="flex justify-center mb-8">
      <div className="flex items-center lg:gap-6 gap-3">
        <div className="flex flex-col items-center">
          <div
            className={`lg:w-14 lg:h-14 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg border-2 ${
              currentStep >= 1
                ? "bg-[#f3830a] border-[#f3830a]"
                : "bg-gray-200 border-gray-300 text-gray-500"
            }`}
          >
            1
          </div>
          <span className="text-sm mt-3 text-gray-700 font-medium text-center leading-tight">
            المعلومات
            <br />
            الشخصية
          </span>
        </div>
        <div
          className={`w-20 h-0.5 ${
            currentStep >= 2 ? "bg-[#f3830a]" : "bg-gray-300"
          }`}
        ></div>
        <div className="flex flex-col items-center">
          <div
            className={`lg:w-14 lg:h-14 w-10 h-10  rounded-full flex items-center justify-center text-white font-bold text-lg border-2 ${
              currentStep >= 2
                ? "bg-[#f3830a] border-[#f3830a]"
                : "bg-gray-200 border-gray-300 text-gray-500"
            }`}
          >
            2
          </div>
          <span className="text-sm mt-3 text-gray-700 font-medium text-center leading-tight">
            معلومات
            <br />
            الأمان
          </span>
        </div>
        <div
          className={`w-20 h-0.5 ${
            currentStep >= 3 ? "bg-[#f3830a]" : "bg-gray-300"
          }`}
        ></div>
        <div className="flex flex-col items-center">
          <div
            className={`lg:w-14 lg:h-14 w-10 h-10  rounded-full flex items-center justify-center text-white font-bold text-lg border-2 ${
              currentStep >= 3
                ? "bg-[#f3830a] border-[#f3830a]"
                : "bg-gray-200 border-gray-300 text-gray-500"
            }`}
          >
            3
          </div>
          <span className="text-sm mt-3 text-gray-700 font-medium text-center leading-tight">
            معلومات
            <br />
            إضافية
          </span>
        </div>
      </div>
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-[#f3830a] mb-6">
        المعلومات الشخصية
      </h2>
      <div className="relative">
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          <HiUser className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f3830a] focus:border-transparent transition-all duration-200"
          placeholder="الاسم الكامل *"
        />
      </div>
      <div className="relative">
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          <HiMail className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f3830a] focus:border-transparent transition-all duration-200"
          placeholder="البريد الإلكتروني *"
        />
      </div>
      <div className="relative">
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          <HiPhone className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="tel"
          name="studentMobile"
          value={formData.studentMobile}
          onChange={handleChange}
          required
          maxLength="11"
          className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f3830a] focus:border-transparent transition-all duration-200"
          placeholder="رقم هاتف الطالب * (مثال: 01234567890)"
        />
      </div>
      <div className="relative">
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          <HiPhone className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="tel"
          name="parentMobile"
          value={formData.parentMobile}
          onChange={handleChange}
          required
          maxLength="11"
          className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f3830a] focus:border-transparent transition-all duration-200"
          placeholder="رقم هاتف ولي الأمر * (مثال: 01234567890)"
        />
      </div>
      <div className="relative">
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          <HiLocationMarker className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          name="country"
          value={formData.country}
          disabled
          className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-lg bg-gray-50 text-gray-600 cursor-not-allowed"
          placeholder="الدولة"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative">
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <HiLocationMarker className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f3830a] focus:border-transparent transition-all duration-200"
            placeholder="المدينة"
          />
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <HiLocationMarker className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            name="governorate"
            value={formData.governorate}
            onChange={handleChange}
            className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f3830a] focus:border-transparent transition-all duration-200"
            placeholder="المحافظة"
          />
        </div>
      </div>
      <div className="relative">
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          <HiIdentification className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          name="nationalId"
          value={formData.nationalId}
          onChange={handleChange}
          maxLength="14"
          className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f3830a] focus:border-transparent transition-all duration-200"
          placeholder="الرقم القومي (14 رقم)"
        />
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-[#f3830a] mb-6">معلومات الأمان</h2>
      <div className="relative">
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          <HiLockClosed className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type={showPassword ? "text" : "password"}
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f3830a] focus:border-transparent transition-all duration-200"
          placeholder="كلمة المرور *"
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
      <div className="relative">
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          <HiLockClosed className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type={showConfirmPassword ? "text" : "password"}
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f3830a] focus:border-transparent transition-all duration-200"
          placeholder="تأكيد كلمة المرور *"
        />
        <button
          type="button"
          className="absolute inset-y-0 left-0 pl-3 flex items-center"
          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
        >
          {showConfirmPassword ? (
            <HiEyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
          ) : (
            <HiEye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
          )}
        </button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-[#f3830a] mb-6">معلومات إضافية</h2>
      <div className="relative">
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          <HiAcademicCap className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          name="educationalCategory"
          value={formData.educationalCategory}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f3830a] focus:border-transparent transition-all duration-200"
          placeholder="الفئة التعليمية *"
        />
      </div>
      <div className="relative">
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          <HiAcademicCap className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          name="educationalLevel"
          value={formData.educationalLevel}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f3830a] focus:border-transparent transition-all duration-200"
          placeholder="المستوى التعليمي *"
        />
      </div>
      <div className="relative">
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          <HiUser className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          name="registrationType"
          value={formData.registrationType}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f3830a] focus:border-transparent transition-all duration-200"
          placeholder="نوع التسجيل *"
        />
      </div>
      <div className="relative">
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          <HiPhotograph className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="file"
          name="image"
          onChange={handleChange}
          accept="image/*"
          className="w-full px-4 py-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f3830a] focus:border-transparent transition-all duration-200 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#f3830a] file:text-white hover:file:bg-[#e67600]"
        />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen relative">
      <div className="">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/imgi_6_bg-light.svg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>
      </div>
      <div className="relative z-10 min-h-screen flex items-center justify-center md:p-4 p-2">
        <div className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full">
          <div className="flex">
            <div className="w-full lg:w-1/2 p-8 lg:p-12">
              <div className="text-center mb-8">
                <h1 className="text-4xl font-bold text-[#f3830a] mb-2">
                  تسجيل جديد
                </h1>
                <div className="w-24 h-1 bg-[#f3830a] mx-auto"></div>
              </div>
              {renderStepIndicator()}
              <form onSubmit={handleSubmit} className="space-y-6">
                {currentStep === 1 && renderStep1()}
                {currentStep === 2 && renderStep2()}
                {currentStep === 3 && renderStep3()}
                <div className="flex justify-center gap-4 pt-6">
                  {currentStep > 1 && (
                    <button
                      type="button"
                      onClick={prevStep}
                      className="flex items-center gap-2 px-6 py-3 border-2 border-[#f3830a] text-[#f3830a] bg-white rounded-lg font-semibold hover:bg-[#f3830a] hover:text-white transition-all duration-300"
                    >
                      السابق
                      <HiArrowRight className="text-xl" />
                    </button>
                  )}
                  {currentStep < 3 ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="flex items-center gap-2 px-6 py-3 bg-[#f3830a] text-white rounded-lg font-semibold hover:bg-[#e67600] transition-all duration-300"
                    >
                      <HiArrowLeft className="text-xl" />
                      التالي
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex items-center gap-2 px-6 py-3 bg-[#f3830a] text-white rounded-lg font-semibold hover:bg-[#e67600] transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                      <HiArrowLeft className="text-xl" />
                      {loading ? "جاري إنشاء الحساب..." : "إنشاء الحساب"}
                    </button>
                  )}
                </div>
                <div className="text-center pt-4">
                  <Link
                    href="/login"
                    className="text-gray-600 hover:text-[#f3830a] transition-colors duration-200"
                  >
                    لديك حساب بالفعل؟ سجل دخولك
                  </Link>
                </div>
              </form>
            </div>
            <div className="hidden lg:flex lg:w-1/2 relative">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: "url('/loginandsignup.png')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-0 bg-black/40 bg-opacity-40"></div>
              </div>
              <div className="absolute -top-4 -left-8">
                <img src="/shape.svg" alt="" />
              </div>
              <div className="relative z-10 flex flex-col justify-center items-center text-white text-center mt-50 p-12">
                <div className="max-w-md space-y-6">
                  <h2 className="text-4xl font-bold leading-tight">
                    انضم إلى مجتمعنا التعليمي
                  </h2>
                  <p className="text-xl leading-relaxed">
                    ابدأ رحلتك العلمية مع منصة أ. احمد الغنام للفيزياء
                  </p>
                  <p className="text-lg">
                    اكتشف عالم الفيزياء معنا واصنع{" "}
                    <span className="text-yellow-300 font-bold">مستقبلك!</span>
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

export default SignUp;