/* Rounded label, e.g. deliverables or takeaways. Wrap several in <div className="flex flex-wrap gap-2"> */

export default function Pill({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-5 py-2 text-sm font-medium tracking-tight rounded-xl border border-gray-300 text-gray-600">
      {children}
    </div>
  );
}
