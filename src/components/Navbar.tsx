"use client";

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
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full pt-8 pb-4 flex justify-center">
      <div
          className="flex items-center justify-between w-full max-w-[998.52px] mx-4"
          style={{
            height: "54px",
            padding: "17px 20px 18px 20px",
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
            className="h-8 w-auto object-contain"
          />
        </div>

        <div className="hidden md:flex gap-8 items-center">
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
            className="hidden md:flex items-center justify-center px-5 py-2.5 rounded-[25px] bg-black/80 border border-[rgba(102,102,102,0.35)] text-white text-sm whitespace-nowrap transition-colors duration-300 hover:bg-black/90 flex-shrink-0"
          >
          Contact us
        </a>
      </div>
    </nav>
  );
}
