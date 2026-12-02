"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  AwardIcon,
  BookOpenIcon,
  BriefcaseIcon,
  Building2Icon,
  BusIcon,
  CalendarClockIcon,
  CalendarDaysIcon,
  ChevronsUpDownIcon,
  ClipboardCheckIcon,
  ClipboardListIcon,
  FileTextIcon,
  HomeIcon,
  LayoutDashboardIcon,
  LibraryIcon,
  LogOutIcon,
  MegaphoneIcon,
  ReceiptIcon,
  SchoolIcon,
  SettingsIcon,
  UsersIcon,
  WalletIcon,
  type LucideIcon,
} from "lucide-react"

import { MODULE_SECTIONS, MODULES, type ModuleKey } from "@/config/modules"
import { LogoMark } from "@/components/shared/logo"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar"
import { useInstitution } from "@/features/institutions/institution-provider"

const ICONS: Record<ModuleKey, LucideIcon> = {
  dashboard: LayoutDashboardIcon,
  students: UsersIcon,
  staff: BriefcaseIcon,
  classes: SchoolIcon,
  departments: Building2Icon,
  subjects: BookOpenIcon,
  timetable: CalendarClockIcon,
  attendance: ClipboardCheckIcon,
  exams: FileTextIcon,
  results: AwardIcon,
  assignments: ClipboardListIcon,
  fees: WalletIcon,
  expenses: ReceiptIcon,
  library: LibraryIcon,
  transport: BusIcon,
  communication: MegaphoneIcon,
  events: CalendarDaysIcon,
  settings: SettingsIcon,
}

export function AppSidebar() {
  const pathname = usePathname()
  const { terms, type, data } = useInstitution()
  const { isMobile, setOpenMobile } = useSidebar()

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)
  const closeOnMobile = () => {
    if (isMobile) setOpenMobile(false)
  }
  const settings = MODULES.find((m) => m.key === "settings")

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild tooltip={data.institution.name}>
              <Link href="/dashboard" onClick={closeOnMobile}>
                <LogoMark />
                <span className="grid min-w-0 flex-1 text-start leading-tight">
                  <span className="truncate font-semibold">{data.institution.name}</span>
                  <span className="truncate text-xs text-muted-foreground">{type.label}</span>
                </span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        {MODULE_SECTIONS.map((section) => (
          <SidebarGroup key={section}>
            {section !== "Overview" ? <SidebarGroupLabel>{section}</SidebarGroupLabel> : null}
            <SidebarGroupContent>
              <SidebarMenu>
                {MODULES.filter((m) => m.section === section).map((module) => {
                  const Icon = ICONS[module.key]
                  const label = module.label(terms)
                  return (
                    <SidebarMenuItem key={module.key}>
                      <SidebarMenuButton asChild isActive={isActive(module.href)} tooltip={label}>
                        <Link href={module.href} onClick={closeOnMobile}>
                          <Icon />
                          <span>{label}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          {settings ? (
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={isActive(settings.href)} tooltip="Settings">
                <Link href={settings.href} onClick={closeOnMobile}>
                  <SettingsIcon />
                  <span>Settings</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ) : null}
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton size="lg" tooltip="Account">
                  <Avatar size="sm">
                    <AvatarFallback>SA</AvatarFallback>
                  </Avatar>
                  <span className="grid min-w-0 flex-1 text-start leading-tight">
                    <span className="truncate font-medium">Sample administrator</span>
                    <span className="truncate text-xs text-muted-foreground">
                      admin@sample.educore.test
                    </span>
                  </span>
                  <ChevronsUpDownIcon className="ms-auto" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="start" className="w-56">
                <DropdownMenuLabel className="text-xs text-muted-foreground">
                  Signed in to the sample workspace
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/">
                    <HomeIcon /> EduCore home
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/sign-in">
                    <LogOutIcon /> Sign out
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
