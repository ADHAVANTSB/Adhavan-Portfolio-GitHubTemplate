"use client";

import React, { useState } from "react";
import { Link as ScrollLink } from "react-scroll";
import SiteDocTopSection from "./SiteDocTopSection";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTrigger,
} from "@/components/ui/sheet";
import { RiMenuLine } from "react-icons/ri";

const SiteDocNavigationMenu = ({ t }) => {
  const [open, setOpen] = useState(false);
  const sections = t.sections || [];
  const groups = sections.reduce((list, section) => {
    const group = list.find((item) => item.name === section.group);
    if (group) group.sections.push(section);
    else list.push({ name: section.group, sections: [section] });
    return list;
  }, []);

  const links = (mobile = false) =>
    groups.map((group, groupIndex) => (
      <div key={group.name} className="mb-4">
        <p className="text-text-secondary !text-sm font-semibold mb-2">
          {groupIndex + 1}. {group.name}
        </p>
        <ul>
          {group.sections.map((section) => (
            <li key={section.id} className="px-2 flex items-center">
              <ScrollLink
                to={section.id}
                href={`#${section.id}`}
                smooth={false}
                onClick={mobile ? () => setOpen(false) : undefined}
                duration={900}
                spy
                offset={mobile ? -116 : -80}
                activeClass="!bg-bg-button"
                className="flex-1 cursor-pointer text-text-primary px-2 py-2 hover:bg-bg-hover2 rounded-lg"
              >
                {section.title}
              </ScrollLink>
            </li>
          ))}
        </ul>
      </div>
    ));

  return (
    <>
      <aside className="max-sm:hidden w-[230px] lg:w-[300px] 2xl:w-[400px] min-h-[calc(100vh-76px)] max-h-[calc(100vh-76px)] sticky top-[76px] !bg-transparent border-r border-l border-accent-border">
        <SiteDocTopSection t={t} />
        <nav
          aria-label={t.navLabel}
          className="relative w-full h-[calc(100vh-192px)] !bg-transparent !border-none p-4 lg:!p-6 !overflow-y-auto thin-scrollbar"
        >
          {links()}
        </nav>
      </aside>

      <div className="sm:hidden w-full bg-bg-mobile-primary border-b border-accent-border px-4 py-2 sticky top-[76px] z-40">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button className="sm:hidden flex items-center gap-2">
              <RiMenuLine size={20} className="text-accent-icon" />
              <span className="text-sm text-accent-icon">{t.mobileButton}</span>
            </button>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="sm:hidden !border-r !border-accent-border !bg-bg-primary !overflow-y-auto thin-scrollbar z-[9999]"
          >
            <SheetHeader>
              <SheetDescription asChild>
                <nav aria-label={t.navLabel}>{links(true)}</nav>
              </SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
};

export default SiteDocNavigationMenu;
