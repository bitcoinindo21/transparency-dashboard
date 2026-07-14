import { LayoutDashboard, FileText, ExternalLink, GraduationCap, Lock, LockOpen, ShoppingBag } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarHeader, SidebarFooter, useSidebar } from '@/components/ui/sidebar';
import { useAuth } from '@/contexts/AuthContext';
import { config } from '@/config';
export function AppSidebar() {
  const {
    state
  } = useSidebar();
  const collapsed = state === 'collapsed';
  const {
    isAuthenticated,
    gateEnabled
  } = useAuth();
  return <Sidebar className="border-r border-sidebar-border">
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        {!collapsed && <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Transparency Dashboard</p>}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            {config.logos.primary && <img src={config.logos.primary} alt={config.community.name} className="h-10 w-auto rounded" />}
            {!collapsed && <h1 className="font-display font-bold text-sm text-foreground">{config.community.name}</h1>}
          </div>
          {config.community.secondaryName && (
            <div className="flex items-center gap-3">
              {config.logos.secondary && <img src={config.logos.secondary} alt={config.community.secondaryName} className="h-10 w-auto rounded" />}
              {!collapsed && <h1 className="font-display font-bold text-sm text-foreground">{config.community.secondaryName}</h1>}
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 py-4">
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs uppercase tracking-wider text-muted-foreground px-2">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <NavLink to="/" className={({
                  isActive
                }) => `flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${isActive ? 'bg-primary/10 text-primary font-medium' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'}`}>
                    <LayoutDashboard className="h-5 w-5" />
                    {!collapsed && <span className="text-secondary-foreground font-semibold">Dashboard</span>}
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <NavLink to="/my-first-bitcoin" className={({
                  isActive
                }) => `flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${isActive ? 'bg-[hsl(270,70%,55%)]/10 text-[hsl(270,70%,55%)] font-medium' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'}`}>
                    <GraduationCap className="h-5 w-5" />
                    {!collapsed && <span className="text-secondary-foreground font-semibold">My First Bitcoin</span>}
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <NavLink to="/circular-economy" className={({
                  isActive
                }) => `flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${isActive ? 'bg-muted text-foreground font-medium [&>svg]:text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50 [&>svg]:hover:text-foreground'}`}>
                    <ShoppingBag className="h-5 w-5 text-red-500 transition-colors" />
                    {!collapsed && <span className="text-secondary-foreground font-semibold">Circular Economy</span>}
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <NavLink to="/monthly-report" className={({
                  isActive
                }) => `flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${isActive ? 'bg-primary/10 text-primary font-medium [&>svg]:text-primary' : 'text-muted-foreground hover:text-foreground hover:bg-muted/50 [&>svg]:hover:text-foreground'}`}>
                    <FileText className="h-5 w-5 text-[#3452fe] transition-colors" />
                    {!collapsed && <span className="text-secondary-foreground font-semibold">Monthly Report</span>}
                    {!collapsed && gateEnabled && (isAuthenticated ? <LockOpen className="h-4 w-4 text-green-500 ml-auto" /> : <Lock className="h-4 w-4 text-muted-foreground ml-auto" />)}
                  </NavLink>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t border-sidebar-border">
        {!collapsed && (
          config.links.website ? (
            <a href={config.links.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors">
              <span>{config.links.footerText}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          ) : (
            <span className="text-xs text-muted-foreground">{config.links.footerText}</span>
          )
        )}
      </SidebarFooter>
    </Sidebar>;
}