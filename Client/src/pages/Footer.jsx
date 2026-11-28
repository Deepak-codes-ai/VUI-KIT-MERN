import React from "react";
import { FaServicestack } from "react-icons/fa";

const Footer = () => {
  return (
    <div>
      <footer className="border-t border-white/50 py-8 sm:py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-0">
          <div className="flex items-center gap-2.5">
            <div className="size-10 rounded-xl bg-gradient-to-br from-[#ff7a18] to-[#ffb347] flex items-center justify-center shadow-[0_0_18px_rgba(255,140,0,0.5)]">
              <FaServicestack size={22} color="#1a120b" />
            </div>
            <span
              className="text-lg font-bold tracking-wider"
              style={{ fontFamily: "'Syne',sans-serif" }}
            >
              Vui-Kit
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-4 sm:gap-5 text-sm text-white/30">
            <span className="hover:text-white/60 transition-colors">
              Compnents
            </span>
            <span className="hover:text-white/60 transition-colors">
              admin@virtualui.com
            </span>
          </div>

          <p className="text-xs text-white/60 order-last sm:order-none">
            &copy; {new Date().getFullYear()} Vui-Kit. All rights reserved
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
