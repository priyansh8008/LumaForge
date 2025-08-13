"use client";

import { usePathname } from "next/navigation";
import FloatingShapes from "@/components/floating-shapes";
import Header from "@/components/header";
import { Toaster } from "@/components/ui/sonner";

export default function ClientLayoutWrapper({ children }) {
  const pathname = usePathname();
  const isEditorPage = pathname?.startsWith("/editor/");

  return (
    <main className="relative min-h-screen bg-[#141417] text-white">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#141417] via-[#1A1A1E] to-[#141417] z-0" />

      {/* Floating Shapes */}
      {!isEditorPage && (<FloatingShapes />)}

      {/* Glass Overlay */}
      <div className="absolute inset-0 bg-white/5 backdrop-blur-[2px] z-10 pointer-events-none" />

      {/* Header */}
      {!isEditorPage && <Header />}

      {/* Page Content */}
      <div className={`relative z-20 ${!isEditorPage ? "pt-28 px-6" : ""}`}>
        {children}
      </div>

      {/* Toast Notifications */}
      <Toaster richColors />
    </main>
  );
}
