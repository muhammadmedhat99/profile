import { BadgeCheck, Clock, UserPlus, Users, Wallet } from "lucide-react";
import {
  Chip,
  Cursor,
  KanbanCard,
  KpiCounter,
  Toast,
} from "@/components/showcase/primitives/bits";
import {
  ProgressBar,
  ProgressRing,
  Sparkline,
} from "@/components/showcase/primitives/charts";
import { Window } from "@/components/showcase/primitives/Window";
import { cssVars } from "@/lib/utils";

/*
 * 11s loop — KPIs 1.0 → leave request 3.4 (approved 4.2) →
 * cursor drags Salma to Hired 4.3–5.2 → drags Nour to Interview 6.1–7.0 →
 * payroll 6.8 (complete 8.8) → new application 9.6 → toast 9.9
 * (drag timings mirror sc-move2's 34%→42% window)
 */

export function HrDemo() {
  return (
    <div className="absolute inset-0" style={cssVars({ "--loop": "11s" })}>
      {/* recruitment kanban */}
      <Window
        title="Recruitment — Frontend Engineer"
        className="sc-float absolute top-[4%] left-[4%] right-[4%] z-10 sm:top-[6%] sm:right-auto sm:w-[52%]"
      >
        <div className="p-2.5">
          <div className="flex w-70.5 gap-2">
            {["Applied", "Interview", "Hired"].map((column) => (
              <p
                key={column}
                className="w-22 text-[7px] font-bold tracking-wider text-faint uppercase"
              >
                {column}
              </p>
            ))}
          </div>
          <div className="relative mt-1.5 flex w-70.5 gap-2">
            <Cursor variant="hr" />
            {/* Applied */}
            <div className="flex w-22 flex-col gap-1.5">
              <KanbanCard name="Youssef K." tag="Portfolio review" at={0.3} />
              <KanbanCard
                name="Nour H."
                tag="React · 4 yrs"
                move={{ x: 96, y: 0, at: 2.4 }}
              />
              <KanbanCard name="Karim S." tag="New application" at={9.6} />
            </div>
            {/* Interview */}
            <div className="flex w-22 flex-col gap-1.5">
              <KanbanCard
                name="Salma R."
                tag="Tech round passed"
                move={{ x: 96, y: 0, at: 0.6 }}
              />
            </div>
            {/* Hired */}
            <div className="flex w-22 flex-col gap-1.5">
              <KanbanCard name="Ahmed M." tag="Starts Sunday 🎉" at={0.8} />
            </div>
          </div>
        </div>
      </Window>

      {/* people ops widgets */}
      <div className="absolute top-[9%] right-[3%] hidden w-[38%] flex-col gap-2 sm:flex">
        <Window
          title="People"
          className="sc-float relative"
          style={cssVars({ "--float-delay": "1.8s" })}
        >
          <div className="flex items-center gap-2.5 p-2.5">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-(--pa)/15 text-(--pa)">
              <Users className="size-4" />
            </span>
            <div>
              <p className="text-[8px] font-medium tracking-wide text-faint uppercase">
                Headcount
              </p>
              <p className="font-display text-base leading-tight font-bold">
                <KpiCounter to={246} at={1.0} />
              </p>
            </div>
            <div className="ml-auto flex flex-col items-center">
              <ProgressRing value={0.94} at={2.6} size={26} />
              <p className="mt-0.5 flex items-center gap-0.5 text-[7px] text-faint">
                <Clock className="size-2" /> attendance
              </p>
            </div>
          </div>
        </Window>

        <Window
          title="Payroll — June"
          className="sc-float relative"
          style={cssVars({ "--float-delay": "3.4s" })}
        >
          <div className="p-2.5">
            <div className="flex items-center justify-between">
              <p className="flex items-center gap-1 text-[9px] font-semibold text-foreground/90">
                <Wallet className="size-2.5 text-(--pa)" /> Processing run
              </p>
              <Chip
                className="sc sc-pop bg-(--pa)/15 text-(--pa)"
                style={cssVars({ "--at": "8.8s" })}
              >
                Complete ✓
              </Chip>
            </div>
            <ProgressBar value={1} at={6.8} className="mt-1.5 h-1" />
            <p className="mt-1 text-[8px] text-faint">
              246 payslips ·{" "}
              <span className="text-foreground/70">$412,800</span>
            </p>
          </div>
        </Window>
      </div>

      {/* leave request + performance */}
      <div className="absolute bottom-[4%] left-1/2 z-10 flex w-[92%] -translate-x-1/2 gap-2 sm:bottom-[6%] sm:w-[56%]">
        <div
          className="sc sc-in flex-1 rounded-lg border border-white/10 bg-surface-muted/90 p-2 shadow-md"
          style={cssVars({ "--at": "3.4s" })}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-[9px] font-semibold text-foreground/90">
              Leave request · Dina F.
            </p>
            <Chip
              className="sc sc-pop bg-(--pa)/15 text-(--pa)"
              style={cssVars({ "--at": "4.2s" })}
            >
              <BadgeCheck className="size-2" /> Approved
            </Chip>
          </div>
          <p className="mt-0.5 text-[8px] text-faint">Jul 14 – Jul 18 · Annual</p>
        </div>
        <div className="hidden flex-1 rounded-lg border border-white/10 bg-surface-muted/90 p-2 shadow-md sm:block">
          <p className="text-[8px] font-medium tracking-wide text-faint uppercase">
            Team performance
          </p>
          <div className="mt-1 h-6">
            <Sparkline at={7.6} className="size-full" />
          </div>
        </div>
      </div>

      <Toast
        at={9.9}
        icon={<UserPlus className="size-3.5" />}
        title="5 new applications"
        sub="Frontend Engineer · Cairo"
        position="top"
      />
    </div>
  );
}
