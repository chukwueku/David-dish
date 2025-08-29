"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { STUDY_MODULES, TOOLS_LINKS } from "@/lib/data";
import { AppLogo } from "@/components/app-logo";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { LayoutDashboard } from "lucide-react";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <>
      <Sidebar>
        <SidebarHeader>
          <AppLogo />
        </SidebarHeader>
        <SidebarContent className="p-0">
            <SidebarGroup>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton href="/dashboard" isActive={pathname === '/dashboard'} asChild tooltip={{children: 'Dashboard'}}>
                            <Link href="/dashboard"><LayoutDashboard /><span>Dashboard</span></Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarGroup>
            
            <SidebarSeparator />

            <SidebarGroup>
                <SidebarGroupLabel>Study Modules</SidebarGroupLabel>
                <SidebarMenu>
                    {STUDY_MODULES.map((module) => (
                        <SidebarMenuItem key={module.slug}>
                            <SidebarMenuButton href={`/modules/${module.slug}`} isActive={pathname === `/modules/${module.slug}`} asChild tooltip={{children: module.title}}>
                                <Link href={`/modules/${module.slug}`}><module.icon /><span>{module.title}</span></Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarGroup>

            <SidebarSeparator />

            <SidebarGroup>
                <SidebarGroupLabel>Tools & Resources</SidebarGroupLabel>
                <SidebarMenu>
                    {TOOLS_LINKS.map((link) => (
                        <SidebarMenuItem key={link.href}>
                            <SidebarMenuButton href={link.href} isActive={pathname.startsWith(link.href)} asChild tooltip={{children: link.label}}>
                                <Link href={link.href}><link.icon /><span>{link.label}</span></Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <Separator className="my-2 bg-sidebar-border" />
          <div className="flex items-center gap-3 p-2">
            <Avatar className="h-9 w-9">
              <AvatarImage src="https://picsum.photos/100" data-ai-hint="person avatar" alt="User Avatar" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div className="flex flex-col text-sm">
                <span className="font-medium text-sidebar-foreground">Alex Doe</span>
                <span className="text-xs text-sidebar-foreground/70">alex.doe@example.com</span>
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b bg-card px-4 sticky top-0 z-30 lg:h-[60px] lg:px-6">
            <SidebarTrigger className="md:hidden" />
        </header>
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
            {children}
        </main>
      </SidebarInset>
    </>
  );
}
