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
 * 12s loop — an AI request flows through an n8n-style pipeline:
 * chat 0.3–3.5 → trigger 2.4 → AI 3.7 → OCR 5.3 (scan) → rules 6.7 →
 * db 8.0 → dashboard refresh 8.6 → toast 9.8 → chat confirms 10.6
 */

/* fixed 280×164 canvas so edges + packets share px coordinates */
const EDGES = [
  "M118 18 L162 18",
  "M221 36 L221 64",
  "M162 82 L118 82",
  "M59 100 C59 118, 140 108, 140 128",
] as const;

const PACKETS: readonly { path: string; at: number }[] = [
  { path: EDGES[0], at: 2.6 },
  { path: EDGES[1], at: 4.2 },
  { path: EDGES[2], at: 5.6 },
  { path: EDGES[3], at: 7.0 },
];

export function RpaDemo() {
  return (
    <div className="absolute inset-0" style={cssVars({ "--loop": "12s" })}>
      {/* AI chat */}
      <Window
        title="Automation Copilot"
        className="sc-float absolute top-[3%] left-[4%] z-10 w-[52%] sm:top-[6%] sm:w-[36%]"
      >
        <div className="space-y-1.5 p-2.5">
          <ChatBubble at={0.3} className="hidden sm:block">
            Hi! What should I automate today?
          </ChatBubble>
          <ChatBubble at={1.5} side="right">
            Process October invoices
          </ChatBubble>
          <TypingDots at={2.2} />
          <ChatBubble at={3.5} className="hidden sm:block">
            Running invoice workflow…
          </ChatBubble>
          <ChatBubble at={10.6}>Done — 128 invoices processed ✓</ChatBubble>
        </div>
      </Window>

      {/* workflow canvas */}
      <Window
        title="Workflow · invoice-pipeline"
        className="sc-float absolute right-[4%] bottom-[4%] left-[4%] sm:bottom-auto sm:left-auto sm:top-[10%] sm:right-[3%] sm:w-[54%]"
        style={cssVars({ "--float-delay": "1.6s" })}
      >
        <div className="p-3">
          <div className="relative h-27 sm:h-41">
            <div className="absolute top-0 left-1/2 h-41 w-70 origin-top -translate-x-1/2 scale-[0.66] sm:scale-100">
              <FlowEdges paths={EDGES} />
              {PACKETS.map((packet) => (
                <Packet key={packet.path} path={packet.path} at={packet.at} />
              ))}
              <FlowNode
                icon={<Zap className="size-3.5" />}
                label="Trigger"
                sub="AI request"
                at={0.2}
                flashAt={2.4}
                className="top-0 left-0 w-29.5"
              />
              <FlowNode
                icon={<BrainCircuit className="size-3.5" />}
                label="AI Model"
                sub="classify · extract"
                at={0.5}
                flashAt={3.7}
                className="top-0 left-40.5 w-29.5"
              />
              <FlowNode
                icon={<ScanText className="size-3.5" />}
                label="OCR"
                sub="scan documents"
                at={0.8}
                flashAt={5.3}
                className="top-16 left-40.5 w-29.5"
              >
                <span
                  className="sc sc-scan absolute inset-x-1 top-0 h-1/2 bg-linear-to-b from-transparent to-(--pa)/40"
                  style={cssVars({ "--at": "5.3s" })}
                />
              </FlowNode>
              <FlowNode
                icon={<GitBranch className="size-3.5" />}
                label="Rules"
                sub="approve > $10k?"
                at={1.1}
                flashAt={6.7}
                className="top-16 left-0 w-29.5"
              />
              <FlowNode
                icon={<Database className="size-3.5" />}
                label="Database"
                sub="128 rows updated"
                at={1.4}
                flashAt={8.0}
                className="top-32 left-20.25 w-29.5"
              />
            </div>
          </div>
        </div>
      </Window>

      {/* live dashboard */}
      <Window
        title="Operations Dashboard"
        className="sc-float absolute bottom-[6%] left-[8%] z-10 hidden w-[38%] sm:block"
        style={cssVars({ "--float-delay": "3.2s" })}
      >
        <div className="flex items-center gap-3 p-2.5">
          <div className="shrink-0">
            <p className="text-[8px] font-medium tracking-wide text-faint uppercase">
              Jobs today
            </p>
            <p className="font-display text-lg font-bold text-(--pa)">
              <KpiCounter to={128} at={8.8} />
            </p>
            <p className="text-[8px] text-faint">
              success <span className="font-semibold text-(--pa)">99.2%</span>
            </p>
          </div>
          <div className="h-12 flex-1">
            <BarChart values={[0.35, 0.55, 0.42, 0.7, 0.6, 0.85, 1]} at={8.6} />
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
        at={9.8}
        icon={<CircleCheck className="size-3.5" />}
        title="Workflow completed"
        sub="2.4s · 0 errors"
        position="top"
      />
    </div>
  );
}
