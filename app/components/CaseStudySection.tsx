type CaseStudySectionProps = {
  label?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
  id?: string;
};

export default function CaseStudySection({
  label,
  title,
  description,
  children,
  id,
}: CaseStudySectionProps) {
  return (
    <section id={id} className="mb-40 md:mb-64 w-full lg:w-8/10 scroll-mt-8">
      {/* Label - small green dot + uppercase text */}
      {label && (
        <div className="flex items-center gap-2 mb-4">
          <span
            aria-hidden="true"
            className="size-2 shrink-0 rounded-xs bg-gray-300"
          />
          <p className="text-label font-medium text-gray-400 uppercase leading-none">
            {label}
          </p>
        </div>
      )}

      {/* Title */}
      <h2 className="text-heading font-medium text-gray-900 leading-none mb-4">
        {title}
      </h2>

      <div className="flex flex-col gap-4">
        {/* Optional description */}
        {description && (
          <p className="text-base text-text-body leading-normal">
            {description}
          </p>
        )}

        {/* Flexible content */}
        {children}
      </div>
    </section>
  );
}
