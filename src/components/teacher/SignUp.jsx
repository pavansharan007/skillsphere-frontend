import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Form, Link, useNavigate } from "react-router-dom";
import Input from "../input";
import axios from "axios";

function TeacherSignup() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [succes, setSucces] = useState("");
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const userSignup = async (data) => {
    try {
      const response = await axios.post(
        "https://skillsphere-backend-9v1t.onrender.com/teacher/tecahersignup",
        data
      );

      console.log(response.data);
      setSucces(response.data);
      // Optional: Add a small delay before navigating so user can see success message
      setTimeout(() => navigate("/"), 1500);
    } catch (error) {
      setError(error.response?.data || "Signup failed");
    } finally {
      console.log("icepoot chey");
    }
  };

  return (
    <div className=" flex mt-8 items-center justify-center  dark:bg-gray-950 px-4 transition-colors duration-500">
      <div className="w-full max-w-md">
        {/* Main Glassmorphic Card */}
        <div className=" relative group">
          {/* Subtle Glow Effect */}
          <div className="absolute -inset-1  rounded-2xl blur opacity-20 group-hover:opacity-30 transition duration-1000"></div>

          <div className="relative bg-white/90 dark:bg-gray-900 backdrop-blur-xl border border-gray-200 dark:border-white/10 rounded-2xl shadow-2xl p-8 sm:p-10 transition-all duration-300">
            
            {/* Header */}
            <div className="text-center mb-8">
              
              <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
                Teacher Signup
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
                Create your educator account to get started
              </p>
            </div>

            <form onSubmit={handleSubmit(userSignup)} className="space-y-5">
              {/* Feedback Messages */}
              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl">
                  <p className="text-xs text-red-600 dark:text-red-400 text-center font-bold">{error}</p>
                </div>
              )}
              
              {succes && (
                <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-xl">
                  <p className="text-xs text-green-600 dark:text-green-400 text-center font-bold">{succes}</p>
                </div>
              )}

              <div className="space-y-4">
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="Enter your institutional email"
                  className="w-full bg-gray-50/50 dark:bg-gray-800/50"
                  {...register("email", {
                    required: true,
                    validate: (value) =>
                      /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(value) ||
                      "Invalid email format",
                  })}
                />

                <div className="relative">
                  <Input
                    label="Password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Create a strong password"
                    className="w-full bg-gray-50/50 dark:bg-gray-800/50 pr-12"
                    {...register("password", {
                      required: true,
                      validate: (value) =>
                        value.length >= 6 ||
                        "Password must be at least 6 characters long",
                    })}
                  />
                  {/* FaEye Toggle Button */}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 bottom-3 text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors p-1"
                  >
                    {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                  </button>
                </div>
              </div>

              {/* Navigation Link */}
              <div className="text-center pt-2">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Already Have An account?{" "}
                  <Link
                    to="/teacherlogin"
                    className="font-bold text-blue-600 dark:text-blue-400 hover:text-blue-500 underline decoration-2 underline-offset-4 transition-all"
                  >
                    Login
                  </Link>
                </p>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full h-12 flex items-center justify-center rounded-xl font-bold transition-all duration-300 transform active:scale-[0.97]
                           bg-gray-900 text-white hover:bg-black 
                           dark:bg-white dark:text-black dark:hover:bg-gray-100
                           shadow-lg hover:shadow-blue-500/20 dark:hover:shadow-white/10"
                >
                  Create Account
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-8 text-center text-[10px] text-gray-400 dark:text-gray-600 uppercase tracking-[0.3em] font-bold">
          Teacher portal
        </p>
      </div>
    </div>
  );
}

export default TeacherSignup;