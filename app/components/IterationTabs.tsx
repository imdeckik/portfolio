"use client";

import { useState } from "react";
import ComparePanel from "./ComparePanel";

type Shot = { src: string; width: number; height: number; alt: string };

type IterationItem = {
  tab: string; // short tab name, e.g. "AI toggle"
  feedback: string; // what reviewers said
  change: string; // what you changed in response
  before: Shot;
  after: Shot;
};

/* Feedback → change, one at a time: tabs on top, one big screenshot panel with a
   Before / After switch, and the explanation centred underneath. */

// One tab column per item from tablet up (2 columns on phones)
const tabColumns: Record<number, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
};

export default function IterationTabs({ items }: { items: IterationItem[] }) {
  const [active, setActive] = useState(0);
  const item = items[active];

  return (
    <div className="flex flex-col gap-8">
      {/* Tabs - a line on top marks the active one */}
      <div
        role="tablist"
        className={`grid grid-cols-2 ${tabColumns[items.length] ?? "md:grid-cols-4"} gap-x-4 gap-y-3`}
      >
        {items.map((it, i) => {
          const isActive = i === active;
          return (
            <button
              key={it.tab}
              role="tab"
              aria-selected={isActive}
              onClick={() => setActive(i)}
              className={`flex flex-col gap-3 text-left transition-colors ${
                isActive ? "text-gray-900" : "text-gray-400 hover:text-gray-700"
              }`}
            >
              <span
                className={`h-0.5 w-full rounded-full transition-colors ${
                  isActive ? "bg-accent" : "bg-gray-200"
                }`}
              />
              <span className="text-body font-medium tracking-tight">
                <span className="tabular-nums mr-2 text-gray-400">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {it.tab}
              </span>
            </button>
          );
        })}
      </div>

      {/* Screenshot panel - key={active} restarts it on "Before" for each new tab */}
      <ComparePanel
        key={active}
        views={[
          { label: "Before", shot: item.before },
          { label: "After", shot: item.after },
        ]}
      />

      {/* Explanation - every caption sits in the same grid cell, so the area is always
          as tall as the longest one and the content below doesn't jump between tabs */}
      <div className="grid max-w-2xl mx-auto text-center">
        {items.map((it, i) => (
          <div
            key={it.tab}
            aria-hidden={i !== active}
            className={`col-start-1 row-start-1 flex flex-col gap-3 ${
              i === active ? "" : "invisible"
            }`}
          >
            <p className="text-body font-medium text-gray-900">
              “{it.feedback}”
            </p>
            <p className="text-body text-text-body">
              <span className="font-medium text-gray-900">
                What we changed:{" "}
              </span>
              {it.change}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
