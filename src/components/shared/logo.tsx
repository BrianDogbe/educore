import { cn } from "@/lib/utils"

/** EduCore wordmark: a navy tile with an open-book mark, plus the name. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground",
        className
      )}
    >
      <svg viewBox="0 0 24 24" fill="none" className="size-[60%]">
        <path
          d="M12 6.5C10.2 5.2 7.6 4.6 4.5 4.8v12.4c3.1-.2 5.7.4 7.5 1.7m0-12.4c1.8-1.3 4.4-1.9 7.5-1.7v12.4c-3.1-.2-5.7.4-7.5 1.7m0-12.4v12.4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <LogoMark />
      <span className="text-base font-semibold tracking-tight">EduCore</span>
    </span>
  )
}
