"use client";

import React, { useEffect, useState } from "react";
import { Button } from "./ui/button";
import Link from "next/link";

// Simple modal component
const Modal = ({ show, onClose, children }) => {
  if (!show) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="bg-[#1a1a1a] text-white rounded-2xl shadow-xl max-w-sm w-full p-6 border border-white/10 text-center">
        {children}
        <Button
          onClick={onClose}
          className="mt-4 bg-lavender-500 hover:bg-lavender-600 text-white rounded-full"
        >
          Close
        </Button>
      </div>
    </div>
  );
};

const HeroSection = () => {
  const [textVisible, setTextVisible] = useState(false);
  const [demoHovered, setDemoHovered] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setTextVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden text-white px-6">
      {/* Under Construction Modal */}
      <Modal show={showModal} onClose={() => setShowModal(false)}>
        <div className="text-2xl font-bold mb-2">🚧 Under Construction</div>
        <p className="text-lavender-300">
          Our magical demo is still brewing…
          Check back soon!
        </p>
      </Modal>

      <div className="text-center z-10 w-full">
        {/* Text Section */}
        <div
          className={`transition-all duration-1000 ${
            textVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <h1 className="text-5xl md:text-8xl font-black mb-6 tracking-tight leading-tight font-pookie">
            <span className="bg-gradient-to-r from-rose-300 via-pink-400 to-lavender-300 bg-clip-text text-transparent animate-pulse">
              Design
            </span>
            <br />
            <span className="text-lavender-200">Without Limits</span>
          </h1>

          <p className="text-lg text-lavender-300 mb-10 max-w-3xl mx-auto leading-relaxed">
            Professional image editing powered by AI. Crop, resize, enhance,
            remove backgrounds — all in a magical, cozy workspace
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-14">
            <Link href="/dashboard">
              <Button
                size="xl"
                className="relative overflow-hidden bg-lavender-500 hover:bg-lavender-600 text-white border border-white px-6 py-3 rounded-full text-lg shadow hover:shadow-xl transition-all group"
              >
                Start Creating
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out" />
              </Button>
            </Link>
            <Button
              size="xl"
              onClick={() => setShowModal(true)}
              className="bg-white/10 border border-pink-300 text-pink-200 hover:bg-white/20 backdrop-blur px-6 py-3 rounded-full text-lg transition-all"
            >
              🎥 Watch Demo
            </Button>
          </div>
        </div>

        {/* Demo UI Box */}
        <div
          className={`relative max-w-4xl mx-auto transition-all duration-1000 ${
            textVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
          } ${demoHovered ? "scale-105" : "scale-100"}`}
          onMouseEnter={() => setDemoHovered(true)}
          onMouseLeave={() => setDemoHovered(false)}
        >
          <div className="rounded-3xl border border-white/10 p-6 transition-all">
            <div className="rounded-2xl px-6 py-8 min-h-96 shadow-inner border border-white/10">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-rose-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-300 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-300 rounded-full"></div>
                </div>
                <div className="text-lavender-200 text-sm font-semibold">
                  LumaForge Studio
                </div>
              </div>

              {/* Tools Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                {[
                  { icon: "✂️", label: "Crop" },
                  { icon: "📐", label: "Resize" },
                  { icon: "🎨", label: "Adjust" },
                  { icon: "🤖", label: "AI Tools" },
                ].map((tool, index) => (
                  <div
                    key={index}
                    className="border border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur rounded-xl p-4 text-center transition-all shadow-sm hover:shadow-md cursor-pointer"
                    title={tool.label}
                  >
                    <div className="text-2xl mb-1">{tool.icon}</div>
                    <div className="text-xs text-lavender-300 font-medium">
                      {tool.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Canvas Preview Box */}
              <div className="flex items-center justify-center">
                <div className="w-full h-48 bg-gradient-to-r from-rose-400 via-pink-500 to-lavender-400 rounded-2xl shadow-xl flex items-center justify-center text-white font-bold text-lg animate-pulse backdrop-blur-sm">
                  Your Canvas
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
