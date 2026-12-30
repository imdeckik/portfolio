type IconCardProps = {
  icon?: React.ReactNode;
  title?: string;
  description?: string;
};

export default function IconCard({ icon, title, description }: IconCardProps) {
  return (
    <div className="p-6 flex flex-col justify-between gap-6 md:gap-16 rounded-2xl bg-white border border-gray-100">
      {/* Icon - only when one is passed, otherwise the card hugs its text */}
      {icon && <div className="text-gray-900">{icon}</div>}

      {/* Text */}
      <div className="flex flex-col gap-2">
        <h4 className="text-body font-semibold text-gray-900 tracking-tight">
          {title}
        </h4>
        <p className="text-body text-text-body leading-normal">{description}</p>
      </div>
    </div>
  );
}
