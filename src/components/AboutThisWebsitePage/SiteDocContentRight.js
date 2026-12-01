"use client";

import React from "react";
import { Link as ScrollLink } from "react-scroll";
import { Button } from "@/components/ui/button";
import { FiGithub } from "react-icons/fi";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";

const SiteDocContentRight = ({ t }) => {
  const right = t.rightBar;
  return (
    <>
      <aside className="max-md:hidden w-[230px] lg:w-[250px] 2xl:w-[400px] min-h-[calc(100vh-76px)] max-h-[calc(100vh-76px)] sticky top-[76px] !bg-transparent border-r border-l border-accent-border p-4 lg:p-6">
        <h2 className="text-xl font-bold mb-2">{right.title}</h2>
        <p className="text-text-secondary text-sm mb-6">{right.paragraph}</p>
        <div className="flex flex-col gap-3">
          <Button className="w-full" asChild>
            <a
              href="https://github.com/ADHAVANTSB"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="flex items-center">
                <FiGithub size={20} className="w-4 h-4 mr-2" />
                {right.viewGitHub}
              </span>
            </a>
          </Button>
          <ScrollLink
            to="top"
            href="#top"
            smooth={false}
            duration={500}
            className="flex items-center gap-2 text-base text-text-link mt-12 mb-6"
          >
            <FaArrowUp size={18} />
            {right.top}
          </ScrollLink>
          <ScrollLink
            to="bottom"
            href="#bottom"
            smooth={false}
            duration={500}
            className="flex items-center gap-2 text-base text-text-link"
          >
            <FaArrowDown size={18} />
            {right.bottom}
          </ScrollLink>
        </div>
      </aside>
      <div className="md:hidden fixed right-6 bottom-24 center flex-col gap-2 z-40">
        <Button
          asChild
          className="w-[40px] h-[40px] p-0 rounded-full center"
          aria-label={right.viewGitHub}
        >
          <a
            href="https://github.com/ADHAVANTSB"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiGithub size={20} />
          </a>
        </Button>
        <Button
          asChild
          className="w-[40px] h-[40px] p-0 rounded-full center"
          aria-label={right.top}
        >
          <ScrollLink to="top" href="#top" smooth={false} duration={1000} offset={-76}>
            <FaArrowUp size={20} />
          </ScrollLink>
        </Button>
        <Button
          asChild
          className="w-[40px] h-[40px] p-0 rounded-full center"
          aria-label={right.bottom}
        >
          <ScrollLink to="bottom" href="#bottom" smooth={false} duration={1000} offset={-76}>
            <FaArrowDown size={20} />
          </ScrollLink>
        </Button>
      </div>
    </>
  );
};

export default SiteDocContentRight;
