"use client"

import { InfoIcon } from "lucide-react"

import { ThemeToggle } from "@/components/theme/theme-toggle"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { useInstitution } from "@/features/institutions/institution-provider"
import { InstitutionSwitcher } from "@/features/institutions/institution-switcher"

export function AppHeader() {
  const { data } = useInstitution()

  return (
    <header className="sticky top-0 z-20 border-b bg-background">
      <div className="flex h-14 items-center gap-2 px-4 md:px-6">
        <SidebarTrigger className="-ms-1" />
        <Separator orientation="vertical" className="me-1 data-[orientation=vertical]:h-4" />
        <div className="hidden min-w-0 flex-col leading-tight sm:flex">
          <span className="truncate text-sm font-medium">{data.institution.academicYear}</span>
          <span className="truncate text-xs text-muted-foreground">
            {data.institution.currentPeriod}
          </span>
        </div>
        <div className="ms-auto flex items-center gap-1.5">
          <InstitutionSwitcher />
          <ThemeToggle />
        </div>
      </div>
      <div className="flex items-center gap-2 border-t bg-info/10 px-4 py-1.5 text-xs text-foreground md:px-6">
        <InfoIcon aria-hidden="true" className="size-3.5 shrink-0 text-info" />
        <p>
          <span className="font-medium">Sample data.</span> Every school, person and
          payment here is generated for demonstration. Changes are not saved.
        </p>
      </div>
    </header>
  )
}
