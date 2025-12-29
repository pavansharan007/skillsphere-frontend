import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Form, Link, useNavigate } from "react-router-dom";
import Input from "./input";
import axios from "axios";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [succes, setSucces] = useState("");
  const { register, handleSubmit } = useForm();

  const userSignup = async (data) => {
    try {
      const response = await axios.post(
        "https://skillsphere-backend-9v1t.onrender.com/user/signup",
        data
      );
      console.log(response.data);
      setSucces(response.data);
      setError(""); // Clear error on success
    } catch (error) {
      setError(error.response?.data || "Signup failed");
      setSucces(""); // Clear success on error
    } finally {
      console.log("icepoot chey");
    }
  };

  return (
    <div className="mt-8 flex items-center justify-center  px-4 transition-colors duration-300">
      <div className="w-full max-w-md">
        {/* Modern Card Container */}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-white/10 rounded-2xl shadow-2xl p-8 transition-all duration-300">
          
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              Create Student Account
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
              Join our community and start learning today.
            </p>
          </div>

          <form onSubmit={handleSubmit(userSignup)} className="space-y-5">
            {/* Error Message */}
            {error && (
              <div className="p-3 bg-red-500/10 border border-red-500/50 rounded-lg">
                <p className="text-red-500 text-center text-sm font-medium">{error}</p>
              </div>
            )}

            {/* Success Message */}
            {succes && (
              <div className="p-3 bg-green-500/10 border border-green-500/50 rounded-lg">
                <p className="text-green-600 dark:text-green-400 text-center text-sm font-medium">
                  {succes}
                </p>
              </div>
            )}

            <div className="space-y-4">
              <Input
                label="Full Name"
                type="text"
                placeholder="John Doe"
                className="w-full dark:bg-gray-800"
                {...register("fullname", { required: true })}
              />

              <Input
                label="Email Address"
                type="email"
                placeholder="john@example.com"
                className="w-full dark:bg-gray-800"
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
                  placeholder="••••••••"
                  className="w-full dark:bg-gray-800 pr-12"
                  {...register("password", {
                    required: true,
                    validate: (value) =>
                      value.length >= 6 ||
                      "Password must be at least 6 characters long",
                  })}
                />
                {/* Password Toggle Icon */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 bottom-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                >
                  {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
                </button>
              </div>
            </div>

            {/* Link to Login */}
            <div className="text-center text-sm">
              <span className="text-gray-600 dark:text-gray-400">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-semibold text-teal-600 dark:text-teal-400 hover:text-teal-500 underline decoration-2 underline-offset-4 transition-all"
                >
                  Login
                </Link>
              </span>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full h-12 flex items-center justify-center rounded-xl font-bold transition-all duration-200 
                         bg-gray-900 text-white hover:bg-black 
                         dark:bg-gray-100 dark:text-black dark:hover:bg-white
                         shadow-lg active:scale-[0.98]"
              >
                Create Account
              </button>
            </div>
          </form>
        </div>

        <p className="mt-8 text-center text-xs text-gray-400 dark:text-gray-600 uppercase tracking-widest">
          Secure Registration &bull; Student Portal
        </p>
      </div>
    </div>
  );
}

export default Signup;