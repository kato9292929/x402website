"use client";

import { ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { Navbar } from "./Navbar";

const BRANDS = [
  "Vortex",
  "Nimbus",
  "Prysma",
  "Cirrus",
  "Kynder",
  "Halcyn",
];

const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260309_042944_4a2205b7-b061-490a-852b-92d9e9955ce9.mp4";

export function HeroSection() {
  const duplicatedBrands = [...BRANDS, ...BRANDS];

  return (
    <section className="relative min-h-screen w-full flex flex-col overflow-hidden">
      {/* Background Video */}
      <video
        src={VIDEO_URL}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 0 }}
      />

      {/* Dark overlay for readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, hsl(260 87% 3% / 0.55) 0%, hsl(260 87% 3% / 0.4) 50%, hsl(260 87% 3% / 0.65) 100%)",
          zIndex: 1,
        }}
      />

      {/* Content layer */}
      <div className="relative flex flex-col flex-1" style={{ zIndex: 10 }}>
        {/* Navbar */}
        <Navbar />

        {/* Hero content */}
        <div className="flex flex-col flex-1 items-center justify-center px-4 text-center pt-16 pb-8">
          {/* Announcement Badge */}
          <div className="liquid-glass rounded-full px-1 py-1 flex items-center gap-2 mb-10">
            <span
              className="text-sm pl-3 pr-1"
              style={{ color: "hsl(var(--foreground))", opacity: 0.85 }}
            >
              Nova+ Launched!
            </span>
            <span
              className="flex items-center gap-1 rounded-full px-3 py-1 text-sm font-medium"
              style={{
                background: "rgba(255, 255, 255, 0.05)",
                color: "hsl(var(--foreground))",
              }}
            >
              Explore
              <ChevronRight size={14} className="opacity-70" />
            </span>
          </div>

          {/* Main Heading */}
          <h1
            className="font-semibold tracking-tight leading-[1.05] max-w-5xl"
            style={{
              fontSize: "clamp(2.5rem, 7vw, 4.5rem)",
              color: "hsl(var(--hero-heading))",
            }}
          >
            Accelerate Your Revenue Growth Now
          </h1>

          {/* Subheading */}
          <p
            className="text-lg max-w-md mt-6 leading-relaxed"
            style={{
              color: "hsl(var(--hero-sub))",
              opacity: 0.8,
            }}
          >
            Drive your funnel forward with clever workflows, analytics, and
            seamless lead management.
          </p>

          {/* CTA Buttons */}
          <div className="flex items-center gap-4 mt-10 flex-wrap justify-center">
            <Button variant="hero">Start Free Right Now</Button>
            <Button variant="heroSecondary">Schedule a Consult</Button>
          </div>
        </div>

        {/* Social Proof Marquee */}
        <div className="w-full pb-8 pt-4">
          <div className="flex items-center gap-6 px-6 max-w-7xl mx-auto">
            {/* Label */}
            <p
              className="text-sm whitespace-nowrap flex-shrink-0"
              style={{ color: "hsl(var(--foreground) / 0.5)" }}
            >
              Relied on by brands across the globe
            </p>

            {/* Marquee track */}
            <div className="overflow-hidden flex-1 relative">
              {/* Fade edges */}
              <div
                className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to right, hsl(260 87% 3% / 0.6), transparent)",
                }}
              />
              <div
                className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to left, hsl(260 87% 3% / 0.6), transparent)",
                }}
              />

              <div className="flex gap-4 animate-marquee" style={{ width: "max-content" }}>
                {duplicatedBrands.map((brand, i) => (
                  <div key={i} className="flex items-center gap-2 flex-shrink-0">
                    {/* Brand icon */}
                    <div
                      className="liquid-glass rounded-lg w-8 h-8 flex items-center justify-center flex-shrink-0 text-sm font-semibold"
                      style={{ color: "hsl(var(--foreground))" }}
                    >
                      {brand[0]}
                    </div>
                    {/* Brand name */}
                    <span
                      className="text-base font-semibold"
                      style={{ color: "hsl(var(--foreground))" }}
                    >
                      {brand}
                    </span>
                    {/* Separator dot */}
                    <span
                      className="ml-2 opacity-20"
                      style={{ color: "hsl(var(--foreground))" }}
                    >
                      •
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
