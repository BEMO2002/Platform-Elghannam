"use client";
import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // التحقق من وجود token عند تحميل التطبيق
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));

      // تعيين token في axios headers
      axios.defaults.headers.common["Authorization"] = `Bearer ${savedToken}`;
    }

    setLoading(false);
  }, []);

  // دالة تسجيل الدخول
  const login = async (email, password) => {
    try {
      const response = await axios.post(
        "https://crsplatform.runasp.net/api/Account/login",
        {
          email,
          password,
        }
      );

      const { token: newToken, user: userData } = response.data;

      // حفظ البيانات في localStorage
      localStorage.setItem("token", newToken);
      localStorage.setItem("user", JSON.stringify(userData));

      // تحديث state
      setToken(newToken);
      setUser(userData);

      // تعيين token في axios headers
      axios.defaults.headers.common["Authorization"] = `Bearer ${newToken}`;

      toast.success("تم تسجيل الدخول بنجاح!");
      return { success: true };
    } catch (error) {
      console.error("Login error:", error);

      if (error.response?.data?.message) {
        toast.error(`خطأ في تسجيل الدخول: ${error.response.data.message}`);
      } else {
        toast.error("حدث خطأ في الاتصال بالخادم");
      }

      return {
        success: false,
        error: error.response?.data?.message || "حدث خطأ في تسجيل الدخول",
      };
    }
  };

  // دالة تسجيل الخروج
  const logout = () => {
    // حذف البيانات من localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // إعادة تعيين state
    setToken(null);
    setUser(null);

    // إزالة token من axios headers
    delete axios.defaults.headers.common["Authorization"];

    toast.success("تم تسجيل الخروج بنجاح!");
  };

  // دالة للتحقق من وجود token
  const isAuthenticated = () => {
    return !!token;
  };

  // دالة لتحديث بيانات المستخدم
  const updateUser = (newUserData) => {
    setUser(newUserData);
    localStorage.setItem("user", JSON.stringify(newUserData));
  };

  const value = {
    user,
    token,
    loading,
    login,
    logout,
    isAuthenticated,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
