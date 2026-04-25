import { BRAND } from "@/lib/brand";

const trustItems = [
  { icon: "🛡", label: `License ${BRAND.license.number}` },
  { icon: "⏰", label: "24-hour emergency service" },
  { icon: "💰", label: "Corporation-approved rate" },
  { icon: "📄", label: "Licensed disposal + receipts" },
];

export default function TrustStrip() {
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-4 py-4 border-t border-gray-100/10 mt-8">
      {trustItems.map((item, i) => (
        <div key={i} className="flex items-center gap-2 text-sm font-medium text-white/90">
          <span className="text-xl leading-none">{item.icon}</span>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}
