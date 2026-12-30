"use client";

import { useState } from "react";
import Image from "next/image";
import SegmentedToggle from "./SegmentedToggle";

type Shot = { src: string; width: number; height: number; alt: string };

type View = {
  label: string; // toggle option, e.g. "Before" or "AI mode"
  shot: Shot;
  caption?: React.ReactNode; // optional text shown under the panel for this view
};

/* Fixed-height grey panel that switches between screenshots with a SegmentedToggle.
   Screenshots crossfade, and captions share one grid cell, so nothing on the page
   moves while switching. Starts on the first view (give it a new `key` to reset it). */

export default function ComparePanel({ views }: { views: View[] }) {
  const [active, setActive] = useState(views[0].label);
  const hasCaptions = views.some((v) => v.caption);

  return (
    <div className="flex flex-col gap-8">
      <div className="relative rounded-2xl bg-surface h-72 sm:h-96 md:h-120 lg:h-135 overflow-hidden">
        <div className="absolute top-8 left-1/2 -translate-x-1/2 z-10 w-max">
          <SegmentedToggle
            options={views.map((v) => v.label)}
            value={active}
            onChange={setActive}
          />
        </div>

        {views.map((v) => (
          <div
            key={v.label}
            aria-hidden={v.label !== active}
            className={`absolute inset-0 flex items-center justify-center px-4 pt-20 pb-6 md:px-12 md:pt-24 md:pb-12 transition-opacity duration-300 ${
              v.label === active ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            <Image
              src={v.shot.src}
              alt={v.shot.alt}
              width={v.shot.width}
              height={v.shot.height}
              sizes="(min-width: 1024px) 60vw, 90vw"
              className="max-h-full max-w-full w-auto h-auto rounded-lg border border-gray-200 shadow-xl"
            />
          </div>
        ))}
      </div>

      {hasCaptions && (
        <div className="grid max-w-2xl mx-auto text-center">
          {views.map((v) => (
            <div
              key={v.label}
              aria-hidden={v.label !== active}
              className={`col-start-1 row-start-1 text-body text-text-body ${
                v.label === active ? "" : "invisible"
              }`}
            >
              {v.caption}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
