import type * as React from "react"

import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { TooltipProvider } from "@/components/ui/tooltip"
import {
  InstitutionProvider,
  InstitutionScope,
} from "@/features/institutions/institution-provider"

import { AppHeader } from "./_components/app-header"
import { AppSidebar } from "./_components/app-sidebar"

export default function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  return (
    <InstitutionProvider>
      <TooltipProvider>
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset>
            <AppHeader />
            <main id="main" className="flex-1 px-4 py-6 md:px-6 md:py-8">
              <div className="mx-auto w-full max-w-7xl">
                <InstitutionScope>{children}</InstitutionScope>
              </div>
            </main>
          </SidebarInset>
        </SidebarProvider>
      </TooltipProvider>
    </InstitutionProvider>
  )
}
