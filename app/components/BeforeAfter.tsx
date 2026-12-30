import Image from "next/image";

type Shot = { src: string; width: number; height: number; alt: string };

type BeforeAfterProps = {
  number: number; // 1, 2, 3... shown as 01, 02, 03
  feedback: string; // what reviewers said
  change: string; // what you changed in response
  before: Shot;
  after: Shot;
};

/* One piece of feedback → what changed, with a before / after screenshot pair.
   Side by side from tablet up, stacked on phones. */

export default function BeforeAfter({
  number,
  feedback,
  change,
  before,
  after,
}: BeforeAfterProps) {
  return (
    <div className="flex flex-col gap-5 border-t border-gray-200 pt-6">
      {/* Feedback */}
      <div className="flex gap-4">
        <span className="text-small font-medium text-accent tabular-nums">
          {String(number).padStart(2, "0")}
        </span>
        <div className="flex flex-col gap-1">
          <p className="text-label font-medium uppercase text-gray-400">
            Feedback
          </p>
          <p className="text-body font-medium text-gray-900">
            “{feedback}”
          </p>
        </div>
      </div>

      {/* Before / After */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { shot: before, label: "Before", labelClass: "text-text-body" },
          { shot: after, label: "After", labelClass: "text-accent" },
        ].map(({ shot, label, labelClass }) => (
          <figure key={label} className="flex flex-col gap-2">
            <figcaption
              className={`text-label font-medium uppercase ${labelClass}`}
            >
              {label}
            </figcaption>
            <Image
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              sizes="(min-width: 768px) 40vw, 100vw"
              className="w-full h-auto border border-gray-200"
            />
          </figure>
        ))}
      </div>

      {/* What changed */}
      <p className="text-body text-text-body">
        <span className="font-medium text-gray-900">What we changed: </span>
        {change}
      </p>
    </div>
  );
}
