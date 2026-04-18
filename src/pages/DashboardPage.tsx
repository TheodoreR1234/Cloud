import React from "react";
import {
  MonitorSmartphone,
  Store,
  Wallet,
  ShoppingBag,
  Megaphone,
  TrendingUp,
  CalendarDays,
  Package,
  Grid,
  ArrowUpRight,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { PRIMARY, SOFT_PRIMARY, useScrolled } from "@/components/layout/TopNav";

const primary = PRIMARY;
const softPrimary = SOFT_PRIMARY;

const kpiCards = [
  {
    title: "Physical Retail",
    value: "£9,195.97",
    sub: "3,695 units",
    delta: "+5.36%",
    icon: Store,
  },
  {
    title: "Online Retail",
    value: "£0.00",
    sub: "0 units",
    delta: "0.00%",
    icon: ShoppingBag,
  },
  {
    title: "Media Sales",
    value: "£0.00",
    sub: "0 units",
    delta: "0.00%",
    icon: Megaphone,
  },
  {
    title: "Gross Revenue",
    value: "£9,195.97",
    sub: "3,695 units",
    delta: "+5.36%",
    icon: Wallet,
    showCommission: true,
  },
];

const revenueTrend = [
  { date: "Mar 18", physical: 260, online: 0, media: 0 },
  { date: "Mar 20", physical: 225, online: 0, media: 0 },
  { date: "Mar 22", physical: 305, online: 0, media: 0 },
  { date: "Mar 24", physical: 278, online: 0, media: 0 },
  { date: "Mar 26", physical: 338, online: 0, media: 0 },
  { date: "Mar 28", physical: 192, online: 0, media: 0 },
  { date: "Mar 30", physical: 395, online: 0, media: 0 },
  { date: "Apr 01", physical: 312, online: 0, media: 0 },
  { date: "Apr 03", physical: 248, online: 0, media: 0 },
  { date: "Apr 05", physical: 182, online: 0, media: 0 },
  { date: "Apr 07", physical: 366, online: 0, media: 0 },
  { date: "Apr 09", physical: 301, online: 0, media: 0 },
  { date: "Apr 11", physical: 214, online: 0, media: 0 },
  { date: "Apr 13", physical: 352, online: 0, media: 0 },
  { date: "Apr 15", physical: 115, online: 0, media: 0 },
];

const venueRows = [
  {
    venue: "Snap Fitness Swadlincote",
    physical: 2140.68,
    online: 0,
    media: 0,
    total: 2140.68,
    units: 864,
    change: 1.5,
  },
  {
    venue: "Snap Fitness Wadebridge",
    physical: 1828.3,
    online: 0,
    media: 0,
    total: 1828.3,
    units: 749,
    change: 5.9,
  },
  {
    venue: "Snap Fitness Chancery Lane London",
    physical: 1673.15,
    online: 0,
    media: 0,
    total: 1673.15,
    units: 651,
    change: 32.0,
  },
  {
    venue: "Snap Fitness Ilkeston",
    physical: 1632.43,
    online: 0,
    media: 0,
    total: 1632.43,
    units: 663,
    change: -7.6,
  },
  {
    venue: "Snap Fitness Leeds Wellington Street",
    physical: 1325.51,
    online: 0,
    media: 0,
    total: 1325.51,
    units: 523,
    change: 2.3,
  },
  {
    venue: "Snap Fitness Leeds Oakwood",
    physical: 595.9,
    online: 0,
    media: 0,
    total: 595.9,
    units: 245,
    change: 21.4,
  },
];

const venueTrend = revenueTrend.map((item, i) => ({
  date: item.date,
  swadlincote: [220, 210, 235, 248, 241, 176, 260, 251, 194, 173, 244, 203, 182, 230, 90][i],
  wadebridge: [205, 192, 212, 228, 219, 166, 240, 230, 180, 164, 225, 194, 171, 218, 82][i],
  chancery: [190, 182, 206, 216, 209, 157, 224, 214, 174, 156, 210, 185, 160, 206, 74][i],
  ilkeston: [180, 172, 194, 202, 197, 148, 213, 202, 162, 145, 199, 175, 151, 193, 69][i],
  wellington: [166, 159, 181, 190, 185, 138, 199, 190, 151, 136, 187, 164, 142, 181, 61][i],
  oakwood: [150, 144, 165, 174, 170, 126, 184, 175, 140, 125, 171, 151, 131, 168, 54][i],
}));

const bars = revenueTrend.map((item) => ({ ...item, value: item.physical }));

const heatmapDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const heatmapHours = Array.from({ length: 24 }, (_, i) =>
  i.toString().padStart(2, "0")
);
const heatmapValues = [
  [18, 16, 15, 17, 18, 24, 38, 42, 40, 48, 52, 56, 57, 61, 60, 58, 55, 49, 44, 38, 35, 30, 24, 20],
  [22, 20, 18, 19, 21, 30, 44, 48, 46, 52, 59, 64, 65, 69, 67, 65, 61, 56, 52, 45, 40, 34, 29, 24],
  [24, 21, 20, 23, 24, 35, 47, 50, 48, 57, 78, 54, 82, 80, 76, 79, 84, 87, 79, 71, 62, 55, 39, 28],
  [19, 18, 17, 19, 20, 29, 41, 46, 45, 55, 72, 58, 80, 77, 74, 83, 86, 90, 84, 76, 68, 58, 41, 31],
  [17, 16, 15, 16, 18, 27, 39, 43, 44, 52, 60, 57, 65, 68, 72, 79, 76, 78, 73, 68, 64, 51, 38, 27],
  [21, 19, 18, 18, 20, 28, 42, 45, 47, 54, 59, 62, 83, 79, 70, 74, 69, 67, 61, 58, 55, 46, 35, 24],
  [12, 12, 11, 12, 13, 18, 28, 32, 31, 45, 50, 54, 61, 52, 44, 42, 37, 35, 33, 31, 29, 26, 20, 16],
];

const leaderboards = {
  devices: [
    { label: "BB SNAP EURO P500921", value: 864 },
    { label: "BB SNAP EURO P500919", value: 749 },
    { label: "BB SNAP EURO P500920", value: 663 },
    { label: "BB SNAP EURO P500917", value: 523 },
    { label: "BB SNAP EURO P500924", value: 387 },
  ],
  products: [
    { label: "Radnor Still Water Sportscap 500ml", value: 143 },
    { label: "Grenade Protein Bar", value: 139 },
    { label: "Pepsi Max 500ml", value: 131 },
    { label: "Nocco Limon Del Sol", value: 124 },
    { label: "Barebells Cookies & Cream", value: 116 },
  ],
  venues: [
    { label: "Snap Fitness Swadlincote", value: 864 },
    { label: "Snap Fitness Wadebridge", value: 749 },
    { label: "Snap Fitness Ilkeston", value: 663 },
    { label: "Snap Fitness Chancery Lane London", value: 651 },
    { label: "Snap Fitness Leeds Wellington Street", value: 523 },
  ],
  categories: [
    { label: "Energy Drink", value: 226 },
    { label: "Water", value: 187 },
    { label: "Protein Bar", value: 171 },
    { label: "Ready-to-drink", value: 160 },
    { label: "Supplements", value: 139 },
  ],
};

const quickInsights = [
  {
    title: "Top Product",
    value: "Radnor Still Water Sportscap 500ml",
    sub: "143 units",
    icon: Package,
  },
  {
    title: "Top Category",
    value: "Energy Drink",
    sub: "226 units",
    icon: Grid,
  },
  {
    title: "Top Day",
    value: "7 Apr 26 (Tuesday)",
    sub: "161 units",
    icon: CalendarDays,
  },
  {
    title: "Top Device",
    value: "BB SNAP EURO P500921",
    sub: "864 units",
    icon: MonitorSmartphone,
  },
];

function currency(value: number) {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format(value);
}

function percentColor(value: number) {
  return value >= 0 ? "text-emerald-600" : "text-rose-600";
}

function gradientByIntensity(value: number) {
  const stops = [
    "bg-yellow-50",
    "bg-yellow-100",
    "bg-yellow-200",
    "bg-amber-200",
    "bg-amber-300",
    "bg-orange-300",
    "bg-orange-400",
    "bg-red-400",
    "bg-red-500",
  ];
  const index = Math.min(
    stops.length - 1,
    Math.floor((value / 100) * stops.length)
  );
  return stops[index];
}

function DashboardSection({
  title,
  description,
  action,
  children,
  isDark,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  isDark: boolean;
}) {
  return (
    <Card
      className={cn(
        "overflow-hidden rounded-[28px] shadow-sm backdrop-blur-xl",
        isDark
          ? "border-slate-800/50 bg-slate-950/50"
          : "border-slate-200/80 bg-white"
      )}
    >
      <CardHeader
        className={cn(
          "flex flex-row items-start justify-between gap-4 space-y-0 border-b px-6 py-5",
          isDark ? "border-slate-800 bg-slate-950/50" : "bg-slate-50/70"
        )}
      >
        <div>
          <CardTitle
            className={cn(
              "text-base font-semibold tracking-tight",
              isDark ? "text-slate-100" : "text-slate-950"
            )}
          >
            {title}
          </CardTitle>
          {description ? (
            <CardDescription
              className={cn(
                "mt-1",
                isDark ? "text-slate-400" : "text-slate-500"
              )}
            >
              {description}
            </CardDescription>
          ) : null}
        </div>
        {action}
      </CardHeader>
      <CardContent className="p-6">{children}</CardContent>
    </Card>
  );
}

export function FilterSelect({
  value,
  isDark,
  compact = false,
}: {
  value: string;
  isDark: boolean;
  compact?: boolean;
}) {
  return (
    <Select defaultValue={value}>
      <SelectTrigger
        className={cn(
          compact
            ? "h-9 w-[132px] text-xs sm:w-[140px] sm:text-sm"
            : "h-10 w-[160px]",
          "rounded-full shadow-sm transition-all duration-300",
          isDark
            ? "border-slate-800 bg-slate-950 text-slate-100"
            : "border-slate-200 bg-white text-slate-900"
        )}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={value}>{value}</SelectItem>
      </SelectContent>
    </Select>
  );
}

function StatCard({
  title,
  value,
  sub,
  delta,
  icon: Icon,
  isDark,
  showCommission = false,
}: {
  title: string;
  value: string;
  sub: string;
  delta: string;
  icon: React.ElementType;
  isDark: boolean;
  showCommission?: boolean;
}) {
  const positive = !delta.startsWith("-");

  return (
    <Card
      className={cn(
        "rounded-[28px] shadow-sm backdrop-blur-xl",
        isDark
          ? "border-slate-800/50 bg-slate-950/50"
          : "border-slate-200/80 bg-white"
      )}
    >
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-3">
          <CardDescription
            className={cn(
              "flex items-center gap-2 text-sm",
              isDark ? "text-slate-400" : "text-slate-600"
            )}
          >
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full"
              style={{ backgroundColor: softPrimary }}
            >
              <Icon className="h-4 w-4" style={{ color: primary }} />
            </span>
            {title}
          </CardDescription>
          {showCommission ? (
            <button
              type="button"
              className={cn(
                "inline-flex items-center gap-1 text-xs font-medium transition-colors",
                isDark
                  ? "text-slate-300 hover:text-slate-100"
                  : "text-slate-500 hover:text-slate-900"
              )}
            >
              View Commission
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>
      </CardHeader>
      <CardContent>
        <div
          className={cn(
            "text-3xl font-semibold tracking-tight",
            isDark ? "text-slate-100" : "text-slate-950"
          )}
        >
          {value}
        </div>
        <div
          className={cn(
            "mt-2 flex items-center gap-2 text-sm",
            isDark ? "text-slate-400" : "text-slate-500"
          )}
        >
          <span>{sub}</span>
          <span
            className={cn(
              "font-medium",
              positive ? "text-emerald-600" : "text-rose-600"
            )}
          >
            {delta}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

function ProgressList({
  items,
  isDark,
}: {
  items: Array<{ label: string; value: number }>;
  isDark: boolean;
}) {
  const max = Math.max(...items.map((item) => item.value));

  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div
          key={item.label}
          className="grid grid-cols-[40px_1fr_84px] items-center gap-4"
        >
          <div
            className={cn(
              "text-sm font-medium",
              isDark ? "text-slate-400" : "text-slate-500"
            )}
          >
            #{index + 1}
          </div>
          <div className="space-y-2">
            <div
              className={cn(
                "text-sm font-medium",
                isDark ? "text-slate-200" : "text-slate-700"
              )}
            >
              {item.label}
            </div>
            <div
              className={cn(
                "h-3 rounded-full",
                isDark ? "bg-slate-800" : "bg-slate-100"
              )}
            >
              <div
                className="h-3 rounded-full"
                style={{
                  width: `${(item.value / max) * 100}%`,
                  background:
                    "linear-gradient(90deg, #EAF0FF 0%, #5E7CFF 35%, #183EF6 100%)",
                }}
              />
            </div>
          </div>
          <div
            className={cn(
              "text-right text-sm font-semibold",
              isDark ? "text-slate-200" : "text-slate-700"
            )}
          >
            {item.value} units
          </div>
        </div>
      ))}
    </div>
  );
}

export function DashboardPage({ isDark }: { isDark: boolean }) {
  const hasScrolled = useScrolled();
  const axisStroke = isDark ? "#94A3B8" : "#64748B";
  const chartGridStroke = isDark ? "rgba(148, 163, 184, 0.12)" : "#E2E8F0";

  return (
    <>
      <div
        className={cn(
          "sticky z-40 px-4 pt-3 transition-all duration-300 sm:px-6 lg:px-8",
          hasScrolled
            ? "top-0 pointer-events-none -translate-y-6 opacity-0"
            : "top-[96px] translate-y-0 opacity-100"
        )}
        aria-hidden={hasScrolled}
      >
        <div className="mx-auto flex w-full max-w-[1600px] justify-end">
          <div className="flex flex-wrap items-center justify-end gap-3">
            <FilterSelect value="All Venues" isDark={isDark} />
            <FilterSelect value="All Devices (7)" isDark={isDark} />
            <FilterSelect value="All Products" isDark={isDark} />
            <FilterSelect value="Last 30 Days" isDark={isDark} />
          </div>
        </div>
      </div>

      <div className="relative z-10 px-4 pb-6 pt-4 sm:px-6 lg:px-8 lg:pb-8 lg:pt-5">
        <div className="mx-auto w-full max-w-[1600px]">
          <div className="flex flex-col gap-6">
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {kpiCards.map((card) => (
            <StatCard key={card.title} {...card} isDark={isDark} />
          ))}
        </section>

        <DashboardSection
          isDark={isDark}
          title="Revenue Trend"
          description="All figures include VAT"
          action={
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                className="rounded-full px-3 py-1 text-white hover:opacity-100"
                style={{ backgroundColor: primary }}
              >
                Physical Retail
              </Badge>
              <Badge
                variant="secondary"
                className={cn(
                  "rounded-full px-3 py-1",
                  isDark && "bg-slate-800 text-slate-200"
                )}
              >
                Online Retail
              </Badge>
              <Badge
                variant="secondary"
                className={cn(
                  "rounded-full px-3 py-1",
                  isDark && "bg-slate-800 text-slate-200"
                )}
              >
                Media
              </Badge>
            </div>
          }
        >
          <div className="h-[360px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={revenueTrend}
                margin={{ left: 4, right: 4, top: 8, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={primary} stopOpacity={0.28} />
                    <stop offset="100%" stopColor={primary} stopOpacity={0.03} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  vertical={false}
                  stroke={chartGridStroke}
                  strokeDasharray="3 3"
                />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  fontSize={12}
                  stroke={axisStroke}
                />
                <YAxis
                  tickLine={false}
                  axisLine={false}
                  fontSize={12}
                  stroke={axisStroke}
                />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="physical"
                  stroke={primary}
                  fill="url(#revenueFill)"
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </DashboardSection>

        <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
          <DashboardSection
            isDark={isDark}
            title="Venue Performance"
            description="Revenue and units by venue"
          >
            <Table>
              <TableHeader>
                <TableRow className={cn(isDark && "border-slate-800")}>
                  <TableHead className={cn(isDark && "text-slate-300")}>
                    Venue
                  </TableHead>
                  <TableHead className={cn(isDark && "text-slate-300")}>
                    Physical Retail
                  </TableHead>
                  <TableHead className={cn(isDark && "text-slate-300")}>
                    Online Retail
                  </TableHead>
                  <TableHead className={cn(isDark && "text-slate-300")}>
                    Media
                  </TableHead>
                  <TableHead className={cn(isDark && "text-slate-300")}>
                    Total Revenue
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {venueRows.map((row) => (
                  <TableRow
                    key={row.venue}
                    className={cn(isDark && "border-slate-800")}
                  >
                    <TableCell
                      className={cn("font-medium", isDark && "text-slate-100")}
                    >
                      {row.venue}
                    </TableCell>
                    <TableCell>
                      <div
                        className={cn(
                          "font-medium",
                          isDark && "text-slate-100"
                        )}
                      >
                        {currency(row.physical)}
                      </div>
                      <div
                        className={cn(
                          "text-xs text-slate-500",
                          isDark && "text-slate-400"
                        )}
                      >
                        {row.units} units
                      </div>
                      <div
                        className={cn(
                          "text-xs font-medium",
                          percentColor(row.change)
                        )}
                      >
                        {row.change > 0 ? "+" : ""}
                        {row.change}%
                      </div>
                    </TableCell>
                    <TableCell className={cn(isDark && "text-slate-200")}>
                      {currency(row.online)}
                    </TableCell>
                    <TableCell className={cn(isDark && "text-slate-200")}>
                      {row.media === 0 ? "-" : currency(row.media)}
                    </TableCell>
                    <TableCell
                      className={cn("font-semibold", isDark && "text-slate-100")}
                    >
                      {currency(row.total)}
                    </TableCell>
                  </TableRow>
                ))}
                <TableRow className={cn(isDark && "border-slate-800")}>
                  <TableCell
                    className={cn("font-semibold", isDark && "text-slate-100")}
                  >
                    TOTAL
                  </TableCell>
                  <TableCell>
                    <div
                      className={cn("font-semibold", isDark && "text-slate-100")}
                    >
                      £9,195.97
                    </div>
                    <div
                      className={cn(
                        "text-xs text-slate-500",
                        isDark && "text-slate-400"
                      )}
                    >
                      3,695 units
                    </div>
                    <div className="text-xs font-medium text-emerald-600">
                      +5.4%
                    </div>
                  </TableCell>
                  <TableCell
                    className={cn("font-semibold", isDark && "text-slate-100")}
                  >
                    £0.00
                  </TableCell>
                  <TableCell
                    className={cn("font-semibold", isDark && "text-slate-100")}
                  >
                    -
                  </TableCell>
                  <TableCell
                    className={cn("font-semibold", isDark && "text-slate-100")}
                  >
                    £9,195.97
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </DashboardSection>

          <DashboardSection
            isDark={isDark}
            title="Venue Trend Comparison"
            description="Selected venues over time"
            action={
              <div className="flex items-center gap-2">
                <Badge
                  className="rounded-full px-3 py-1 text-white hover:opacity-100"
                  style={{ backgroundColor: primary }}
                >
                  Physical Retail
                </Badge>
              </div>
            }
          >
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={venueTrend}>
                  <CartesianGrid
                    vertical={false}
                    stroke={chartGridStroke}
                    strokeDasharray="3 3"
                  />
                  <XAxis
                    dataKey="date"
                    tickLine={false}
                    axisLine={false}
                    fontSize={12}
                    stroke={axisStroke}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    fontSize={12}
                    stroke={axisStroke}
                  />
                  <Tooltip />
                  <Line type="monotone" dataKey="swadlincote" stroke="#183EF6" strokeWidth={2.5} dot={false} />
                  <Line type="monotone" dataKey="wadebridge" stroke="#5E7CFF" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="chancery" stroke="#8AA0FF" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="ilkeston" stroke="#A9B8FF" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="wellington" stroke="#C2CDFF" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="oakwood" stroke="#D8E0FF" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </DashboardSection>
        </div>

        <DashboardSection
          isDark={isDark}
          title="Physical Retail"
          description="Primary retail performance"
          action={<FilterSelect value="Daily" isDark={isDark} />}
        >
          <div className="grid gap-6 xl:grid-cols-[280px_1fr]">
            <div className="grid gap-4">
              <StatCard
                title="Total Revenue"
                value="£9,195.97"
                sub="vs previous period"
                delta="+5.36%"
                icon={TrendingUp}
                isDark={isDark}
              />
              <StatCard
                title="Total Units"
                value="3,695"
                sub="vs previous period"
                delta="+2.21%"
                icon={Package}
                isDark={isDark}
              />
            </div>
            <Card
              className={cn(
                "rounded-[24px] shadow-none backdrop-blur-xl",
                isDark
                  ? "border-slate-800/40 bg-slate-950/34"
                  : "border-slate-200/80 bg-slate-50/40"
              )}
            >
              <CardHeader className="pb-3">
                <CardTitle
                  className={cn(
                    "text-sm font-semibold",
                    isDark && "text-slate-100"
                  )}
                >
                  Revenue Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[260px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={bars}>
                      <CartesianGrid
                        vertical={false}
                        stroke={chartGridStroke}
                        strokeDasharray="3 3"
                      />
                      <XAxis
                        dataKey="date"
                        tickLine={false}
                        axisLine={false}
                        fontSize={12}
                        stroke={axisStroke}
                      />
                      <YAxis
                        tickLine={false}
                        axisLine={false}
                        fontSize={12}
                        stroke={axisStroke}
                      />
                      <Tooltip />
                      <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                        {bars.map((_, index) => (
                          <Cell
                            key={index}
                            fill={index % 2 === 0 ? "#183EF6" : "#5E7CFF"}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </DashboardSection>

        <DashboardSection
          isDark={isDark}
          title="Revenue Heatmap"
          description="Hourly activity by weekday"
        >
          <div className="overflow-x-auto">
            <div className="min-w-[980px]">
              <div
                className={cn(
                  "grid grid-cols-[72px_repeat(24,minmax(0,1fr))] gap-1 text-xs",
                  isDark ? "text-slate-400" : "text-slate-500"
                )}
              >
                <div />
                {heatmapHours.map((hour) => (
                  <div key={hour} className="pb-2 text-center">
                    {hour}
                  </div>
                ))}
                {heatmapDays.map((day, rowIndex) => (
                  <React.Fragment key={day}>
                    <div
                      className={cn(
                        "flex items-center pr-2 text-sm font-medium",
                        isDark ? "text-slate-300" : "text-slate-600"
                      )}
                    >
                      {day}
                    </div>
                    {heatmapValues[rowIndex].map((value, colIndex) => (
                      <div
                        key={`${day}-${colIndex}`}
                        className={cn(
                          "h-9 rounded-md border border-white/40",
                          isDark && "border-slate-900",
                          gradientByIntensity(value)
                        )}
                        title={`${day} ${heatmapHours[colIndex]}:00 • ${value}`}
                      />
                    ))}
                  </React.Fragment>
                ))}
              </div>
              <div
                className={cn(
                  "mt-4 flex items-center justify-end gap-3 text-xs",
                  isDark ? "text-slate-400" : "text-slate-500"
                )}
              >
                <span>Low</span>
                <div className="h-2 w-36 rounded-full bg-gradient-to-r from-yellow-100 via-amber-300 to-red-500" />
                <span>High</span>
              </div>
            </div>
          </div>
        </DashboardSection>

        <DashboardSection
          isDark={isDark}
          title="Leaderboards"
          description="Top-performing entities across the network"
        >
          <Tabs defaultValue="devices" className="w-full">
            <TabsList
              className={cn(
                "mb-6 rounded-full p-1",
                isDark ? "bg-slate-800" : "bg-slate-100"
              )}
            >
              <TabsTrigger
                value="devices"
                className={cn(
                  "rounded-full",
                  isDark &&
                    "data-[state=active]:bg-slate-700 data-[state=active]:text-slate-50"
                )}
              >
                Top Devices
              </TabsTrigger>
              <TabsTrigger
                value="products"
                className={cn(
                  "rounded-full",
                  isDark &&
                    "data-[state=active]:bg-slate-700 data-[state=active]:text-slate-50"
                )}
              >
                Top Products
              </TabsTrigger>
              <TabsTrigger
                value="venues"
                className={cn(
                  "rounded-full",
                  isDark &&
                    "data-[state=active]:bg-slate-700 data-[state=active]:text-slate-50"
                )}
              >
                Top Venues
              </TabsTrigger>
              <TabsTrigger
                value="categories"
                className={cn(
                  "rounded-full",
                  isDark &&
                    "data-[state=active]:bg-slate-700 data-[state=active]:text-slate-50"
                )}
              >
                Top Categories
              </TabsTrigger>
            </TabsList>
            <TabsContent value="devices">
              <ProgressList items={leaderboards.devices} isDark={isDark} />
            </TabsContent>
            <TabsContent value="products">
              <ProgressList items={leaderboards.products} isDark={isDark} />
            </TabsContent>
            <TabsContent value="venues">
              <ProgressList items={leaderboards.venues} isDark={isDark} />
            </TabsContent>
            <TabsContent value="categories">
              <ProgressList items={leaderboards.categories} isDark={isDark} />
            </TabsContent>
          </Tabs>
        </DashboardSection>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {quickInsights.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.title}
                className={cn(
                  "rounded-[28px] shadow-sm backdrop-blur-xl",
                  isDark
                    ? "border-slate-800/50 bg-slate-950/50"
                    : "border-slate-200/80 bg-white"
                )}
              >
                <CardHeader className="pb-3">
                  <CardDescription
                    className={cn(
                      "flex items-center gap-2 text-sm",
                      isDark ? "text-slate-300" : "text-slate-600"
                    )}
                  >
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-full"
                      style={{ backgroundColor: softPrimary }}
                    >
                      <Icon className="h-4 w-4" style={{ color: primary }} />
                    </span>
                    {item.title}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div
                    className={cn(
                      "text-base font-semibold tracking-tight",
                      isDark ? "text-slate-100" : "text-slate-950"
                    )}
                  >
                    {item.value}
                  </div>
                  <div
                    className={cn(
                      "mt-1 text-sm",
                      isDark ? "text-slate-400" : "text-slate-500"
                    )}
                  >
                    {item.sub}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </section>
          </div>
        </div>
      </div>
    </>
  );
}
