"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useScrollNavbar } from "@/hooks/useScrollNavbar";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import Logo from "./Navbar/Logo";
import DesktopNav from "./Navbar/DesktopNav";
import MobileNav from "./Navbar/MobileNav";

export default function Navbar() {
  const isScrolled = useScrollNavbar(60);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const prefersReducedMotion = useReducedMotion();

  // Select responsive width for the floating state
  const widthVal = isDesktop ? "85%" : "92%";

  // Framer Motion variants interpolating visual properties smoothly during scroll
  const navVariants = {
    initial: {
      width: "100%",
      maxWidth: "100%",
      top: "0px",
      borderRadius: "0px",
      backgroundColor: "rgba(253, 251, 247, 0.96)",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "rgba(231, 224, 214, 0.6)",
      borderTopWidth: "0px",
      borderLeftWidth: "0px",
      borderRightWidth: "0px",
      boxShadow: "0px 0px 0px rgba(28, 25, 23, 0)",
      backdropFilter: "blur(8px)",
    },
    scrolled: {
      width: widthVal,
      maxWidth: "85vw",
      top: "16px",
      borderRadius: "20px",
      backgroundColor: "rgba(253, 251, 247, 0.92)",
      borderWidth: "1px",
      borderStyle: "solid",
      borderColor: "rgba(231, 224, 214, 0.9)",
      boxShadow: "0 12px 32px -8px rgba(28, 25, 23, 0.08), 0 4px 12px -4px rgba(28, 25, 23, 0.04)",
      backdropFilter: "blur(20px)",
    },
  };

  return (
    <motion.nav
      initial="initial"
      animate={isScrolled ? "scrolled" : "initial"}
      variants={navVariants}
      transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="fixed left-0 right-0 mx-auto z-50 h-[72px] flex items-center"
      role="navigation"
      aria-label="Main Navigation"
    >
      <div
        className={`w-full max-w-container-max mx-auto flex items-center justify-between ${
          isScrolled ? "px-6 md:px-8" : "px-margin-mobile md:px-margin-desktop"
        }`}
      >
        {/* Brand Logo */}
        <Logo />

        {/* Navigation Links and CTA Button for Desktop */}
        <DesktopNav />

        {/* Compact CTA + Hamburger Menu for Mobile */}
        <MobileNav />
      </div>
    </motion.nav>
  );
}
