"use client";
import useIntersectionObserver from "@/hooks/use-intersection-observer";
import { useAuth, useClerk } from "@clerk/nextjs";
import { useState } from "react";
import { Button } from "./ui/button";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";




const PricingCard = ({
  id,
  plan,
  price,
  features,
  featured = false,
  planId,
  buttonText,
}) => {
  const [ref, isVisible] = useIntersectionObserver();
  const [isHovered, setIsHovered] = useState(false);
  const { has } = useAuth();
  const { openSignIn } = useClerk();
  const updateUserPlan = useMutation(api.users.updateUserPlan);


  const isCurrentPlan = id ? has?.({ plan: id }) : false;

  // Inject CSS to ensure Clerk modal stays on top
  const injectClerkZIndexFix = () => {
    let styleTag = document.getElementById("clerk-z-fix");
    if (!styleTag) {
      styleTag = document.createElement("style");
      styleTag.id = "clerk-z-fix";
      styleTag.innerHTML = `
        .clerk-root,
        .cl-rootBox,
        .cl-component,
        .cl-modal {
          z-index: 9999 !important;
          position: relative;
        }
      `;
      document.head.appendChild(styleTag);
    }
  };

  const handlePopup = async () => {
  if (isCurrentPlan) return;

  try {
    if (!window.Clerk?.user) {
      openSignIn();
      return;
    }

    injectClerkZIndexFix();

    if (window.Clerk.__internal_openCheckout) {
      await window.Clerk.__internal_openCheckout({
        planId: planId,
        planPeriod: "month",
        subscriberType: "user",
      });

      // ✅ Immediately update plan in Convex after successful checkout
      await updateUserPlan({ plan: "pro" });
    }
  } catch (error) {
    console.error("Checkout error:", error);
  }
};


  return (
    <div
      ref={ref}
      className={`relative rounded-3xl p-8 transition-all duration-500 cursor-pointer
        backdrop-blur-2xl border shadow-lg z-0
        ${
          featured
            ? "border-pink-500/40 bg-gradient-to-br from-pink-500/5 via-transparent to-purple-500/5 shadow-pink-500/20"
            : "border-white/10 bg-white/5"
        }
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
        ${isHovered ? "scale-[1.04] shadow-lg shadow-pink-500/10" : ""}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {featured && (
        <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 z-10">
          <div className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-md border border-white/20">
            Most Popular
          </div>
        </div>
      )}

      <div className="text-center">
        <h3 className="text-2xl font-bold text-white mb-2">{plan}</h3>
        <div className="text-4xl font-bold bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 bg-clip-text text-transparent mb-6">
          ${price}
          {price > 0 && <span className="text-lg text-gray-400">/month</span>}
        </div>

        <ul className="space-y-3 mb-8">
          {features.map((feature, index) => (
            <li
              key={index}
              className="flex items-center text-gray-300 text-base"
            >
              <span className="text-pink-500 mr-3">✓</span>
              {feature}
            </li>
          ))}
        </ul>

        <Button
          variant="ghost"
          size="lg"
          className={`w-full rounded-full font-semibold px-6 py-3 backdrop-blur-md border transition-all
            ${
              featured
                ? "bg-gradient-to-r from-pink-500/10 via-rose-500/10 to-purple-500/10 border-pink-500/40 text-white hover:from-pink-500/20 hover:via-rose-500/20 hover:to-purple-500/20 hover:border-pink-500/60"
                : "bg-white/5 border-white/10 text-white hover:bg-white/10 hover:border-white/20"
            }`}
          onClick={handlePopup}
          disabled={isCurrentPlan || !planId}
        >
          {isCurrentPlan ? "Current Plan" : buttonText}
        </Button>
      </div>
    </div>
  );
};

const PricingSection = () => {
  const plans = [
    {
      id: "free_user",
      plan: "Free",
      price: 0,
      features: [
        "3 projects maximum",
        "20 exports per month",
        "Basic crop & resize",
        "Color adjustments",
        "Text Tool",
      ],
      buttonText: "Get Started Free",
    },
    {
      id: "pro",
      plan: "Pro",
      price: 12,
      features: [
        "Unlimited projects",
        "Unlimited exports",
        "All Editing Tools",
        "AI Background Remover",
        "AI Image Extender",
        "AI Retouch, Upscaler and more",
      ],
      featured: true,
      planId: "cplan_310F82srpub1cxYa61cxleKtn4o",
      buttonText: "Upgrade to Pro",
    },
  ];

  return (
    <section className="py-20 relative z-0" id="pricing">
      <div className="max-w-4xl mx-auto px-6 relative z-0">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-white mb-6">
            Simple{" "}
            <span className="bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 bg-clip-text text-transparent">
              Pricing
            </span>
          </h2>
          <p className="text-xl text-gray-400">
            Start free and upgrade when you need more power. No hidden fees,
            cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto relative z-0">
          {plans.map((plan, index) => (
            <PricingCard key={index} {...plan} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
