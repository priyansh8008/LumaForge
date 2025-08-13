"use client";

import Link from "next/link";
import React from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";
import { useStoreUser } from "@/hooks/use-store-user";
import { BarLoader } from "react-spinners";
import { Unauthenticated,Authenticated } from "convex/react";
import { LayoutDashboard } from "lucide-react";
import { Button } from "./ui/button";

const Header = () => {
  const path = usePathname();
  const { isLoading } = useStoreUser();

  if (path.includes("/editor")) return null;

  return (
    <header className="fixed top-6 left-1/2 transform -translate-x-1/2 z-[200] w-full max-w-6xl px-4">
      <div className="relative w-full">
        {/* Navbar Container */}
        <div
          className="flex items-center justify-between w-full rounded-full 
          backdrop-blur-xl bg-white/10 border border-white/20 shadow-lg px-8 py-3"
        >
          {/* Logo (Left) */}
          <Link
            href="/"
            className="flex items-center gap-3 transition-transform duration-300 hover:scale-105"
          >
            <Image
              src="/logo-text04.png"
              alt="Pixxel Logo"
              className="w-auto object-contain"
              width={180}
              height={50}
            />
          </Link>

          {/* Navigation Links (Center) */}
          {path === "/" && (
            <nav className="hidden md:flex flex-1 justify-center space-x-10">
              {["features", "pricing", "contact"].map((link) => (
                <Link
                  key={link}
                  href={`#${link}`}
                  className="text-sm font-medium tracking-wide text-neutral-200 hover:text-pink-400 transition-colors"
                >
                  {link.charAt(0).toUpperCase() + link.slice(1)}
                </Link>
              ))}
            </nav>
          )}

          {/* Action Buttons (Right) */}
          <div className="hidden md:flex items-center gap-4">
            <Unauthenticated>
              <SignInButton>
                <button
                  className="rounded-full font-medium text-sm h-11 px-6
                  bg-white/5 text-white
                  border border-white/10
                  hover:bg-white/10 hover:border-white/20 
                  transition-all duration-300 shadow-sm"
                >
                  Sign In
                </button>
              </SignInButton>
              <SignUpButton>
                <button
                  className="rounded-full font-semibold text-sm h-11 px-6
                  bg-gradient-to-r from-pink-400 via-rose-400 to-purple-500 
                  text-white shadow-md 
                  hover:shadow-lg hover:from-pink-500 hover:to-purple-600 
                  transition-all duration-300"
                >
                  ✨ Sign Up
                </button>
              </SignUpButton>
            </Unauthenticated>

            <Authenticated>
              <Link href="/dashboard">
                <Button variant='glass'>
                  <LayoutDashboard className="h-4 w-4"/>
                  <span className="hidden md:flex">Dashboard</span>
                </Button>
              </Link>
              <UserButton
                appearance={{
                  elements: {
                    avatarBox:
                      "w-9 h-9 rounded-full border border-white/10 hover:border-pink-400 transition-all duration-300",
                  },
                }}
              />
            </Authenticated>
          </div>
        </div>

        {/* BarLoader Below Navbar */}
        {isLoading && (
          <div className="absolute left-0 w-full mt-2 flex justify-center">
            <BarLoader
              width={"95%"}
              height={4}
              color="#f472b6" // Soft pink/pookish color
              cssOverride={{
                borderRadius: "9999px",
                boxShadow: "0 0 10px rgba(244, 114, 182, 0.5)",
              }}
            />
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
