import {
  BrainCircuit,
  CircleCheck,
  Database,
  GitBranch,
  ScanText,
  Zap,
} from "lucide-react";
import { ChatBubble, TypingDots } from "@/components/showcase/primitives/chat";
import { BarChart } from "@/components/showcase/primitives/charts";
import { KpiCounter, Toast } from "@/components/showcase/primitives/bits";
import {
  FlowEdges,
  FlowNode,
  Packet,
} from "@/components/showcase/primitives/flow";
import { Window } from "@/components/showcase/primitives/Window";
import { cssVars } from "@/lib/utils";

/*
 * 14s loop, chat-first narrative — everything exits near the loop end
 * (sc-hold-N / sc-stay inside exiting windows) so each cycle starts
 * with an empty stage and a fresh conversation:
 *   0.3–3.4  chat: greet → request → typing → "generating your workflow…"
 *   4.2      workflow window appears (right side was empty until now)
 *   4.6–7.0  nodes generate one-by-one, edges connect as they land
 *   7.6–12.0 packet runs the pipeline, nodes flash on arrival, OCR scans
 *   11.2     dashboard appears, bars grow, counter climbs
 *   11.4     "Workflow completed" toast
 *   12.4     chat: "Done — 128 invoices processed ✓"
 *   ~13.5    scene fades out together → loop restarts
 */

/* fixed 280×164 canvas so edges + packets share px coordinates */
const EDGES = [
  "M118 18 L162 18",
  "M221 36 L221 64",
  "M162 82 L118 82",
  "M59 100 C59 118, 140 108, 140 128",
] as const;

const EDGE_ATS = [5.0, 5.6, 6.2, 6.8] as const;

const PACKETS: readonly { path: string; at: number }[] = [
  { path: EDGES[0], at: 7.6 },
  { path: EDGES[1], at: 8.7 },
  { path: EDGES[2], at: 9.8 },
  { path: EDGES[3], at: 10.9 },
];

const NODES = [
  {
    icon: Zap,
    label: "Trigger",
    sub: "AI request",
    at: 4.6,
    flashAt: 7.5,
    className: "top-0 left-0 w-29.5",
  },
  {
    icon: BrainCircuit,
    label: "AI Model",
    sub: "classify · extract",
    at: 5.2,
    flashAt: 8.7,
    className: "top-0 left-40.5 w-29.5",
  },
  {
    icon: ScanText,
    label: "OCR",
    sub: "scan documents",
    at: 5.8,
    flashAt: 9.8,
    className: "top-16 left-40.5 w-29.5",
  },
  {
    icon: GitBranch,
    label: "Rules",
    sub: "approve > $10k?",
    at: 6.4,
    flashAt: 10.9,
    className: "top-16 left-0 w-29.5",
  },
  {
    icon: Database,
    label: "Database",
    sub: "128 rows updated",
    at: 7.0,
    flashAt: 11.8,
    className: "top-32 left-20.25 w-29.5",
  },
] as const;

export function RpaDemo() {
  return (
    <div className="absolute inset-0" style={cssVars({ "--loop": "14s" })}>
      {/* AI chat — the story starts here */}
      <Window
        title="Automation Copilot"
        className="sc-float absolute top-[3%] left-[4%] z-10 w-[52%] sm:top-[6%] sm:w-[36%]"
      >
        <div className="space-y-1.5 p-2.5">
          <ChatBubble at={0.3} hold={95} className="hidden sm:block">
            Hi! What should I automate today?
          </ChatBubble>
          <ChatBubble at={1.4} hold={85} side="right">
            Process October invoices
          </ChatBubble>
          <TypingDots at={2.1} />
          <ChatBubble at={3.4} hold={75} className="hidden sm:block">
            On it — generating your workflow…
          </ChatBubble>
          <ChatBubble at={12.4} hold={10}>
            Done — 128 invoices processed ✓
          </ChatBubble>
        </div>
      </Window>

      {/* workflow canvas — generated live after the chat */}
      <Window
        title="Workflow · invoice-pipeline"
        className="sc sc-hold-65 absolute right-[4%] bottom-[4%] left-[4%] sm:bottom-auto sm:left-auto sm:top-[10%] sm:right-[3%] sm:w-[54%]"
        style={cssVars({ "--at": "4.2s" })}
      >
        <div className="p-3">
          <div className="relative h-27 sm:h-41">
            <div className="absolute top-0 left-1/2 h-41 w-70 origin-top -translate-x-1/2 scale-[0.66] sm:scale-100">
              <FlowEdges paths={EDGES} ats={EDGE_ATS} />
              {PACKETS.map((packet) => (
                <Packet key={packet.path} path={packet.path} at={packet.at} />
              ))}
              {NODES.map((node) => (
                <FlowNode
                  key={node.label}
                  icon={<node.icon className="size-3.5" />}
                  label={node.label}
                  sub={node.sub}
                  at={node.at}
                  flashAt={node.flashAt}
                  stay
                  className={node.className}
                >
                  {node.label === "OCR" && (
                    <span
                      className="sc sc-scan absolute inset-x-1 top-0 h-1/2 bg-linear-to-b from-transparent to-(--pa)/40"
                      style={cssVars({ "--at": "9.8s" })}
                    />
                  )}
                </FlowNode>
              ))}
            </div>
          </div>
        </div>
      </Window>

      {/* live dashboard — refreshes once the run completes */}
      <Window
        title="Operations Dashboard"
        className="sc sc-hold-15 absolute bottom-[6%] left-[8%] z-10 hidden w-[38%] sm:block"
        style={cssVars({ "--at": "11.2s" })}
      >
        <div className="flex items-center gap-3 p-2.5">
          <div className="shrink-0">
            <p className="text-[8px] font-medium tracking-wide text-faint uppercase">
              Jobs today
            </p>
            <p className="font-display text-lg font-bold text-(--pa)">
              <KpiCounter to={128} at={11.3} />
            </p>
            <p className="text-[8px] text-faint">
              success <span className="font-semibold text-(--pa)">99.2%</span>
            </p>
          </div>
          <div className="h-12 flex-1">
            <BarChart values={[0.35, 0.55, 0.42, 0.7, 0.6, 0.85, 1]} at={11.4} />
          </div>
        </div>
      </Window>

      {/* live status dot */}
      <div className="absolute top-[5%] right-[4%] z-10 flex items-center gap-1.5 rounded-full border border-white/10 bg-surface/90 px-2 py-1">
        <span className="relative flex size-1.5">
          <span className="sc-ping absolute inline-flex h-full w-full rounded-full bg-(--pa)" />
          <span className="relative inline-flex size-1.5 rounded-full bg-(--pa)" />
        </span>
        <span className="text-[8px] font-semibold text-foreground/80">LIVE</span>
      </div>

      <Toast
        at={11.4}
        icon={<CircleCheck className="size-3.5" />}
        title="Workflow completed"
        sub="2.4s · 0 errors"
        position="top"
      />
    </div>
  );
}
