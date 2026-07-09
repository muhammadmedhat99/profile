import { cn, cssVars } from "@/lib/utils";

type ChatBubbleProps = {
  side?: "left" | "right";
  /** Loop-time (s) the bubble appears. */
  at: number;
  /**
   * Visible % of the loop (exit-synchronized narrative scenes).
   * Omit for the default rolling `sc-in` behavior.
   */
  hold?: 95 | 85 | 75 | 65 | 15 | 10;
  className?: string;
  children: React.ReactNode;
};

export function ChatBubble({
  side = "left",
  at,
  hold,
  className,
  children,
}: ChatBubbleProps) {
  return (
    <div
      className={cn(
        "sc max-w-[85%] rounded-xl px-2.5 py-1.5 text-[10px] leading-snug",
        hold ? `sc-hold-${hold}` : "sc-in",
        side === "right"
          ? "ml-auto rounded-br-sm bg-(--pa)/90 font-medium text-background"
          : "mr-auto rounded-bl-sm bg-white/8 text-foreground/90",
        className,
      )}
      style={cssVars({ "--at": `${at}s` })}
    >
      {children}
    </div>
  );
}

/** Three-dot typing indicator, visible for a short window at `at`. */
export function TypingDots({ at, className }: { at: number; className?: string }) {
  return (
    <div
      className={cn(
        "sc sc-w10 mr-auto flex w-fit items-center gap-1 rounded-xl rounded-bl-sm bg-white/8 px-2.5 py-2",
        className,
      )}
      style={cssVars({ "--at": `${at}s` })}
    >
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="sc-typing-dot size-1 rounded-full bg-foreground/70"
          style={cssVars({ "--dot-delay": `${i * 0.15}s` })}
        />
      ))}
    </div>
  );
}
