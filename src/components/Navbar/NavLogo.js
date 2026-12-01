"use client";

import React from "react";
import Link from "next/link";

/**
 * NavLogo Component
 *
 * Displays the website's logo and name.
 */

const NavLogo = () => {
  return (
    <Link
      href="/"
      className="text-text-primary flex items-center gap-1 min-[291px]:gap-2"
    >
      <span className="relative w-[32px] h-[32px] border border-text-primary center flex-shrink-0 text-lg font-bold tracking-tight">
        A
        <span className="absolute right-[2px] top-[2px] w-[5px] h-[5px] rounded-full bg-[#3fb950]" />
      </span>
      <span className="max-sm:hidden hover-box text-sm font-semibold leading-5">
        Adhavan T S B
      </span>
    </Link>
  );
};

export default NavLogo;
