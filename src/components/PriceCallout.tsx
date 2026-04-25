import { BRAND } from "@/lib/brand";

export default function PriceCallout({ className = "" }: { className?: string }) {
  return (
    <div className={`bg-brand-gray-light p-6 rounded-2xl border-l-4 border-brand-amber shadow-sm ${className}`}>
      <div className="flex flex-col">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-secondary mb-1">
          Corporation Approved Rate
        </span>
        <div className="flex items-baseline gap-2">
          <span className="text-4xl font-black text-brand-primary">
            ₹{BRAND.rate.residentialMaxPerLoad.toLocaleString("en-IN")}
          </span>
          <span className="text-sm font-bold text-gray-500">per load maximum</span>
        </div>
        <p className="text-xs text-gray-400 mt-2 italic">
          *Residential properties only. Commercial discounts available.
        </p>
      </div>
    </div>
  );
}
