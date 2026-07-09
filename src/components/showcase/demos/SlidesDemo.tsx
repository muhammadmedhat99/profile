import { Image as ImageIcon, Sparkles, WandSparkles } from "lucide-react";
import { Cursor } from "@/components/showcase/primitives/bits";
import { BarChart, ProgressBar } from "@/components/showcase/primitives/charts";
import { Window } from "@/components/showcase/primitives/Window";
import { cn, cssVars } from "@/lib/utils";

/*
 * 12s loop — prompt 0.5 → generation progress 1.5 → outline 2.2+ →
 * filmstrip 4.2+ → slide assembles 6.0–8.4 → AI suggestion 8.8 →
 * cursor clicks it ~9.7 → theme applies 10.0
 */

const OUTLINE = [
  "Q4 Growth Strategy",
  "Market snapshot",
  "Revenue by region",
  "Product roadmap",
  "Next steps",
] as const;

function SlideThumb({ at, active }: { at: number; active?: boolean }) {
  return (
    <div
      className={cn(
        "sc sc-in h-8 w-12 shrink-0 rounded-sm border p-1",
        active ? "border-(--pa)/60 bg-(--pa)/10" : "border-white/10 bg-white/5",
      )}
      style={cssVars({ "--at": `${at}s` })}
    >
      <div className="h-1 w-2/3 rounded-full bg-white/30" />
      <div className="mt-1 h-0.5 w-full rounded-full bg-white/15" />
      <div className="mt-0.5 h-0.5 w-4/5 rounded-full bg-white/15" />
    </div>
  );
}

export function SlidesDemo() {
  return (
    <div className="absolute inset-0" style={cssVars({ "--loop": "12s" })}>
      <Cursor variant="slides" className="hidden md:block" />
      <Window
        title="DeckAI — untitled.pptx"
        className="absolute inset-x-[4%] top-[7%] bottom-[6%]"
      >
        <div className="flex h-full flex-col p-2.5">
          {/* prompt bar */}
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/4 px-2.5 py-1.5">
            <Sparkles className="size-3 shrink-0 text-(--pa)" />
            <p
              className="sc sc-in truncate text-[9px] text-foreground/85"
              style={cssVars({ "--at": "0.5s" })}
            >
              Create a Q4 growth strategy deck for the board
            </p>
            <span className="sc-blink ml-auto h-3 w-px shrink-0 bg-(--pa)" />
          </div>

          {/* generation progress */}
          <div className="mt-2 flex items-center gap-2">
            <ProgressBar value={1} at={1.5} className="h-1 flex-1" />
            <p
              className="sc sc-in shrink-0 text-[8px] font-medium text-faint"
              style={cssVars({ "--at": "1.5s" })}
            >
              Generating · 12 slides
            </p>
          </div>

          {/* editor body */}
          <div className="mt-2 flex min-h-0 flex-1 gap-2">
            {/* outline rail */}
            <div className="hidden w-[24%] flex-col gap-1 sm:flex">
              {OUTLINE.map((item, i) => (
                <div
                  key={item}
                  className="sc sc-in flex items-center gap-1.5 rounded-md bg-white/4 px-1.5 py-1"
                  style={cssVars({ "--at": `${2.2 + i * 0.35}s` })}
                >
                  <span className="text-[7px] font-bold text-(--pa)">
                    {i + 1}
                  </span>
                  <span className="truncate text-[8px] text-foreground/80">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* slide canvas */}
            <div className="relative min-w-0 flex-1 overflow-hidden rounded-lg border border-white/10 bg-white/3 p-3">
              {/* theme swap overlay (AI suggestion applied) */}
              <div
                className="sc sc-in absolute inset-0 bg-linear-to-br from-(--pa)/15 via-transparent to-transparent"
                style={cssVars({ "--at": "10.0s" })}
              />
              <div
                className="sc sc-in relative h-2.5 w-1/2 rounded-full bg-white/40"
                style={cssVars({ "--at": "6.0s" })}
              />
              <div className="relative mt-2 space-y-1">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="sc sc-in h-1 rounded-full bg-white/15"
                    style={{
                      width: `${72 - i * 14}%`,
                      ...cssVars({ "--at": `${6.5 + i * 0.4}s` }),
                    }}
                  />
                ))}
              </div>
              <div className="relative mt-3 flex gap-3">
                <div className="h-14 flex-1">
                  <BarChart
                    values={[0.4, 0.65, 0.5, 0.8, 1]}
                    at={7.8}
                    stagger={0.18}
                  />
                </div>
                <div
                  className="sc sc-in flex h-14 w-1/3 items-center justify-center rounded-md bg-linear-to-br from-(--pa)/30 to-white/5"
                  style={cssVars({ "--at": "8.4s" })}
                >
                  <ImageIcon className="size-4 text-white/50" />
                </div>
              </div>
            </div>

            {/* AI suggestions rail */}
            <div className="hidden w-[24%] flex-col gap-1.5 md:flex">
              <p className="text-[7px] font-semibold tracking-wide text-faint uppercase">
                AI Suggestions
              </p>
              <div
                className="sc sc-w18 rounded-md border border-(--pa)/40 bg-(--pa)/10 p-1.5"
                style={cssVars({ "--at": "8.8s" })}
              >
                <p className="flex items-center gap-1 text-[8px] font-semibold text-(--pa)">
                  <WandSparkles className="size-2.5" /> Bolder theme
                </p>
                <p className="mt-0.5 text-[7px] leading-snug text-muted">
                  Higher contrast for the board room
                </p>
              </div>
              <div
                className="sc sc-in rounded-md bg-white/4 p-1.5"
                style={cssVars({ "--at": "10.0s" })}
              >
                <p className="text-[8px] font-medium text-foreground/80">
                  ✓ Applied
                </p>
              </div>
            </div>
          </div>

          {/* filmstrip */}
          <div className="mt-2 flex gap-1.5">
            {[0, 1, 2, 3].map((i) => (
              <SlideThumb key={i} at={4.2 + i * 0.45} active={i === 0} />
            ))}
            <div
              className="sc sc-in flex h-8 w-12 shrink-0 items-center justify-center rounded-sm border border-dashed border-white/15 text-[10px] text-faint"
              style={cssVars({ "--at": "6.0s" })}
            >
              +8
            </div>
          </div>
        </div>
      </Window>
    </div>
  );
}
