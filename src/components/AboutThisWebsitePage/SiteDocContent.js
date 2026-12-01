"use client";

import React from "react";
import Link from "next/link";
import { IoCode } from "react-icons/io5";
import { TbBrandNextjs } from "react-icons/tb";
import { SiTailwindcss, SiPrisma, SiContentful } from "react-icons/si";
import { AiOutlineOpenAI } from "react-icons/ai";

const stack = [
  { label: "Next.js", icon: TbBrandNextjs, color: "#111111" },
  { label: "React", icon: TbBrandNextjs, color: "#087ea4" },
  { label: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
  { label: "Prisma", icon: SiPrisma, color: "#2D3748" },
  { label: "Contentful", icon: SiContentful, color: "#2478CC" },
  { label: "OpenAI API", icon: AiOutlineOpenAI, color: "#10A37F" },
];

const SiteDocContent = ({ t }) => (
  <div className="flex-1 flex flex-col items-start justify-start p-6 lg:p-8 min-w-0">
    <div
      id="top"
      className="w-full flex items-start md:items-center justify-between flex-wrap gap-4 border-b border-accent-border pb-4 mb-8"
    >
      <div className="center flex-wrap">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">{t.about}</h1>
      </div>
      <Link
        href="https://github.com/Emanuele-Sgroi/emanuelesgroi.com"
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary !bg-[#238636] max-sm:!text-sm center gap-2"
      >
        <IoCode size={18} />
        {t.code}
      </Link>
    </div>

    <div className="border-b border-accent-border pb-8">
      <p className="monospace-text font-normal text-sm text-text-secondary">Introduction</p>
      <h2 className="mt-2 text-3xl md:text-4xl font-bold">{t.intro.title}</h2>
      <p className="mt-4 text-text-secondary">{t.intro.lead}</p>
      <div className="flex flex-wrap gap-2 mt-6">
        {stack.map(({ label, icon: Icon, color }) => (
          <span
            key={label}
            className="center gap-2 rounded-md px-3 py-[6px] text-sm font-medium text-white"
            style={{ backgroundColor: color }}
          >
            <Icon size={18} /> {label}
          </span>
        ))}
      </div>
    </div>

    {t.sections.map((section, index) => (
      <section
        id={section.id}
        key={section.id}
        className={`w-full scroll-mt-24 py-8 ${
          index === t.sections.length - 1 ? "" : "border-b border-accent-border"
        }`}
      >
        <p className="monospace-text font-normal text-sm text-text-secondary">
          {section.group}
        </p>
        <h2 className="mt-2 text-2xl md:text-3xl font-bold">{section.title}</h2>
        {section.paragraphs.map((paragraph) => (
          <p key={paragraph} className="mt-3 text-text-primary">
            {paragraph}
          </p>
        ))}
      </section>
    ))}

    <div id="bottom" className="w-full border-t border-accent-border pt-8 mt-2">
      <p className="font-semibold">{t.docFooter.star}</p>
      <p className="mt-2 text-text-secondary">{t.docFooter.made}</p>
      <div className="mt-4 flex flex-wrap gap-4 text-sm">
        <Link href="/contact" className="text-text-link hover:underline">
          {t.docFooter.contact}
        </Link>
        <Link href="/portfolio" className="text-text-link hover:underline">
          Portfolio
        </Link>
        <Link href="/writings" className="text-text-link hover:underline">
          Writings
        </Link>
        <a
          href="https://github.com/ADHAVANTSB"
          target="_blank"
          rel="noopener noreferrer"
          className="text-text-link hover:underline"
        >
          GitHub
        </a>
      </div>
    </div>
  </div>
);

export default SiteDocContent;
