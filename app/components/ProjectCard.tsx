import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/app/data/projects";

/* Full-width cover card.
   Below laptop: text on top, then an art area of a set height (h-64 / sm:h-80 / md:h-96).
   Laptop and up: the art area stretches over the whole card (absolute inset-0),
   text pinned top-left and bottom-left, art bleeding off the edges (cropped by overflow-hidden). */

// Where each phone sits: [first phone, second phone]. Percentages are of the art area.
// Below laptop: side by side, rising from the bottom of the art area.
// Laptop and up (art area = whole card): the first phone rises from the bottom edge,
// the second hangs from the top edge.
const phonePositions = [
  "top-[22%] left-[12%] w-[34%] md:top-[20%] md:left-[20%] md:w-[26%] lg:top-[19%] lg:left-[51%] lg:w-[23%]",
  "top-[10%] left-[52%] w-[34%] md:top-[8%] md:left-[52%] md:w-[26%] lg:top-[-33%] lg:left-[70%] lg:w-[23%]",
];

export default function ProjectCard({
  title,
  category,
  year,
  headline,
  summary,
  href,
  cover,
  phones,
  theme,
}: Project) {
  // Text colours: greys on the default card. With a theme textColor, everything
  // uses that colour (set on the wrapper below) and smaller text is slightly faded
  const themed = Boolean(theme?.textColor);
  const text = {
    meta: themed ? "opacity-80" : "text-gray-400",
    divider: themed ? "opacity-60" : "text-gray-300",
    headline: themed ? "" : "text-gray-900",
    summary: themed ? "opacity-90" : "text-gray-500",
  };

  const content = (
    <>
      {/* Text - above the cover art (z-10) */}
      <div
        className="relative z-10 flex w-full flex-col justify-start gap-4 p-8 md:max-w-[75%] lg:max-w-[45%] lg:justify-between lg:p-8"
        style={{ color: theme?.textColor }}
      >
        <div className="flex flex-col gap-3">
          <div
            className={`flex flex-wrap gap-x-4 text-[13px] font-medium mb-1 tracking-tight ${text.meta}`}
          >
            <p>{title}</p>
            <span aria-hidden="true" className={text.divider}>
              /
            </span>
            <p>{category}</p>
            <span aria-hidden="true" className={text.divider}>
              /
            </span>
            <p>{year}</p>
            {/* No case study page yet */}
            {!href && (
              <>
                <span aria-hidden="true" className={text.divider}>
                  /
                </span>
                <p>Case study coming soon</p>
              </>
            )}
          </div>
          <h3
            className={`text-xl md:text-3xl font-semibold leading-tight tracking-tight ${text.headline}`}
          >
            {headline}
          </h3>
        </div>
        <p className={`text-sm md:text-[15px] leading-normal ${text.summary}`}>
          {summary}
        </p>
      </div>

      {/* Art area - see the comment at the top of the file */}
      <div className="relative h-64 sm:h-80 md:h-96 lg:absolute lg:inset-0 lg:h-auto">
        {/* Cover art - placeholder: a screenshot tilted with CSS.
          Swap for a Figma export later and remove the frame + rotate classes. */}
        {cover && (
          <div className="absolute top-[14%] left-[8%] w-[130%] md:w-[110%] lg:top-[26%] lg:left-auto lg:right-[-12%] lg:w-[68%] xl:top-[27%] xl:w-[62%] rotate-[-8deg] rounded-xl border border-gray-200 transition-transform duration-500 group-hover:-translate-y-3">
            <Image
              src={cover.src}
              alt=""
              width={cover.width}
              height={cover.height}
              sizes="(min-width: 768px) 60vw, 100vw"
              className="w-full h-auto rounded-md"
            />
          </div>
        )}

        {/* Cover art - two phone mockups (frame included, no shadow).
          Outer div: position + shadow. It is NOT rotated, so the shadow always falls straight down.
          Inner div: tilt + hover lift. */}
        {phones?.slice(0, 2).map((phone, i) => (
          <div
            key={phone.src}
            className={`absolute ${phonePositions[i]} [filter:drop-shadow(0_4px_6px_rgb(0_0_0/0.08))_drop-shadow(0_24px_32px_rgb(0_0_0/0.14))] group-hover:[filter:drop-shadow(0_6px_8px_rgb(0_0_0/0.08))_drop-shadow(0_36px_44px_rgb(0_0_0/0.18))] transition-[filter] duration-500`}
          >
            <div
              className={`-rotate-12 lg:-rotate-16 transition-transform duration-500 group-hover:-translate-y-3 ${i === 1 ? "delay-75" : ""}`}
            >
              <Image
                src={phone.src}
                alt=""
                width={phone.width}
                height={phone.height}
                sizes="(min-width: 1024px) 22vw, 40vw"
                className="w-full h-auto"
              />
            </div>
          </div>
        ))}
      </div>
    </>
  );

  const cardClasses = `relative flex flex-col overflow-hidden rounded-2xl lg:flex-row lg:min-h-112 xl:min-h-128 ${theme ? "" : "bg-bg border border-gray-100"}`;
  const cardStyle = theme ? { background: theme.background } : undefined;

  // No href -> a plain, non-clickable card
  if (!href) {
    return (
      <div className={cardClasses} style={cardStyle}>
        {content}
      </div>
    );
  }

  // Has an href -> a clickable card
  return (
    <Link href={href} className={`group ${cardClasses}`} style={cardStyle}>
      {content}
    </Link>
  );
}
