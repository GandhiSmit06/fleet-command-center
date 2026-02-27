import { useAppStore } from "@/stores/app-store";
import { useLocation } from "react-router-dom";
import { Bell, Search, LogOut, ChevronDown, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { translations } from "@/lib/translations";

const pageTitles: Record<string, string> = {
  "/": "nav_dashboard",
  "/create-trip": "nav_create_trip",
  "/matches": "nav_matches",
  "/room": "nav_room",
  "/itinerary": "nav_itinerary",
  "/agent-demo": "nav_agent",
};

export function TopBar() {
  const { currentUser, logout, language, setLanguage, t } = useAppStore();
  const location = useLocation();
  const titleKey = pageTitles[location.pathname] as keyof typeof translations.en;
  const title = t(titleKey) || "NomadSync";

  return (
    <header className="flex h-14 items-center justify-between border-b border-border bg-card/50 px-6 backdrop-blur-sm">
      <div className="flex items-center gap-4">
        <h1 className="text-sm font-semibold text-foreground">{title}</h1>
        <span className="text-xs text-muted-foreground">
          {new Date().toLocaleDateString(language === 'en' ? "en-US" : "hi-IN", { weekday: "short", month: "short", day: "numeric" })}
        </span>
      </div>

      <div className="flex items-center gap-4">

        {/* Language Toggle */}
        <div className="flex items-center gap-2">
            <Globe className="h-4 w-4 text-muted-foreground" />
            <div className="flex items-center gap-1">
                <span className={`text-xs ${language === 'en' ? 'font-bold text-primary' : 'text-muted-foreground'}`}>EN</span>
                <Switch
                    checked={language === 'hi'}
                    onCheckedChange={(checked) => setLanguage(checked ? 'hi' : 'en')}
                    className="scale-75"
                />
                <span className={`text-xs ${language === 'hi' ? 'font-bold text-primary' : 'text-muted-foreground'}`}>HI</span>
            </div>
        </div>

        {/* Global Search */}
        <button className="flex h-8 items-center gap-2 rounded-md border border-border bg-secondary/50 px-3 text-xs text-muted-foreground transition-colors hover:border-primary/30 hover:text-foreground">
          <Search className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Search…</span>
          <kbd className="ml-2 hidden rounded bg-muted px-1.5 py-0.5 text-[10px] font-mono sm:inline">⌘K</kbd>
        </button>

        {/* Notifications */}
        <button className="relative flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-destructive" />
        </button>

        {/* User Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 rounded-md px-2 py-1 text-sm transition-colors hover:bg-secondary">
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary">
                {currentUser?.name?.charAt(0) || "U"}
              </div>
              <span className="hidden text-xs font-medium text-foreground sm:inline">
                {currentUser?.name || "User"}
              </span>
              <ChevronDown className="h-3 w-3 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel className="text-xs text-muted-foreground">
              {currentUser?.email}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-xs" onClick={logout}>
              <LogOut className="mr-2 h-3.5 w-3.5" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
