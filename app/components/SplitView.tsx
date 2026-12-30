import Image from "next/image";

type SplitViewProps = {
  title: string;
  description: string;
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
  sizes?: string;
};

export default function SplitView({
  title,
  description,
  src,
  alt = "",
  width,
  height,
  sizes = "",
}: SplitViewProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-8 gap-4 items-end mb-8 md:mb-4">
      {/* Left part (image) - 5 column or 50%. Grey panel + rounded, bordered
          screenshot, same look as the Iteration / ComparePanel screenshots */}
      <div className="relative md:col-span-5 rounded-2xl bg-surface p-4 md:p-8">
        {src && (
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            sizes={sizes}
            className="w-full h-auto rounded-lg border border-gray-200 shadow-xl"
          />
        )}
      </div>
      {/* Right part (content) - 3 column or 30% */}
      <div className="md:col-span-3 flex flex-col gap-2 mb-4">
        <h3 className="text-body font-medium text-gray-900 leading-none">
          {title}
        </h3>
        <p className="text-small text-text-body leading-normal">
          {description}
        </p>
      </div>
    </div>
  );
}
