import React from "react";

const AboutTeacher = () => {
  return (
    <div
      className="lg:h-[85vh] relative"
      style={{
        backgroundImage: "url('/imgi_6_bg-light.svg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* الأمواج المنقطة البرتقالية والزرقاء */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
  {/* الموجة البرتقالية العلوية */}
  <svg
    className="absolute top-0 left-0 w-full"
    viewBox="0 0 1200 120"
    preserveAspectRatio="none"
  >
    <path
      d="M0,0 C600,100 600,20 1200,80"
      fill="none"
      stroke="#FF6B35"
      strokeWidth="3"
      strokeDasharray="10,10"
      opacity="0.8"
    />
  </svg>

  {/* الموجة الزرقاء السفلية */}
  <svg
    className="absolute bottom-0 left-0 w-full"
    viewBox="0 0 1200 120"
    preserveAspectRatio="none"
  >
    <path
      d="M0,120 C600,20 600,100 1200,40"
      fill="none"
      stroke="#4ECDC4"
      strokeWidth="3"
      strokeDasharray="10,10"
      opacity="0.8"
    />
  </svg>
</div>


      <div className="container mx-auto flex flex-col-reverse lg:flex-row items-center justify-center lg:gap-20 gap-10 py-8 px-4 md:px-12 relative">
        {/* Right Side: Text */}
        <div className="flex-1  text-base md:text-lg font-normal">
          <h2 className="font-bold flex items-center flex-row gap-2 text-4xl md:text-8xl text-black mb-4 font-marhey">
            أ.احمد
            <span className="relative flex items-center justify-center">
              <img
                src="/cercuit.svg"
                alt="cercuit.svg"
                className="object-cover w-[400px]"
              />
              <span className="absolute text-4xl md:text-7xl font-bold text-primary font-marhey flex items-center gap-1">
                الغنام
              </span>
            </span>
          </h2>
          <p className="mb-5 text-lg md:text-xl leading-relaxed lg:w-[600px]">
            اضمن الدرجة الكاملة في فيزياء الثانوية العامة مع مستر احمد الغنام و
            انضم للأوائل مع أقوى نظام متابعة و شروحات و تمارين على المادة
          </p>
          <button
            dir="rtl"
            className="inline-flex items-center justify-between gap-3 rounded-full bg-green-500 px-6 py-3 text-white font-extrabold shadow-md hover:bg-green-600 flash-button  active:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-300 transition"
          >
            <span className="relative grid place-items-center">
              <img src="/magntic.svg" alt="file icon" className="w-12 h-12" />
            </span>
            <span className="whitespace-nowrap font-bold text-2xl font-marhey ">
              انضم للأوائل
            </span>
          </button>
          <div className="mt-10">
            <ul className="flex items-start  md:flex-row flex-col gap-7">
              <li className="flex items-center gap-2">
                <img src="/imgi_3_success.svg" alt="" />
                <span className="font-extrabold text-xl">طريقك للنجاح</span>
              </li>
              <li className="flex items-center gap-2">
                <img src="/imgi_4_a.svg" alt="" />
                <span className="font-extrabold text-xl">أقوى نظام متابعة</span>
              </li>
              <li className="flex items-center gap-2">
                <img src="/imgi_5_brain.svg" alt="" />
                <span className="font-extrabold text-xl">
                  هنجهزك في كل نقطة
                </span>
              </li>
            </ul>
          </div>
        </div>
        {/* Left Side: Image */}
        <div className="flex-1 flex justify-center mb-6 md:mb-0">
          <img src="/hero.webp" alt="About Two" className="float-animation" />
        </div>
      </div>
    </div>
  );
};

export default AboutTeacher;
