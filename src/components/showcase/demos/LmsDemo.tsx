import {
  Award,
  Bell,
  CalendarDays,
  GraduationCap,
  Play,
} from "lucide-react";
import {
  AvatarStack,
  KpiCounter,
  Toast,
} from "@/components/showcase/primitives/bits";
import {
  BarChart,
  ProgressBar,
  ProgressRing,
} from "@/components/showcase/primitives/charts";
import { Window } from "@/components/showcase/primitives/Window";
import { cssVars } from "@/lib/utils";

/*
 * 10s loop — KPIs 0.6 → course progress 1.6 → video 2.8 → calendar 3.6 →
 * quiz stats 5.0 → certificate 6.6 (sheen 7.2) → toast 8.4
 */

const COURSES = [
  { name: "React Advanced Patterns", students: ["Sara", "Omar", "Lina"], value: 0.78, at: 1.6 },
  { name: "TypeScript Mastery", students: ["Adam", "Mona", "Ziad"], value: 0.52, at: 2.1 },
] as const;

export function LmsDemo() {
  return (
    <div className="absolute inset-0" style={cssVars({ "--loop": "10s" })}>
      <Window
        title="EduFlow — Instructor Dashboard"
        className="absolute inset-x-[4%] top-[7%] bottom-[6%]"
      >
        <div className="grid h-full grid-cols-2 gap-2 p-2.5 sm:grid-cols-3">
          {/* KPI + courses column */}
          <div className="col-span-2 flex flex-col gap-2">
            <div className="flex items-center gap-3 rounded-lg border border-white/8 bg-white/4 px-2.5 py-2">
              <span className="flex size-7 items-center justify-center rounded-md bg-(--pa)/15 text-(--pa)">
                <GraduationCap className="size-4" />
              </span>
              <div>
                <p className="text-[8px] font-medium tracking-wide text-faint uppercase">
                  Active students
                </p>
                <p className="font-display text-base leading-tight font-bold text-foreground">
                  <KpiCounter to={1248} at={0.6} />
                </p>
              </div>
              <div className="ml-auto text-right">
                <p className="text-[8px] text-faint">completion</p>
                <p className="text-[10px] font-bold text-(--pa)">
                  <KpiCounter to={87} at={0.9} suffix="%" />
                </p>
              </div>
            </div>

            {COURSES.map((course) => (
              <div
                key={course.name}
                className="rounded-lg border border-white/8 bg-white/4 px-2.5 py-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate text-[9px] font-semibold text-foreground/90">
                    {course.name}
                  </p>
                  <AvatarStack names={course.students} />
                </div>
                <div className="mt-1.5 flex items-center gap-2">
                  <ProgressBar
                    value={course.value}
                    at={course.at}
                    className="h-1 flex-1"
                  />
                  <span className="text-[8px] font-semibold text-(--pa)">
                    {Math.round(course.value * 100)}%
                  </span>
                </div>
              </div>
            ))}

            {/* video lesson */}
            <div className="flex items-center gap-2.5 rounded-lg border border-white/8 bg-white/4 px-2.5 py-2">
              <span className="relative flex size-8 shrink-0 items-center justify-center rounded-md bg-linear-to-br from-(--pa)/40 to-white/5">
                <Play className="size-3 text-white/90" fill="currentColor" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[9px] font-medium text-foreground/90">
                  Lesson 14 — Server Components
                </p>
                <ProgressBar value={0.64} at={2.8} className="mt-1 h-0.5" />
              </div>
              <div className="flex h-4 items-end gap-0.5">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className="sc-eq w-0.5 rounded-full bg-(--pa)/80"
                    style={{
                      height: "100%",
                      ...cssVars({ "--eq-delay": `${i * 0.16}s` }),
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* right column */}
          <div className="col-span-2 grid grid-cols-2 gap-2 sm:col-span-1 sm:flex sm:flex-col">
            {/* calendar */}
            <div className="rounded-lg border border-white/8 bg-white/4 p-2">
              <p className="flex items-center gap-1 text-[8px] font-semibold tracking-wide text-faint uppercase">
                <CalendarDays className="size-2.5" /> This week
              </p>
              {[
                { label: "Live Q&A — React", day: "Tue", at: 3.6 },
                { label: "Quiz 6 due", day: "Fri", at: 4.2 },
              ].map((event) => (
                <div
                  key={event.label}
                  className="sc sc-in mt-1 flex items-center gap-1.5 rounded-md bg-(--pa)/10 px-1.5 py-1"
                  style={cssVars({ "--at": `${event.at}s` })}
                >
                  <span className="text-[7px] font-bold text-(--pa)">
                    {event.day}
                  </span>
                  <span className="truncate text-[8px] text-foreground/85">
                    {event.label}
                  </span>
                </div>
              ))}
            </div>

            {/* quiz stats */}
            <div className="hidden flex-1 rounded-lg border border-white/8 bg-white/4 p-2 sm:block">
              <p className="text-[8px] font-semibold tracking-wide text-faint uppercase">
                Quiz scores
              </p>
              <div className="mt-1 h-9">
                <BarChart
                  values={[0.45, 0.7, 0.55, 0.9, 0.75, 1]}
                  at={5.0}
                  stagger={0.15}
                />
              </div>
            </div>

            {/* certificate */}
            <div
              className="sc sc-in relative overflow-hidden rounded-lg border border-(--pa)/40 bg-(--pa)/10 p-2"
              style={cssVars({ "--at": "6.6s" })}
            >
              <span
                className="sc sc-sheen absolute inset-y-0 w-1/3 bg-linear-to-r from-transparent via-white/25 to-transparent"
                style={cssVars({ "--at": "7.2s" })}
              />
              <div className="flex items-center gap-2">
                <span className="flex size-6 items-center justify-center rounded-full bg-(--pa)/20 text-(--pa)">
                  <Award className="size-3.5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[9px] font-bold text-foreground">
                    Certificate unlocked
                  </p>
                  <p className="truncate text-[8px] text-muted">
                    Frontend Track · Sara A.
                  </p>
                </div>
                <ProgressRing value={1} at={6.8} size={20} className="ml-auto shrink-0" />
              </div>
            </div>
          </div>
        </div>
      </Window>

      <Toast
        at={8.4}
        icon={<Bell className="size-3.5" />}
        title="Assignment submitted"
        sub="Sara A. · Quiz 6 · 94%"
      />
    </div>
  );
}
