import type * as React from "react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { initials } from "@/lib/format"

/** Avatar initials + name + secondary line, used in tables and lists. */
export function PersonCell({ name, detail }: { name: string; detail?: React.ReactNode }) {
  return (
    <div className="flex min-w-0 items-center gap-2.5">
      <Avatar size="sm">
        <AvatarFallback>{initials(name)}</AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <p className="truncate font-medium">{name}</p>
        {detail ? <p className="truncate text-xs text-muted-foreground">{detail}</p> : null}
      </div>
    </div>
  )
}
