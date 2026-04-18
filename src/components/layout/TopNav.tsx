import React from "react";
import {
  LayoutDashboard,
  HelpCircle,
  Boxes,
  CircleUserRound,
  ChevronDown,
  Shield,
  Star,
  ShoppingBasket,
  ListOrdered,
  Clapperboard,
  Bell,
  AlertCircle,
  TriangleAlert,
  CreditCard,
  Moon,
  Sun,
  Satellite,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export type PageId = "dashboard" | "connect";

export const PRIMARY = "#183EF6";
export const SOFT_PRIMARY = "#E8EEFF";

type NavItem = {
  label: string;
  icon: React.ElementType;
  pageId?: PageId;
};

const navItems: NavItem[] = [
  { label: "Dashboard", icon: LayoutDashboard, pageId: "dashboard" },
  { label: "Connect", icon: Satellite, pageId: "connect" },
  { label: "Operators", icon: Boxes },
  { label: "Brands", icon: Star },
  { label: "Products", icon: ShoppingBasket },
  { label: "Transactions", icon: ListOrdered },
  { label: "Content", icon: Clapperboard },
  { label: "Events", icon: Bell },
  { label: "Incident Dashboard", icon: AlertCircle },
  { label: "Reports", icon: TriangleAlert },
  { label: "Payments", icon: CreditCard },
  { label: "Admin", icon: Shield },
  { label: "Help & Support", icon: HelpCircle },
];

interface TopNavProps {
  isDark: boolean;
  onToggleDark: () => void;
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  scrollRightSlot?: React.ReactNode;
  scrollLeftSlot?: React.ReactNode;
}

export function useScrolled(threshold = 18) {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

export function TopNav({
  isDark,
  onToggleDark,
  currentPage,
  onNavigate,
  scrollRightSlot,
  scrollLeftSlot,
}: TopNavProps) {
  const hasScrolled = useScrolled();
  const [navRailScrolled, setNavRailScrolled] = React.useState(false);
  const navRailRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const rail = navRailRef.current;
    if (!rail) return;

    const handleRailScroll = () => {
      setNavRailScrolled(rail.scrollLeft > 6);
    };

    handleRailScroll();
    rail.addEventListener("scroll", handleRailScroll, { passive: true });
    window.addEventListener("resize", handleRailScroll);

    return () => {
      rail.removeEventListener("scroll", handleRailScroll);
      window.removeEventListener("resize", handleRailScroll);
    };
  }, []);

  const navShellClass = isDark
    ? "border-slate-800/80 bg-slate-950/50 shadow-black/20"
    : "border-slate-200/80 bg-white/95 shadow-slate-200/40";
  const overlayPillClass = isDark
    ? "border-slate-800/80 bg-slate-900/90 text-slate-100"
    : "border-slate-200/80 bg-white/95 text-slate-900";
  const logoOverlayClass =
    navRailScrolled && !hasScrolled
      ? overlayPillClass
      : isDark
        ? "border-transparent bg-slate-950/50 text-slate-100 shadow-none"
        : "border-transparent bg-white/0 text-slate-900 shadow-none";

  return (
    <div className="sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-[1600px]">
        <header
          className={cn(
            "rounded-[999px] border backdrop-blur-xl shadow-lg transition-all duration-300",
            navShellClass
          )}
        >
          <div className="relative flex min-h-[76px] items-center gap-3 px-4 py-3 sm:px-5 lg:px-6">
            <button
              type="button"
              onClick={() => onNavigate("dashboard")}
              className={cn(
                "relative z-20 flex shrink-0 items-center rounded-full border px-3 py-2 transition-all duration-200",
                logoOverlayClass,
                navRailScrolled && !hasScrolled && "shadow-sm"
              )}
            >
              <img
                src={
                  isDark
                    ? "https://bright.blue/wp-content/uploads/2026/04/Cloud-Logo_WHITE.svg"
                    : "https://bcloud.bright.blue/static/media/Logos.94306c697a9c364c7d63c17e5172e5a3.svg"
                }
                alt="Cloud"
                className="h-7 w-auto shrink-0"
              />
            </button>

            <div className="relative min-w-0 flex-1">
              <div
                ref={navRailRef}
                className={cn(
                  "hide-scrollbar overflow-x-auto transition-all duration-300",
                  hasScrolled ? "opacity-0 pointer-events-none" : "opacity-100"
                )}
              >
                <div className="flex min-w-max items-center gap-1.5 pl-1 pr-32 lg:pr-44">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = item.pageId === currentPage;
                    const isClickable = Boolean(item.pageId);
                    return (
                      <Button
                        key={item.label}
                        variant="ghost"
                        onClick={
                          isClickable
                            ? () => onNavigate(item.pageId!)
                            : undefined
                        }
                        className={cn(
                          "h-10 shrink-0 rounded-full px-4",
                          isActive
                            ? isDark
                              ? "bg-slate-800 text-slate-100"
                              : "bg-slate-100 text-slate-900"
                            : isDark
                              ? "text-slate-400 hover:bg-slate-800 hover:text-slate-100"
                              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
                          !isClickable && "cursor-default opacity-80"
                        )}
                      >
                        <Icon className="mr-2 h-4 w-4" />
                        {item.label}
                      </Button>
                    );
                  })}
                </div>
              </div>
              {scrollLeftSlot ? (
                <div
                  className={cn(
                    "pointer-events-none absolute inset-y-0 left-0 right-0 flex items-center overflow-hidden pl-1 pr-2 transition-all duration-300",
                    hasScrolled
                      ? "opacity-100 pointer-events-auto"
                      : "opacity-0"
                  )}
                >
                  {scrollLeftSlot}
                </div>
              ) : null}
            </div>

            <div className="relative z-20 ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
              {scrollRightSlot ? (
                <div
                  className={cn(
                    "flex items-center gap-2 overflow-hidden transition-all duration-300",
                    hasScrolled
                      ? "max-w-[760px] opacity-100"
                      : "pointer-events-none max-w-0 opacity-0"
                  )}
                >
                  {scrollRightSlot}
                </div>
              ) : null}

              <div
                className={cn(
                  "transition-all duration-300",
                  hasScrolled
                    ? "pointer-events-none w-0 scale-95 opacity-0"
                    : "w-auto scale-100 opacity-100"
                )}
              >
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className={cn(
                        "h-11 rounded-full border px-3 shadow-sm",
                        overlayPillClass
                      )}
                    >
                      <CircleUserRound className="h-5 w-5" />
                      <ChevronDown className="ml-2 h-4 w-4 opacity-60" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    align="end"
                    className="w-56 rounded-2xl"
                  >
                    <DropdownMenuLabel>Profile</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={onToggleDark}
                      className="cursor-pointer"
                    >
                      {isDark ? (
                        <Sun className="mr-2 h-4 w-4" />
                      ) : (
                        <Moon className="mr-2 h-4 w-4" />
                      )}
                      {isDark ? "Light mode" : "Dark mode"}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        </header>
      </div>
    </div>
  );
}
