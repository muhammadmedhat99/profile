import {
  Building2,
  CalendarDays,
  Plane,
  Search,
  Star,
  Ticket,
  TreePalm,
  Users,
} from "lucide-react";
import { Chip, Cursor, Toast } from "@/components/showcase/primitives/bits";
import { ProgressBar } from "@/components/showcase/primitives/charts";
import { Packet } from "@/components/showcase/primitives/flow";
import { Window } from "@/components/showcase/primitives/Window";
import { cn, cssVars } from "@/lib/utils";

/*
 * 11s loop — search fields fill 0.5–1.3 → cursor clicks Search ~2.2 →
 * results land 3.0–4.0 → flight selected 5.0 → route arc draws 5.5,
 * plane crosses 5.8 → hotel suggestion 7.0 → boarding pass 8.8
 * (sheen 9.2, confirmed 9.4) → toast 9.8
 */

const ARC = "M16 76 Q100 4 184 56";

const FLIGHTS: readonly {
  code: string;
  color: string;
  dep: string;
  arr: string;
  dur: string;
  price: string;
  at: number;
  selectedAt?: number;
}[] = [
  {
    code: "MS",
    color: "bg-[#7aa2f7]",
    dep: "08:40",
    arr: "13:25",
    dur: "4h 45m · Non-stop",
    price: "$412",
    at: 3.0,
    selectedAt: 5.0,
  },
  {
    code: "EK",
    color: "bg-[#fbbf24]",
    dep: "11:15",
    arr: "16:05",
    dur: "4h 50m · Non-stop",
    price: "$448",
    at: 3.5,
  },
  {
    code: "FZ",
    color: "bg-[#34d399]",
    dep: "19:30",
    arr: "00:10",
    dur: "4h 40m · 1 stop",
    price: "$389",
    at: 4.0,
  },
];

const SEARCH_TABS: readonly {
  label: string;
  icon: typeof Plane;
  active?: boolean;
}[] = [
  { label: "Flights", icon: Plane, active: true },
  { label: "Hotels", icon: Building2 },
  { label: "Packages", icon: TreePalm },
];

