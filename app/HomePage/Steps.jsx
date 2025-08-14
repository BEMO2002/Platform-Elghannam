import React from "react";

const PhysicsBox = ({ title, subtitle, imageUrl, bgColor }) => {
  return (
    <div className="relative group overflow-hidden rounded-xl border-dashed border-2 border-gray-200 h-56 flex flex-col items-center justify-center transition-all duration-300  hover:shadow-lg hover:scale-105 bg-white">
      {/* Image instead of icon */}
      <div className="w-20 h-20 mt-5  overflow-hidden mb-4 group-hover:scale-110 transition-transform duration-300 relative z-20">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="z-10 text-center p-4 group-hover:text-white transition-colors duration-300">
        <h3 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-white transition-colors duration-300">
          {title}
        </h3>
        <div className="flex items-center justify-center gap-2">
          <p className="text-lg text-gray-600 group-hover:text-white transition-colors duration-300">
            {subtitle}
          </p>
          <span className="text-gray-500 group-hover:text-white transition-colors duration-300">
            📚
          </span>
        </div>
      </div>

      {/* Background color that expands on hover */}
      <div
        className={`absolute inset-0 ${bgColor} opacity-0 group-hover:opacity-100 transition-all duration-300 scale-0 group-hover:scale-100 `}
      ></div>
    </div>
  );
};

const PhysicsGrid = () => {
  const boxes = [
    {
      title: "فيزياء 3 ث",
      subtitle: "الصف الثالث الثانوي",
      imageUrl: "/3.webp",
      bgColor: "bg-purple-500",
    },
    {
      title: "فيزياء 2 ث",
      subtitle: "الصف الثاني الثانوي",
      imageUrl: "/2.webp",
      bgColor: "bg-yellow-500",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-right mb-15">
        <h2 className="lg:text-4xl md:text-4xl text-3xl font-bold font-marhey text-black mb-4">
          المراحل
          <span className="text-primary lg:text-4xl md:text-4xl text-3xl font-bold font-marhey">
            {" "}
            الدراسية
          </span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl ">
        {boxes.map((box, index) => (
          <PhysicsBox
            key={index}
            title={box.title}
            subtitle={box.subtitle}
            imageUrl={box.imageUrl}
            bgColor={box.bgColor}
          />
        ))}
      </div>
    </div>
  );
};

export default PhysicsGrid;
