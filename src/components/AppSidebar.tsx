import {
  LayoutDashboard,
  Phone,
  FileText,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar";

import { Logo } from "./Logo";

const mainNav = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
];

const workforceNav = [
  { title: "Live Calls", url: "/voice-health-check", icon: Phone, badge: "2" },
  { title: "Health Reports", url: "/health-reports", icon: FileText },
  { title: "Compliance", url: "/compliance", icon: ShieldCheck },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="p-4">
        <Logo className={collapsed ? "justify-center" : ""} showText={!collapsed} />
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNav.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(item.url)}
                    className="data-[active=true]:bg-primary/15 data-[active=true]:text-foreground"
                  >
                    <NavLink to={item.url} end activeClassName="bg-primary/15 text-foreground">
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {workforceNav.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(item.url)}
                    className="data-[active=true]:bg-primary/15 data-[active=true]:text-foreground"
                  >
                    <NavLink to={item.url} end activeClassName="bg-primary/15 text-foreground">
                      <div className="flex items-center justify-between w-full">
                        <div className="flex items-center gap-2">
                          <item.icon className="h-4 w-4" />
                          {!collapsed && <span>{item.title}</span>}
                        </div>
                        {item.badge && !collapsed && (
                          <div className="flex items-center justify-center bg-[#FF5F38] text-white text-[10px] font-bold h-4 w-4 rounded-full shadow-sm">
                            {item.badge}
                          </div>
                        )}
                        {item.badge && collapsed && (
                          <div className="absolute top-1 right-1 h-2 w-2 bg-[#FF5F38] rounded-full border border-sidebar-border" />
                        )}
                      </div>
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