export function TravwareDemo() {
  return (
    <div className="absolute inset-0" style={cssVars({ "--loop": "11s" })}>
      <Cursor variant="trav" className="hidden sm:block" />

      {/* search + results */}
      <Window
        title="TravWare — search"
        className="sc-float absolute top-[4%] left-[4%] right-[4%] z-10 sm:top-[6%] sm:right-auto sm:w-[54%]"
      >
        <div className="p-2.5">
          {/* vertical tabs */}
          <div className="flex gap-1.5">
            {SEARCH_TABS.map((tab) => (
              <Chip
                key={tab.label}
                className={
                  tab.active
                    ? "bg-(--pa)/15 text-(--pa)"
                    : "bg-white/5 text-faint"
                }
              >
                <tab.icon className="size-2" />
                {tab.label}
              </Chip>
            ))}
          </div>

          {/* fields + search */}
          <div className="mt-2 flex items-center gap-1.5">
            {[
              { label: "CAI → DXB", icon: Plane, at: 0.5 },
              { label: "Oct 12 – 19", icon: CalendarDays, at: 0.9 },
              { label: "2 travelers", icon: Users, at: 1.3 },
            ].map((field) => (
              <span
                key={field.label}
                className="sc sc-in inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/4 px-1.5 py-1 text-[8px] font-medium text-foreground/85"
                style={cssVars({ "--at": `${field.at}s` })}
              >
                <field.icon className="size-2 text-faint" />
                {field.label}
              </span>
            ))}
            <span
              className="sc-flash relative ml-auto inline-flex items-center gap-1 rounded-md bg-(--pa) px-2 py-1 text-[8px] font-bold text-background"
              style={cssVars({ "--flash-at": "2.2s" })}
            >
              <Search className="size-2" />
              Search
            </span>
          </div>

          <ProgressBar value={1} at={2.4} className="mt-2 h-0.5" />

          {/* flight results */}
          <div className="mt-2 space-y-1.5">
            {FLIGHTS.map((flight) => (
              <div
                key={flight.code}
                className={cn(
                  "sc sc-in relative flex items-center gap-2 rounded-md border border-white/8 bg-white/4 px-2 py-1.5",
                  flight.selectedAt !== undefined && "sc-flash",
                )}
                style={cssVars({
                  "--at": `${flight.at}s`,
                  ...(flight.selectedAt !== undefined && {
                    "--flash-at": `${flight.selectedAt}s`,
                  }),
                })}
              >
                <span
                  className={cn(
                    "flex size-4 shrink-0 items-center justify-center rounded-full text-[7px] font-bold text-background",
                    flight.color,
                  )}
                >
                  {flight.code.charAt(0)}
                </span>
                <div className="min-w-0">
                  <p className="text-[9px] font-semibold text-foreground/90">
                    {flight.dep} — {flight.arr}
                  </p>
                  <p className="text-[8px] text-faint">{flight.dur}</p>
                </div>
                <div className="ml-auto flex items-center gap-1.5">
                  {flight.selectedAt !== undefined && (
                    <Chip
                      className="sc sc-pop bg-(--pa)/15 text-(--pa)"
                      style={cssVars({ "--at": `${flight.selectedAt + 0.2}s` })}
                    >
                      Selected
                    </Chip>
                  )}
                  <p className="text-[9px] font-bold text-(--pa)">
                    {flight.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Window>

      {/* route map */}
      <Window
        title="Route map"
        className="sc-float absolute top-[8%] right-[3%] hidden w-[36%] sm:block"
        style={cssVars({ "--float-delay": "2.4s" })}
      >
        <div className="p-2.5">
          <div className="relative mx-auto h-24 w-50">
            {/* faint land blobs */}
            <div
              aria-hidden
              className="absolute top-3 left-1 size-10 rounded-full bg-white/4 blur-md"
            />
            <div
              aria-hidden
              className="absolute right-2 bottom-2 size-12 rounded-full bg-white/4 blur-md"
            />
            <svg className="absolute inset-0 size-full" fill="none">
              <path
                d={ARC}
                stroke="rgb(255 255 255 / 0.12)"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <path
                d={ARC}
                pathLength={1}
                stroke="var(--pa)"
                strokeWidth="1.5"
                strokeLinecap="round"
                className="sc sc-draw"
                style={cssVars({ "--at": "5.5s" })}
              />
            </svg>
            <Packet path={ARC} at={5.8} />
            {[
              { label: "CAI", x: 16, y: 76 },
              { label: "DXB", x: 184, y: 56 },
            ].map((city) => (
              <span
                key={city.label}
                className="absolute flex -translate-x-1/2 flex-col items-center"
                style={{ left: city.x, top: city.y - 3 }}
              >
                <span className="size-1.5 rounded-full bg-(--pa) shadow-[0_0_6px_1px_var(--pa)]" />
                <span className="mt-0.5 text-[7px] font-bold text-foreground/70">
                  {city.label}
                </span>
              </span>
            ))}
          </div>
        </div>
      </Window>

      {/* hotel suggestion */}
      <div
        className="sc sc-in absolute top-[52%] right-[3%] hidden w-[36%] rounded-lg border border-white/10 bg-surface-muted/90 p-2 shadow-md sm:block"
        style={cssVars({ "--at": "7.0s" })}
      >
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-12 shrink-0 items-center justify-center rounded-md bg-linear-to-br from-(--pa)/35 to-white/5">
            <Building2 className="size-3.5 text-white/60" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[9px] font-semibold text-foreground/90">
              Marina Bay Hotel
            </p>
            <p className="flex items-center gap-0.5 text-[8px] text-faint">
              <Star className="size-2 fill-(--pa) text-(--pa)" /> 4.8 · Dubai
              Marina
            </p>
          </div>
          <p className="shrink-0 text-[9px] font-bold text-(--pa)">
            $129<span className="font-medium text-faint">/nt</span>
          </p>
        </div>
      </div>

      {/* boarding pass confirmation */}
      <div
        className="sc sc-in absolute bottom-[4%] left-[4%] z-10 w-[70%] overflow-hidden rounded-lg border border-(--pa)/30 bg-surface-muted/95 shadow-md sm:bottom-[6%] sm:left-[6%] sm:w-[46%]"
        style={cssVars({ "--at": "8.8s" })}
      >
        <span
          className="sc sc-sheen absolute inset-y-0 w-1/3 bg-linear-to-r from-transparent via-white/20 to-transparent"
          style={cssVars({ "--at": "9.2s" })}
        />
        <div className="flex items-center gap-2 p-2">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-(--pa)/15 text-(--pa)">
            <Plane className="size-3.5" />
          </span>
          <div className="min-w-0">
            <p className="text-[9px] font-bold text-foreground">CAI → DXB</p>
            <p className="truncate text-[8px] text-faint">
              Oct 12 · 2 travelers · Economy
            </p>
          </div>
          <div className="ml-auto flex shrink-0 items-center gap-2 border-l border-dashed border-white/15 pl-2">
            <div className="text-right">
              <p className="text-[8px] font-semibold tracking-wide text-foreground/80">
                TW-4821
              </p>
              <Chip
                className="sc sc-pop bg-(--pa)/15 text-(--pa)"
                style={cssVars({ "--at": "9.4s" })}
              >
                Confirmed ✓
              </Chip>
            </div>
          </div>
        </div>
      </div>

      <Toast
        at={9.8}
        icon={<Ticket className="size-3.5" />}
        title="Booking confirmed"
        sub="CAI → DXB · TW-4821"
        position="top"
      />
    </div>
  );
}
