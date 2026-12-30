"use client";

import { useEffect, useState } from "react";

type CaseStudyNavProps = {
  sections: { id: string; label: string }[];
};

/* Sidebar jump links that highlight the section currently on screen.
   A section counts as "current" once its top passes the upper third of the screen. */

export default function CaseStudyNav({ sections }: CaseStudyNavProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((el): el is HTMLElement => el !== null);

    const update = () => {
      // At the very bottom, the last section may be too short to reach the trigger line
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) {
        setActiveId(elements[elements.length - 1]?.id ?? null);
        return;
      }

      // The last section whose top is above the trigger line (a third down the screen)
      const trigger = window.innerHeight / 3;
      let current: string | null = null;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= trigger) current = el.id;
      }
      setActiveId(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);

  return (
    <nav className="flex flex-col gap-3">
      {sections.map((section) => {
        const isActive = section.id === activeId;
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-current={isActive ? "location" : undefined}
            className={`text-small transition-colors ${
              isActive ? "text-accent" : "text-gray-400 hover:text-gray-900"
            }`}
          >
            {section.label}
          </a>
        );
      })}
    </nav>
  );
}
