import Features from "@/components/features";
import HeroSection from "@/components/hero";
import PricingSection from "@/components/pricing";
import Pricing from "@/components/pricing";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  const stats = [
    { label: "Image Processed", value: 10000, suffix: "+" },
    { label: "Active Users", value: 500, suffix: "+" },
    { label: "AI Transformations", value: 45000, suffix: "+" },
    { label: "User Satisfaction", value: 98, suffix: "%" },
  ];
  return (
    <div className="pt-36">
      <HeroSection/>
      {/* Stats Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="transition transform hover:scale-105 duration-300"
              >
                <div className="text-4xl md:text-5xl font-extrabold mb-2 bg-gradient-to-r from-rose-300 via-pink-400 to-lavender-300 bg-clip-text text-transparent">
                  {stat.value.toLocaleString()}
                  {stat.suffix}
                </div>
                <div className="uppercase text-xs tracking-widest text-lavender-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Features/>
            
      <PricingSection/>
      <section className="py-20 text-center relative">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Ready to{" "}
            <span className="bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 bg-clip-text text-transparent">
              Create Something Amazing?
            </span>
          </h2>

          <p className="text-lg md:text-xl text-neutral-400 mb-12">
            Join thousands of creators already using AI to turn their ideas into stunning visuals.
          </p>

          {/* Decorative Glow Element */}
          <div className="relative inline-block">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 rounded-full blur-lg opacity-70 group-hover:opacity-100 transition duration-300 animate-pulse"></div>

            <Link href="/dashboard" className="relative z-10">
              <Button
                variant="ghost"
                size="lg"
                className="relative z-10 bg-white/5 border border-white/10 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:bg-white/10 transition-all backdrop-blur-md"
              >
                🚀 Start Creating Now
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
