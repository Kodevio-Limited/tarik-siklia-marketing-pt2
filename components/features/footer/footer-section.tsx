import React from "react";
import Image from "next/image";
import logo from "@/public/images/logo.png";
import { AppStoreBadge, GooglePlayBadge } from "./store-badge";
import { FOOTER_CONTENT } from "@/config/footer-content";

// Import custom TSX social icons created by user
import SvgFbIcon from "@/components/ui/icons/fb";
import SvgTwitterIcon from "@/components/ui/icons/twitter";
import SvgInstagramIcon from "@/components/ui/icons/instagram";
import SvgWhatssapIcon from "@/components/ui/icons/whatsapp";

export const FooterSection: React.FC = () => {
  return (
    <footer className="w-full bg-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 pt-14 pb-10">
        {/* Top 4 Columns Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 lg:gap-12 items-start mb-12">
          {/* Column 1: Prominent Logo Image */}
          <div className="md:col-span-4 flex flex-col items-start">
            <Image
              src={logo}
              alt="Rince Logo"
              width={240}
              height={80}
              className="h-auto w-48 sm:w-56 md:w-64 object-contain"
            />
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3 flex flex-col items-start space-y-3">
            <h4 className="text-lg sm:text-xl font-bold text-neutral-950 tracking-tight mb-2">
              {FOOTER_CONTENT.quickLinks.title}
            </h4>
            {FOOTER_CONTENT.quickLinks.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-neutral-400 hover:text-neutral-900 text-sm sm:text-base font-normal transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Column 3: Resources */}
          <div className="md:col-span-2 flex flex-col items-start space-y-3">
            <h4 className="text-lg sm:text-xl font-bold text-neutral-950 tracking-tight mb-2">
              {FOOTER_CONTENT.resources.title}
            </h4>
            {FOOTER_CONTENT.resources.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-neutral-400 hover:text-neutral-900 text-sm sm:text-base font-normal transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Column 4: Download From (Side by Side Badges using SvgAppleIcon & SvgPlayStoreIcon) */}
          <div className="md:col-span-3 flex flex-col items-start space-y-4">
            <h4 className="text-lg sm:text-xl font-bold text-neutral-950 tracking-tight mb-1">
              {FOOTER_CONTENT.download.title}
            </h4>
            <div className="flex flex-row items-center mt-6 gap-3 flex-wrap sm:flex-nowrap">
              <AppStoreBadge href={FOOTER_CONTENT.download.appStoreUrl} />
              <GooglePlayBadge href={FOOTER_CONTENT.download.googlePlayUrl} />
            </div>
          </div>
        </div>

        {/* Bold & Spaced Orange Dashed Divider Line */}
        <div className="w-full my-8">
          <svg className="w-full h-1 rounded-lg" preserveAspectRatio="none">
            <line
              x1="0"
              y1="2"
              x2="100%"
              y2="2"
              stroke="#ff6702"
              strokeWidth="2"
              strokeDasharray="10 12"
            />
          </svg>
        </div>

        {/* Bottom Copyright & TSX Social Icons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          {/* Copyright Text */}
          <p className="text-neutral-400 text-xs sm:text-sm font-normal text-center sm:text-left">
            {FOOTER_CONTENT.copyright}
          </p>

          {/* Social TSX Icons */}
          <div className="flex items-center gap-3">
            {/* Facebook TSX */}
            <a
              href={FOOTER_CONTENT.socials[0].href}
              aria-label="Facebook"
              className="w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
            >
              <SvgFbIcon className="w-9 h-9" />
            </a>

            {/* Twitter TSX */}
            <a
              href={FOOTER_CONTENT.socials[1].href}
              aria-label="Twitter"
              className="w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
            >
              <SvgTwitterIcon className="w-9 h-9" />
            </a>

            {/* Instagram TSX */}
            <a
              href={FOOTER_CONTENT.socials[2].href}
              aria-label="Instagram"
              className="w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
            >
              <SvgInstagramIcon className="w-9 h-9" />
            </a>

            {/* WhatsApp TSX */}
            <a
              href={FOOTER_CONTENT.socials[3].href}
              aria-label="WhatsApp"
              className="w-10 h-10 rounded-full flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
            >
              <SvgWhatssapIcon className="w-9 h-9" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
