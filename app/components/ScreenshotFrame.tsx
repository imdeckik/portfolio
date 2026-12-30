import Image from "next/image";

type ScreenshotFrameProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  framed?: boolean; // true = rounded --color-bg box with padding around the image
};

export default function ScreenshotFrame({
  src,
  alt,
  width,
  height,
  framed = false,
}: ScreenshotFrameProps) {
  return (
    <div className={framed ? "rounded-2xl bg-surface" : ""}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={
          framed ? "w-full rounded-lg" : "w-full rounded-2xl border border-gray-100"
        }
      />
    </div>
  );
}
