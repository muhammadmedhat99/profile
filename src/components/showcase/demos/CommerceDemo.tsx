import {
  CircleCheck,
  Package,
  ShoppingCart,
  Store,
  Truck,
  Wallet,
} from "lucide-react";
import {
  Cursor,
  KpiCounter,
  TableRows,
  Toast,
} from "@/components/showcase/primitives/bits";
import { Sparkline } from "@/components/showcase/primitives/charts";
import { Window } from "@/components/showcase/primitives/Window";
import { cn, cssVars } from "@/lib/utils";

/*
 * 11s loop — products land 0.8–1.9 → cursor clicks Nova ~2.6 →
 * order toast 3.1 → order chip enters pipeline 3.8 (Placed 3.8 →
 * Packed 6.2 → Shipped 8.4 → Delivered 10.6) → revenue 3.8–4.2 →
 * inventory 4.8+ → payout toast 9.2
 */

const PRODUCTS: readonly {
  name: string;
  price: string;
  at: number;
  cartAt?: number;
}[] = [
  { name: "Nova Headset", price: "$129", at: 0.8, cartAt: 2.6 },
  { name: "Aria Lamp", price: "$59", at: 1.15 },
  { name: "Flux Keyboard", price: "$89", at: 1.5 },
  { name: "Halo Speaker", price: "$149", at: 1.85 },
];

const PIPELINE = [
  { label: "Placed", icon: ShoppingCart },
  { label: "Packed", icon: Package },
  { label: "Shipped", icon: Truck },
  { label: "Delivered", icon: CircleCheck },
] as const;

export function CommerceDemo() {
  return (
    <div className="absolute inset-0" style={cssVars({ "--loop": "11s" })}>
      <Cursor variant="shop" className="hidden sm:block" />

      {/* storefront */}
      <Window
        title="Marketplace — storefront"
        className="sc-float absolute top-[4%] left-[4%] z-10 w-[55%] sm:top-[6%] sm:w-[40%]"
      >
        <div className="grid grid-cols-2 gap-1.5 p-2">
          {PRODUCTS.map((product) => (
            <div
              key={product.name}
              className={cn(
                "sc sc-in relative rounded-md border border-white/8 bg-white/4 p-1.5",
                product.cartAt !== undefined && "sc-flash",
              )}
              style={cssVars({
                "--at": `${product.at}s`,
                ...(product.cartAt !== undefined && {
                  "--flash-at": `${product.cartAt}s`,
                }),
              })}
            >
              <div className="flex h-7 items-center justify-center rounded-sm bg-linear-to-br from-(--pa)/25 to-white/5">
                <Store className="size-3 text-white/40" />
              </div>
              <p className="mt-1 truncate text-[8px] font-medium text-foreground/90">
                {product.name}
              </p>
              <div className="flex items-center justify-between">
                <p className="text-[8px] font-bold text-(--pa)">
                  {product.price}
                </p>
                <ShoppingCart className="size-2.5 text-faint" />
              </div>
            </div>
          ))}
        </div>
      </Window>

      {/* vendor dashboard */}
      <Window
        title="Vendor dashboard"
        className="sc-float absolute top-[4%] right-[3%] w-[38%] sm:top-[9%] sm:w-[44%]"
        style={cssVars({ "--float-delay": "2.2s" })}
      >
        <div className="p-2.5">
          <div className="flex items-end justify-between gap-2">
            <div>
              <p className="text-[8px] font-medium tracking-wide text-faint uppercase">
                Revenue today
              </p>
              <p className="font-display text-base leading-tight font-bold text-foreground">
                <KpiCounter to={12480} at={4.0} prefix="$" />
              </p>
            </div>
            <p className="text-[9px] font-bold text-(--pa)">
              <KpiCounter to={18} at={4.2} prefix="+" suffix="%" />
            </p>
          </div>
          <div className="mt-1 h-8">
            <Sparkline at={3.8} className="size-full" />
          </div>
          <p className="mt-2 text-[8px] font-medium tracking-wide text-faint uppercase">
            Inventory
          </p>
          <TableRows
            at={4.8}
            stagger={0.4}
            rows={[
              ["Nova Headset", "SKU-201", "32 left"],
              ["Flux Keyboard", "SKU-118", "8 left"],
              ["Halo Speaker", "SKU-093", "54 left"],
            ]}
            className="mt-1"
          />
        </div>
      </Window>

      {/* fulfillment pipeline */}
      <Window
        title="Order #4821 — fulfillment"
        className="absolute bottom-[4%] left-1/2 z-10 w-[92%] max-w-100 -translate-x-1/2 sm:w-[56%]"
      >
        <div className="p-2.5">
          <div className="relative w-75 origin-left scale-90 sm:mx-auto sm:scale-100">
            <div className="flex justify-between">
              {PIPELINE.map((stage, i) => (
                <div
                  key={stage.label}
                  className="flex w-16 flex-col items-center gap-1"
                >
                  <span
                    className={cn(
                      "flex size-5 items-center justify-center rounded-full border border-white/10 bg-white/5 text-faint",
                      i === PIPELINE.length - 1 &&
                        "sc sc-pop border-(--pa)/60 bg-(--pa)/20 text-(--pa)",
                    )}
                    style={
                      i === PIPELINE.length - 1
                        ? cssVars({ "--at": "10.6s" })
                        : undefined
                    }
                  >
                    <stage.icon className="size-2.5" />
                  </span>
                  <span className="text-[7px] font-medium text-faint">
                    {stage.label}
                  </span>
                </div>
              ))}
            </div>
            {/* the moving order */}
            <span
              className="sc sc-stops4 absolute -top-1 left-5.5 size-2.5 rounded-full bg-(--pa) shadow-[0_0_10px_2px_var(--pa)]"
              style={cssVars({
                "--at": "3.8s",
                "--x1": "79px",
                "--x2": "158px",
                "--x3": "237px",
              })}
            />
          </div>
        </div>
      </Window>

      <Toast
        at={3.1}
        icon={<ShoppingCart className="size-3.5" />}
        title="New order #4821"
        sub="Nova Headset · $129"
        position="top"
      />
      <Toast
        at={9.2}
        icon={<Wallet className="size-3.5" />}
        title="Payout sent"
        sub="$3,240 · 3 vendors"
      />
    </div>
  );
}
