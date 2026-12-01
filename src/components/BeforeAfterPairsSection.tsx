"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Layers } from "lucide-react";
import type { BeforeAfterItem } from "@/data/siteData";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { useLanguage } from "@/context/LanguageContext";

interface BeforeAfterPairsSectionProps {
  items: BeforeAfterItem[];
}

export function BeforeAfterPairsSection({
  items,
}: BeforeAfterPairsSectionProps) {
  const { language } = useLanguage();
  const [showAll, setShowAll] = useState(false);

  const visibleItems = showAll ? items : items.slice(0, 2);
  const remainingCount = Math.max(0, items.length - 2);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {visibleItems.map((item) => (
          <BeforeAfterSlider key={item.id} item={item} />
        ))}
      </div>

      {remainingCount > 0 && (
        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-border-warm bg-surface p-5 shadow-2xs sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#B89B67]/35 bg-cream text-navy">
              <Layers className="h-5 w-5 text-gold-hover" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink sm:text-base">
                {showAll
                  ? language === "es"
                    ? `Mostrando las ${items.length} comparaciones Antes y Después`
                    : `Showing all ${items.length} Before & After transformations`
                  : language === "es"
                    ? `${remainingCount} transformaciones Antes y Después adicionales`
                    : `${remainingCount} more Before & After transformations available`}
              </p>
              <p className="text-xs text-ink-muted">
                {language === "es"
                  ? "Deslice cada barra al 50% para comparar el antes y después completo."
                  : "Drag any 50% slider left or right to inspect the full before and after remodel."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
          >
            <span>
              {showAll
                ? language === "es"
                  ? "Ver Menos"
                  : "Show Less"
                : language === "es"
                  ? `Ver Más Antes y Después (+${remainingCount})`
                  : `See More Before & After (+${remainingCount})`}
            </span>
            {showAll ? (
              <ChevronUp className="h-4 w-4 text-gold" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 text-gold" aria-hidden="true" />
            )}
          </button>
        </div>
      )}
    </div>
  );
}
