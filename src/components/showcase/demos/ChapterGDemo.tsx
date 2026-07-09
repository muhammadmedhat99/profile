import {
  Dumbbell,
  Footprints,
  Layers,
  Shirt,
  ShoppingCart,
} from "lucide-react";
import { Cursor, KpiCounter, Toast } from "@/components/showcase/primitives/bits";
import { ProgressBar, Sparkline } from "@/components/showcase/primitives/charts";
import { Window } from "@/components/showcase/primitives/Window";
import { cssVars } from "@/lib/utils";

/*
 * 12s loop — the multi-market story: products land 0.6–1.8 with AUD
 * prices (AUS active) → cursor clicks the UAE tab ~3.9 → prices flip
 * to AED, Dubai order toast 4.8 → cursor clicks KSA ~7.7 → SAR prices
 * + one product name switches to Arabic (i18n/RTL) → Riyadh toast 8.4.
 * Market state cycles via three sc-w30 windows at MARKET_ATS.
 */

const MARKET_ATS = [0.2, 4.0, 7.8] as const;

const MARKETS = [
  { flag: "🇦🇺", label: "AUS · A$" },
  { flag: "🇦🇪", label: "UAE · AED" },
  { flag: "🇸🇦", label: "KSA · SAR" },
] as const;

const PRODUCTS: readonly {
  name: string;
  /** Arabic name shown during the KSA window (i18n wink). */
  nameAr?: string;
  icon: typeof Shirt;
  at: number;
  prices: readonly [string, string, string];
}[] = [
  { name: "Flow Leggings", icon: Shirt, at: 0.6, prices: ["A$89", "AED 219", "SAR 224"] },
  { name: "Studio Bra", icon: Dumbbell, at: 1.0, prices: ["A$59", "AED 145", "SAR 149"] },
  {
    name: "Yoga Mat Pro",
    nameAr: "بساط يوغا برو",
    icon: Layers,
    at: 1.4,
    prices: ["A$45", "AED 110", "SAR 113"],
  },
  { name: "Breeze Tank", icon: Footprints, at: 1.8, prices: ["A$39", "AED 95", "SAR 98"] },
];

/** Three stacked spans cycling with the market windows. */
function MarketCycle({
  items,
  className,
}: {
  items: readonly [string, string, string];
  className?: string;
}) {
  return (
    <span className={className}>
      {items.map((item, i) => (
        <span
          key={`${item}-${i}`}
          className="sc sc-w30 absolute inset-0"
          style={cssVars({ "--at": `${MARKET_ATS[i]}s` })}
        >
          {item}
        </span>
      ))}
    </span>
  );
}

export function ChapterGDemo() {
  return (
    <div className="absolute inset-0" style={cssVars({ "--loop": "12s" })}>
      <Cursor variant="chapter" className="hidden sm:block" />

      {/* localized storefront */}
      <Window
        title="chapter-g.com — storefront"
        className="sc-float absolute top-[4%] left-[4%] right-[4%] z-10 sm:top-[6%] sm:right-auto sm:w-[54%]"
      >
        <div className="p-2.5">
          {/* market switcher */}
          <div className="flex gap-1.5">
            {MARKETS.map((market, i) => (
              <span
                key={market.label}
                className="relative inline-flex items-center gap-1 rounded-full bg-white/5 px-2 py-1 text-[8px] font-semibold text-faint"
              >
                <span
                  className="sc sc-w30 absolute inset-0 rounded-full border border-(--pa)/50 bg-(--pa)/15"
                  style={cssVars({ "--at": `${MARKET_ATS[i]}s` })}
                />
                <span className="relative">{market.flag}</span>
                <span className="relative">{market.label}</span>
              </span>
            ))}
          </div>

          {/* products */}
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {PRODUCTS.map((product) => (
              <div
                key={product.name}
                className="sc sc-in rounded-md border border-white/8 bg-white/4 p-1.5"
                style={cssVars({ "--at": `${product.at}s` })}
              >
                <div className="flex h-8 items-center justify-center rounded-sm bg-linear-to-br from-(--pa)/25 to-white/5">
                  <product.icon className="size-3.5 text-white/45" />
                </div>
                {product.nameAr ? (
                  <MarketCycle
                    items={[product.name, product.name, product.nameAr]}
                    className="relative mt-1 block h-3.5 truncate text-[8px] font-medium text-foreground/90"
                  />
                ) : (
                  <p className="mt-1 truncate text-[8px] font-medium text-foreground/90">
                    {product.name}
                  </p>
                )}
                <div className="flex items-center justify-between">
                  <MarketCycle
                    items={product.prices}
                    className="relative block h-3 w-14 text-[8px] font-bold text-(--pa)"
                  />
                  <ShoppingCart className="size-2.5 shrink-0 text-faint" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Window>

      {/* HQ dashboard */}
      <Window
        title="Chapter-G HQ — all markets"
        className="sc-float absolute top-[9%] right-[3%] hidden w-[38%] sm:block"
        style={cssVars({ "--float-delay": "2.4s" })}
      >
        <div className="p-2.5">
          <div className="flex items-end justify-between gap-2">
            <div>
              <p className="text-[8px] font-medium tracking-wide text-faint uppercase">
                Revenue today
              </p>
              <p className="font-display text-base leading-tight font-bold text-foreground">
                <KpiCounter to={8940} at={2.2} prefix="$" />
              </p>
            </div>
            <p className="text-[9px] font-bold text-(--pa)">
              <KpiCounter to={23} at={2.4} prefix="+" suffix="%" />
            </p>
          </div>
          <div className="mt-1 h-7">
            <Sparkline at={2.2} className="size-full" />
          </div>

          <p className="mt-2 text-[8px] font-medium tracking-wide text-faint uppercase">
            Markets
          </p>
          <div className="mt-1 space-y-1">
            {[
              { label: "🇦🇺 Australia", value: 0.82, at: 2.6 },
              { label: "🇦🇪 UAE", value: 0.64, at: 3.0 },
              { label: "🇸🇦 KSA", value: 0.71, at: 3.4 },
            ].map((row, i) => (
              <div key={row.label} className="relative rounded-md px-1.5 py-1">
                <span
                  className="sc sc-w30 absolute inset-0 rounded-md border border-(--pa)/40 bg-(--pa)/10"
                  style={cssVars({ "--at": `${MARKET_ATS[i]}s` })}
                />
                <div className="relative flex items-center gap-2">
                  <span className="w-16 shrink-0 truncate text-[8px] text-foreground/85">
                    {row.label}
                  </span>
                  <ProgressBar
                    value={row.value}
                    at={row.at}
                    className="h-1 flex-1"
                  />
                  <span className="text-[8px] font-semibold text-(--pa)">
                    {Math.round(row.value * 100)}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Window>

      <Toast
        at={4.8}
        icon={<ShoppingCart className="size-3.5" />}
        title="New order · Dubai 🇦🇪"
        sub="Flow Leggings · AED 219"
        position="top"
      />
      <Toast
        at={8.4}
        icon={<ShoppingCart className="size-3.5" />}
        title="New order · Riyadh 🇸🇦"
        sub="Yoga Mat Pro · SAR 113"
      />
    </div>
  );
}
