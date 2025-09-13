
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { STUDY_MODULES, TOOLS_LINKS } from "@/lib/data";
import { EconEduLogo } from "@/components/app-logo";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LayoutDashboard, Loader2 } from "lucide-react";
import React from "react";
import { useAuth } from "@/hooks/use-auth";
import { ThemeSwitcher } from "./theme-switcher";

export function AppSidebar() {
  const pathname = usePathname();
  const { user, loading } = useAuth();
  const router = useRouter();

  React.useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);
  
  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <Sidebar>
      <SidebarHeader>
        <EconEduLogo />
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
              <SidebarGroupLabel>Study Guides</SidebarGroupLabel>
              <SidebarMenu>
                  {STUDY_MODULES.map((module) => (
                      <SidebarMenuItem key={module.slug}>
                          <SidebarMenuButton href={`/study-guides/${module.slug}`} isActive={pathname === `/study-guides/${module.slug}`} asChild tooltip={{children: module.title}}>
                              <Link href={`/study-guides/${module.slug}`}><module.icon /><span>{module.title}</span></Link>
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
        <SidebarSeparator />
        <div className="flex items-center gap-2 p-2">
            <Link href="/profile" className="flex-1">
                <div className="flex items-center gap-3 hover:bg-sidebar-accent rounded-md cursor-pointer transition-colors p-1">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={user.photoURL ?? "https://picsum.photos/100"} data-ai-hint="person avatar" alt="User Avatar" />
                    <AvatarFallback>{user.name?.charAt(0) ?? 'U'}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col text-sm">
                      <span className="font-medium text-sidebar-foreground">{user.name}</span>
                      <span className="text-xs text-sidebar-foreground/70">{user.email}</span>
                  </div>
                </div>
            </Link>
            <ThemeSwitcher />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
