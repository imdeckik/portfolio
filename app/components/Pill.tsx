/* Rounded label, e.g. deliverables or takeaways. Wrap several in <div className="flex flex-wrap gap-2"> */

export default function Pill({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-5 py-2 text-small font-medium tracking-tight rounded-xl border border-gray-300 bg-white text-gray-600">
      {children}
    </div>
  );
}
