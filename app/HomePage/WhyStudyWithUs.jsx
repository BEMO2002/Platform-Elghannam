import React from "react";

const WhyStudyWithUs = () => {
  const features = [
    {
      title: "من أهم مدرس الفيزياء في القاهرة",
      description:
        "سمعة مهنية محترف بها في الأوساط التعليمية، مع خبرة واسعة في إرسال الطلاب للدرجات الهائية في امتحانات الثانوية العامة بأحدث الطرق ",
      image: "/WhySection/download (2).svg",
    },
    {
      title: "نظام تعليمي شامل ومتطور",
      description:
        "متصات رقمية متعددة تشمل محتوى تفاعلي ومراجعات مكنفة، مع رسائل تحفيزية لبناء ثقة الطلاب: 'قليل من أجل أحلامك ولا تؤمن بالمستحيل'",
      image: "/WhySection/download.svg",
    },
    {
      title: "منهجية الأسئلة أحمد الغنام المتميزة",
      description:
        "مهارات شخصية وفكرية مرنة الشرح من خلال التعليقات والآمتلة العملية لتيسيراً أصعب مفاهيم الفيزياء وحلها سهلة القيم والتطبيق",
      image: "/WhySection/download (3).svg",
    },
    {
      title: "التدريب المتخصص على الامتحانات",
      description:
        "تدريب دقيق ومتميز على طرق الامتحانات مع تحليل استراتيجي لتوزيع الدرجات، لضمان تحقيق أعلى النتائج في وقت قياسي",
      image: "/WhySection/download (1).svg",
    },
  ];

  // Function to highlight first word
  const highlightFirstWord = (text) => {
    const words = text.split(" ");
    return (
      <>
        <span className="text-primary">{words[0]}</span>{" "}
        {words.slice(1).join(" ")}
      </>
    );
  };

  return (
    <div>
      <div className="container mx-auto flex flex-col-reverse lg:flex-row items-center justify-center lg:gap-20 gap-10 py-8 px-4 md:px-12 relative">
        {/* Right Side: Text - Grid */}
        <div className="flex-1 text-base md:text-lg font-normal">
          <h2 className="text-4xl font-bold font-marhey mb-5 leading-[70px]">
            ليه تذاكر معانا{" "}
            <span className="text-4xl text-primary font-bold font-marhey mb-5 leading-[70px]">
              الفيزياء؟
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="relative overflow-hidden hover:shadow-xl rounded-lg p-6 h-64 transition-all duration-300 hover:scale-[1.02]"
              >
                {/* Icon at the top */}
                <div className="flex justify-center mb-2">
                  <div className="w-16 h-16  flex items-center justify-center">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className=" object-contain"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col justify-start">
                  <h3 className="text-lg font-bold text-base mb-3 text-center">
                    {highlightFirstWord(feature.title)}
                  </h3>
                  <p className="text-gray-600 text-center text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Left Side: Image */}
        <div className="flex-1 flex justify-center mb-6 md:mb-0">
          <img
            src="/WhySection/imgi_10_about-section.webp"
            alt="About uS"
            className="float-animation max-w-full h-auto"
          />
        </div>
      </div>
    </div>
  );
};

export default WhyStudyWithUs;
