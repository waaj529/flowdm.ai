"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#work", label: "Work" },
  { href: "#pricing", label: "Pricing" },
  { href: "#about", label: "About" },
  { href: "#faqs", label: "FAQs" },
  { href: "#blog", label: "Blog" },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full pt-4 md:pt-8 pb-4 flex justify-center px-4">
        <div
          className="flex items-center justify-between w-full max-w-[998.52px]"
          style={{
            height: "54px",
            padding: "0 20px",
            borderRadius: "40px",
            background: "rgba(0, 0, 0, 0.60)",
            backdropFilter: "blur(5px)",
            border: "1px solid rgba(102, 102, 102, 0.35)",
            gap: "20px",
          }}
        >
          <div className="flex items-center flex-shrink-0">
            <img 
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/2bc0ceae-89d7-4900-90a7-1754c006e5f8/flowdm.ai-3-1768598496201.png?width=8000&height=8000&resize=contain" 
              alt="Flowdm.ai" 
              className="h-8 sm:h-10 w-auto object-contain"
            />
          </div>

        <div className="hidden lg:flex gap-6 xl:gap-8 items-center">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-white text-sm no-underline whitespace-nowrap transition-colors duration-300 hover:text-[#00d9ff]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden lg:flex items-center justify-center px-5 py-2.5 rounded-[25px] bg-black/80 border border-[rgba(102,102,102,0.35)] text-white text-sm whitespace-nowrap transition-colors duration-300 hover:bg-black/90 flex-shrink-0"
        >
          Contact us
        </a>

        <button
          className="lg:hidden flex items-center justify-center p-2 text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed top-[80px] left-4 right-4 z-50 rounded-2xl p-6"
          style={{
            background: "rgba(0, 0, 0, 0.90)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(102, 102, 102, 0.35)",
          }}
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-white text-base no-underline transition-colors duration-300 hover:text-[#00d9ff] py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="mt-4 flex items-center justify-center px-5 py-3 rounded-full bg-teal-400 text-slate-950 font-semibold text-base transition-colors duration-300 hover:bg-teal-300"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact us
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
