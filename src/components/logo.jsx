// src/components/Logo.jsx
import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
const Logo = ({ size = 120 }) => {
  const primaryColor = "#4f46e5"; // purple

  return (
    
    <div
    
      className="relative inline-block"
      style={{ width: size * 3.3, height: size }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={size * 3.3}
        height={size}
        viewBox="0 0 400 120"
        className="transition-colors duration-300"
      >
        {/* Orbital Sphere Icon */}
        <circle cx="60" cy="60" r="30" fill={primaryColor} />
        <circle
          cx="60"
          cy="60"
          r="47"
          stroke={primaryColor}
          strokeWidth="2"
          fill="none"
          opacity="12"
        />
        <circle
          cx="60"
          cy="60"
          r="62"
          stroke={primaryColor}
          strokeWidth="1.8"
          fill="none"
          opacity="0.6"
        />

        {/* Removed old static circle */}
        {/* <circle cx="110" cy="60" r="6" fill={primaryColor} /> */}

        {/* Text */}
        <text
          x="140"
          y="70"
          fontFamily="Poppins, sans-serif"
          fontSize="48"
          fontWeight="normal"
          className="fill-gray-900 flex items-center dark:fill-white"
        >
          Skill
          <tspan fill={primaryColor}>Sphere</tspan>
        </text>
      </svg>

      {/* Animated Dot (absolute inside parent div) */}
      <motion.div
        className="absolute bg-gray-900 dark:bg-gray-500 rounded-full"
        style={{
          width: size * 0.15, // scales with logo size
          height: size * 0.15,
          top: size * 0.48, // adjust vertical alignment
          left: size * 0.8, // matches old circle position
        }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </div>
    
  );
};

export default Logo;
