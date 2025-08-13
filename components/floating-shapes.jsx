"use client";

import { useParallax } from "@/hooks/use-parallax";
import React from "react";

const FloatingShapes = () => {
  const scrollY = useParallax();

  const shapes = [
    {
      id: 1,
      size: "w-72 h-72",
      position: "top-20 left-16",
      gradient: "from-rose-400 to-pink-500",
      glow: "rgba(244, 114, 182, 0.45)",
    },
    {
      id: 2,
      size: "w-96 h-96",
      position: "top-1/4 right-20",
      gradient: "from-lavender-400 to-violet-500",
      glow: "rgba(196, 181, 253, 0.45)",
    },
    {
      id: 3,
      size: "w-64 h-64",
      position: "bottom-28 left-1/4",
      gradient: "from-pink-400 to-rose-500",
      glow: "rgba(244, 114, 182, 0.4)",
    },
    {
      id: 4,
      size: "w-80 h-80",
      position: "bottom-1/4 right-1/5",
      gradient: "from-lavender-300 to-pink-400",
      glow: "rgba(196, 181, 253, 0.4)",
    },
  ];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {shapes.map((shape) => (
        <div
          key={shape.id}
          className={`absolute ${shape.size} ${shape.position} rounded-full bg-gradient-to-br ${shape.gradient} blur-3xl opacity-40`}
          style={{
            transform: `translateY(${scrollY * 0.3}px) rotate(${scrollY * 0.05}deg)`,
            animation: "float 14s ease-in-out infinite",
            boxShadow: `0 0 80px ${shape.glow}, 0 0 150px ${shape.glow}`,
          }}
        />
      ))}

      <style jsx>{`
        @keyframes float {
          0% {
            transform: translateY(0) scale(1);
          }
          50% {
            transform: translateY(-15px) scale(1.05);
          }
          100% {
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default FloatingShapes;
