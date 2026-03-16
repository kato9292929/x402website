"use client";

import { ChevronDown } from "lucide-react";
import { Button } from "./ui/button";

export function Navbar() {
  return (
    <div className="relative z-20 flex justify-center pt-6 px-4">
      <nav
        className="liquid-glass rounded-3xl flex items-center gap-2 px-4 py-2.5"
        style={{ maxWidth: "850px", width: "100%" }}
      >
        {/* Logo */}
        <div className="flex items-center gap-2 mr-2">
          <div
            className="flex items-center justify-center rounded-lg w-8 h-8 flex-shrink-0"
            style={{
              background: "linear-gradient(135deg, hsl(121 95% 76% / 0.8) 0%, hsl(160 80% 60% / 0.6) 100%)",
            }}
          >
            {/* Crosshair SVG */}
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="8" cy="8" r="5.5" stroke="rgba(0,0,0,0.7)" strokeWidth="1.2" />
              <circle cx="8" cy="8" r="2" fill="rgba(0,0,0,0.7)" />
              <line x1="8" y1="1" x2="8" y2="4" stroke="rgba(0,0,0,0.7)" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="8" y1="12" x2="8" y2="15" stroke="rgba(0,0,0,0.7)" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="1" y1="8" x2="4" y2="8" stroke="rgba(0,0,0,0.7)" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="12" y1="8" x2="15" y2="8" stroke="rgba(0,0,0,0.7)" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>
          <span className="text-xl font-semibold text-foreground tracking-wide">
            APEX
          </span>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Nav items */}
        <div className="hidden md:flex items-center gap-1">
          <button className="flex items-center gap-1 px-3 py-1.5 text-base rounded-lg text-foreground/90 hover:text-foreground hover:bg-white/5 transition-colors">
            Features
            <ChevronDown size={15} className="opacity-60" />
          </button>
          <button className="flex items-center gap-1 px-3 py-1.5 text-base rounded-lg text-foreground/90 hover:text-foreground hover:bg-white/5 transition-colors">
            Solutions
          </button>
          <button className="flex items-center gap-1 px-3 py-1.5 text-base rounded-lg text-foreground/90 hover:text-foreground hover:bg-white/5 transition-colors">
            Plans
          </button>
          <button className="flex items-center gap-1 px-3 py-1.5 text-base rounded-lg text-foreground/90 hover:text-foreground hover:bg-white/5 transition-colors">
            Learning
            <ChevronDown size={15} className="opacity-60" />
          </button>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* CTA */}
        <Button
          variant="hero"
          size="sm"
          className="rounded-xl text-sm font-medium px-4 py-1.5"
        >
          Sign Up
        </Button>
      </nav>
    </div>
  );
}
