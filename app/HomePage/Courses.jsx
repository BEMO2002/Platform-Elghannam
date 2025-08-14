"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";

const CourseDurationCounter = ({ durationDays }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: durationDays,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Convert days to total seconds
    const totalSeconds = durationDays * 24 * 60 * 60;

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime.seconds > 0) {
          return { ...prevTime, seconds: prevTime.seconds - 1 };
        } else if (prevTime.minutes > 0) {
          return { ...prevTime, minutes: prevTime.minutes - 1, seconds: 59 };
        } else if (prevTime.hours > 0) {
          return {
            ...prevTime,
            hours: prevTime.hours - 1,
            minutes: 59,
            seconds: 59,
          };
        } else if (prevTime.days > 0) {
          return {
            ...prevTime,
            days: prevTime.days - 1,
            hours: 23,
            minutes: 59,
            seconds: 59,
          };
        }
        return prevTime;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [durationDays]);

  return (
    <div className="flex items-center justify-center space-x-2 rtl:space-x-reverse ">
      {/* Days */}
      <div className="text-center">
        <div className="bg-gradient-to-r from-orange-400 to-orange-600 text-white rounded-lg px-3 py-2 min-w-[50px] shadow-lg">
          <div className="text-white text-lg font-bold">{timeLeft.days}</div>
          <div className="text-white/90 text-xs">يوم</div>
        </div>
      </div>

      {/* Separator */}
      <div className="text-orange-500 text-xl font-bold">:</div>

      {/* Hours */}
      <div className="text-center">
        <div className="bg-gradient-to-r from-orange-400 to-orange-600 text-white rounded-lg px-3 py-2 min-w-[50px] shadow-lg">
          <div className="text-white text-lg font-bold">
            {timeLeft.hours.toString().padStart(2, "0")}
          </div>
          <div className="text-white/90 text-xs">ساعة</div>
        </div>
      </div>

      {/* Separator */}
      <div className="text-orange-500 text-xl font-bold">:</div>

      {/* Minutes */}
      <div className="text-center">
        <div className="bg-gradient-to-r from-orange-400 to-orange-600 text-white rounded-lg px-3 py-2 min-w-[50px] shadow-lg">
          <div className="text-white text-lg font-bold">
            {timeLeft.minutes.toString().padStart(2, "0")}
          </div>
          <div className="text-white/90 text-xs">دقيقة</div>
        </div>
      </div>

      {/* Separator */}
      <div className="text-orange-500 text-xl font-bold">:</div>

      {/* Seconds */}
      <div className="text-center">
        <div className="bg-gradient-to-r from-orange-400 to-orange-600 text-white rounded-lg px-3 py-2 min-w-[50px] shadow-lg">
          <div className="text-white text-lg font-bold">
            {timeLeft.seconds.toString().padStart(2, "0")}
          </div>
          <div className="text-white/90 text-xs">ثانية</div>
        </div>
      </div>
    </div>
  );
};

const CourseCard = ({ course }) => {
  const formatPrice = (price, discount) => {
    const discountedPrice = price - (price * discount) / 100;
    return discountedPrice.toFixed(2);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 ">
      {/* Top Section - Course Thumbnail */}
      <div className="relative">
        <img
          src={course.imageCover}
          alt={course.name}
          className="w-full h-48 object-cover"
        />

        {/* Overlay Text */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/50">
          {/* Top Left Banner */}
          <div className="absolute top-3 left-3">
            <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold">
              {course.name}
            </span>
          </div>

          {/* Center Title */}
          <div className="absolute inset-0 flex items-center justify-center">
            <h2 className="text-white text-2xl font-bold text-center">
              {course.name}
            </h2>
          </div>
        </div>
      </div>

      {/* Duration Counter - Now in the card body */}
      <div className="px-6 py-4 bg-white">
        <CourseDurationCounter durationDays={course.durationDays} />
      </div>

      {/* Middle Section - Course Details */}
      <div className="p-6">


        {/* Course Title */}
        <h3 className="text-lg font-bold text-gray-800 mb-2 text-right">
          {course.name}
        </h3>
        <p className="text-gray-600 text-sm text-right mb-4">
          {course.description}
        </p>
      </div>

      {/* Bottom Section - Subject and Price */}
      <div className="px-6 pb-6">
        <div className="flex items-center justify-between">
          {/* Subject */}
          <div className="flex items-center">
            <span className="text-base font-bold text-lg">فيزياء 3ث</span>
            <span className="ml-2 text-xl">📚</span>
          </div>

          {/* Price */}
          <div className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-white px-4 py-2 rounded-lg font-bold">
            EGP {formatPrice(course.price, course.discount)}
          </div>
        </div>

        {/* Original Price (if discount exists) */}
        {course.discount > 0 && (
          <div className="text-right mt-2">
            <span className="text-gray-400 line-through text-lg">
              EGP {course.price.toFixed(2)}
            </span>
            <span className="text-green-600 text-lg mr-2">
              خصم {course.discount}%
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          "https://crsplatform.runasp.net/api/Course"
        );

        if (response.data.statusCode === 200) {
          setCourses(response.data.data.items);
        } else {
          setError("Failed to fetch courses");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">جاري تحميل الكورسات...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="text-center text-red-600">
          <p>خطأ في تحميل الكورسات: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="b py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4 font-marhey">
            الكورسات
            <span className="text-primary"> المتاحة</span>
          </h1>
          <p className="text-xl text-gray-600">
            اختر الكورس المناسب لك وابدأ رحلة التعلم
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        {/* No Courses Message */}
        {courses.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">لا توجد كورسات متاحة حالياً</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;
