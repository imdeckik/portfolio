"use client";

/* Pill switch with a blue block that slides to the selected option.
   Works with any number of options; every option gets the same width.

   <SegmentedToggle
     options={["Before", "After"]}
     value={view}
     onChange={setView}
   /> */

type SegmentedToggleProps<T extends string> = {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  className?: string; // extra styling. To position it, wrap it in a div (it needs its own `relative`)
};

export default function SegmentedToggle<T extends string>({
  options,
  value,
  onChange,
  className = "",
}: SegmentedToggleProps<T>) {
  const index = Math.max(0, options.indexOf(value));

  return (
    <div
      className={`relative inline-grid rounded-lg ${className}`}
      style={{ gridTemplateColumns: `repeat(${options.length}, 1fr)` }}
    >
      {/* Sliding block - one option wide, moved along by whole widths */}
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 rounded-full bg-accent transition-transform duration-300 ease-out motion-reduce:transition-none"
        style={{
          width: `${100 / options.length}%`,
          transform: `translateX(${index * 100}%)`,
        }}
      />
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          aria-pressed={option === value}
          className={`relative px-3 py-1.5 rounded-md text-label font-medium tracking-tight whitespace-nowrap transition-[color,transform] duration-300 active:scale-95 ${
            option === value
              ? "text-white"
              : "text-gray-400 hover:text-gray-900"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
