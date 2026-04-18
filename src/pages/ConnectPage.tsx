import React from "react";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Expand,
  Gauge,
  Lock,
  MapPin as MapPinIcon,
  Minus,
  Monitor,
  Plus,
  PoundSterling,
  Repeat,
  Sparkles,
  TrendingUp,
  Trophy,
  Users,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { PRIMARY, SOFT_PRIMARY } from "@/components/layout/TopNav";

import {
  CATEGORIES,
  CATEGORY_TO_VENUE_TYPES,
  MAIN_EXPOSURE_IDS,
  MAP_PINS,
  OBJECTIVES,
  OPERATOR_INSIGHTS,
  OPERATORS,
  PACKAGES,
  VENUE_TO_OPERATOR,
  VENUE_TYPES,
  currency,
  formatImpressions,
  totalDevicesFor,
  totalImpressionsFor,
  type ObjectiveId,
  type Operator,
  type OperatorId,
  type PackageId,
  type VenueTypeId,
} from "./connect/data";
import { ConnectMap, type SkuDistribution } from "./connect/ConnectMap";
import { ConnectFooter } from "./connect/ConnectFooter";
import { Stepper, type StepId } from "./connect/Stepper";

const SIDEBAR_STEPS: StepId[] = [
  "objective",
  "categories",
  "tenders",
  "exposures",
];

function skuKey(categoryId: string, index: number) {
  return `${categoryId}::${index}`;
}

type ExposureSelections = Record<string, Set<VenueTypeId>>;

function defaultExposuresForCategory(_categoryId: string): Set<VenueTypeId> {
  return new Set();
}

function isExposureEligible(categoryId: string, venueTypeId: VenueTypeId) {
  return (CATEGORY_TO_VENUE_TYPES[categoryId] ?? []).includes(venueTypeId);
}

/**
 * True if the category can actually be distributed to at least one of the
 * given tenders — i.e. there's at least one MAIN exposure device (Bevmax,
 * Merchant, Europa, …) that both belongs to a selected tender and is
 * eligible for the category.
 */
function categoryHasAvailableExposure(
  categoryId: string,
  selectedTenders: Set<OperatorId>
) {
  if (selectedTenders.size === 0) return true;
  return MAIN_EXPOSURE_IDS.some(
    (vt) =>
      isExposureEligible(categoryId, vt) &&
      selectedTenders.has(VENUE_TO_OPERATOR[vt])
  );
}

function cardSurface(isDark: boolean) {
  return isDark
    ? "border-slate-800/50 bg-slate-950/50"
    : "border-slate-200/80 bg-white";
}

function mutedText(isDark: boolean) {
  return isDark ? "text-slate-400" : "text-slate-500";
}

function strongText(isDark: boolean) {
  return isDark ? "text-slate-100" : "text-slate-950";
}

// --- Sidebar shell shared by steps 1-3 -------------------------------------

function MapBackdrop({
  isDark,
  activeVenueTypes,
  skuDistribution,
}: {
  isDark: boolean;
  activeVenueTypes?: ReadonlySet<VenueTypeId>;
  skuDistribution?: SkuDistribution;
}) {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0"
    >
      <div className="pointer-events-auto h-full w-full">
        <ConnectMap
          pins={MAP_PINS}
          isDark={isDark}
          bare
          activeVenueTypes={activeVenueTypes}
          skuDistribution={skuDistribution}
        />
      </div>
    </div>
  );
}

interface WizardSidebarProps {
  isDark: boolean;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  stepper: React.ReactNode;
  afterHeader?: React.ReactNode;
  children: React.ReactNode;
  /** Optional sticky block rendered between the scrollable body and the
   *  footer (e.g. reach metrics). When provided, the body gets a bottom
   *  fade so it's obvious there's more content to scroll. */
  stickyBottom?: React.ReactNode;
  footer: React.ReactNode;
}

function WizardSidebar({
  isDark,
  title,
  subtitle,
  stepper,
  afterHeader,
  children,
  stickyBottom,
  footer,
}: WizardSidebarProps) {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-[108px] bottom-4 z-30 px-4 sm:px-6 lg:px-8">
      <div className="relative mx-auto h-full w-full max-w-[1600px]">
        <aside
          className={cn(
            "connect-rise pointer-events-auto absolute inset-y-0 left-0 flex w-[420px] max-w-full flex-col overflow-hidden rounded-[28px] border shadow-xl backdrop-blur-xl",
            isDark
              ? "border-slate-800/80 bg-slate-950/80"
              : "border-slate-200/80 bg-white/90"
          )}
        >
      <div className="shrink-0 px-5 pt-5">
        <div className={cn("text-[24px] font-semibold leading-tight tracking-tight", strongText(isDark))}>
          {title}
        </div>
        {subtitle ? (
          <div className={cn("mt-1 text-xs leading-snug", mutedText(isDark))}>
            {subtitle}
          </div>
        ) : null}
        <div className="hide-scrollbar mt-4 flex overflow-x-auto">{stepper}</div>
        {afterHeader ? <div className="mt-4">{afterHeader}</div> : null}
      </div>

      <div
        className={cn(
          "mx-5 my-4 h-px shrink-0",
          isDark ? "bg-slate-800" : "bg-slate-200/80"
        )}
      />

      <div className="relative min-h-0 flex-1">
        <div className="hide-scrollbar h-full overflow-y-auto px-5 pb-5 pt-1">
          {children}
        </div>
        {stickyBottom ? (
          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-x-0 bottom-0 h-8",
              isDark
                ? "bg-gradient-to-t from-slate-950/90 to-transparent"
                : "bg-gradient-to-t from-white/95 to-transparent"
            )}
          />
        ) : null}
      </div>

      {stickyBottom ? (
        <div
          className={cn(
            "shrink-0 border-t px-5 py-3",
            isDark
              ? "border-slate-800/80 bg-slate-950/60"
              : "border-slate-200/80 bg-white/80"
          )}
        >
          {stickyBottom}
        </div>
      ) : null}

      <div
        className={cn(
          "shrink-0 border-t px-4 py-3",
          isDark
            ? "border-slate-800/80 bg-slate-950/60"
            : "border-slate-200/80 bg-white/70"
        )}
      >
        {footer}
      </div>
        </aside>
      </div>
    </div>
  );
}

function SidebarFooter({
  isDark,
  back,
  next,
}: {
  isDark: boolean;
  back: { onClick: () => void; label?: string } | null;
  next:
    | {
        onClick: () => void;
        label?: string;
        disabled?: boolean;
        /** Looks disabled but still calls `onClick` so the handler can surface
         *  validation feedback (e.g. highlighting incomplete rows). */
        invalid?: boolean;
        icon?: React.ReactNode;
      }
    | null;
}) {
  return (
    <div className="flex items-center gap-2">
      {back ? (
        <Button
          variant="ghost"
          onClick={back.onClick}
          className={cn(
            "h-10 rounded-full px-4",
            isDark ? "text-slate-200" : "text-slate-700"
          )}
        >
          <ArrowLeft className="mr-1.5 h-4 w-4" />
          {back.label ?? "Back"}
        </Button>
      ) : (
        <div />
      )}
      {next ? (
        <Button
          onClick={next.onClick}
          disabled={next.disabled}
          aria-disabled={next.invalid ? true : undefined}
          className={cn(
            "ml-auto h-10 rounded-full px-5 font-semibold text-white",
            next.invalid ? "opacity-50" : "hover:opacity-90"
          )}
          style={{ backgroundColor: PRIMARY }}
        >
          {next.label ?? "Continue"}
          <span className="ml-1.5 inline-flex items-center">
            {next.icon ?? <ArrowRight className="h-4 w-4" />}
          </span>
        </Button>
      ) : null}
    </div>
  );
}

// --- Step 1 (Objective) — sidebar version ----------------------------------

function ObjectiveSidebar({
  isDark,
  value,
  onChange,
}: {
  isDark: boolean;
  value: ObjectiveId | null;
  onChange: (id: ObjectiveId) => void;
}) {
  return (
    <div className="flex flex-col gap-2.5">
      {OBJECTIVES.map((obj, index) => {
        const Icon = obj.icon;
        const selected = value === obj.id;
        const disabled = obj.disabled;
        return (
          <button
            key={obj.id}
            type="button"
            disabled={disabled}
            onClick={() => !disabled && onChange(obj.id)}
            className={cn(
              "connect-rise relative flex items-start gap-3 rounded-2xl border p-3.5 text-left transition-all",
              isDark
                ? "border-slate-800 bg-slate-950/40"
                : "border-slate-200 bg-white/70",
              !disabled && !selected &&
                "hover:-translate-y-[1px] hover:border-slate-300 hover:shadow-sm",
              disabled && "cursor-not-allowed opacity-70"
            )}
            style={{
              animationDelay: `${80 + index * 60}ms`,
              ...(selected
                ? { borderColor: PRIMARY, boxShadow: `0 0 0 1px ${PRIMARY}` }
                : {}),
            }}
          >
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
              style={{ backgroundColor: SOFT_PRIMARY, color: PRIMARY }}
            >
              <Icon className="h-5 w-5" />
            </span>
            <div className="min-w-0 flex-1">
              <div className={cn("text-sm font-semibold", strongText(isDark))}>
                {obj.title}
              </div>
              <div
                className={cn(
                  "mt-0.5 text-[12px] leading-snug",
                  mutedText(isDark)
                )}
              >
                {obj.description}
              </div>
            </div>
            {disabled ? (
              <Badge
                variant="secondary"
                className={cn(
                  "shrink-0 rounded-full text-[10px]",
                  isDark
                    ? "bg-slate-800 text-slate-400"
                    : "bg-slate-100 text-slate-500"
                )}
              >
                <Lock className="mr-1 h-3 w-3" /> Soon
              </Badge>
            ) : selected ? (
              <span
                className="connect-pop flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
                style={{ backgroundColor: PRIMARY }}
              >
                <Check className="h-3 w-3" />
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

// --- Step 2 (Categories) — sidebar version ---------------------------------

const MAX_SKUS_PER_CATEGORY = 5;

function SkuStepper({
  value,
  onChange,
  isDark,
  max = MAX_SKUS_PER_CATEGORY,
  disabled = false,
}: {
  value: number;
  onChange: (value: number) => void;
  isDark: boolean;
  max?: number;
  disabled?: boolean;
}) {
  const atMax = value >= max;
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-1 py-1 transition-opacity",
        isDark ? "border-slate-700 bg-slate-900" : "border-slate-200 bg-white",
        disabled && "opacity-50"
      )}
      onClick={(event) => event.stopPropagation()}
    >
      <button
        type="button"
        className={cn(
          "flex h-6 w-6 items-center justify-center rounded-full transition-colors disabled:opacity-40",
          isDark
            ? "hover:bg-slate-800 text-slate-200"
            : "hover:bg-slate-100 text-slate-700"
        )}
        onClick={() => !disabled && onChange(Math.max(0, value - 1))}
        disabled={disabled || value <= 0}
      >
        <Minus className="h-3 w-3" />
      </button>
      {atMax ? (
        <span
          className={cn(
            "rounded-full px-2 text-[10px] font-bold uppercase tracking-wide",
            isDark
              ? "bg-slate-700 text-slate-200"
              : "bg-slate-200 text-slate-600"
          )}
          title={`Max ${max} SKUs`}
        >
          Max
        </span>
      ) : (
        <span
          className={cn(
            "min-w-[1.25rem] text-center text-xs font-semibold tabular-nums",
            strongText(isDark)
          )}
        >
          {value}
        </span>
      )}
      <button
        type="button"
        aria-label={atMax ? `Max ${max} SKUs` : "Add SKU"}
        title={atMax ? `Max ${max} SKUs` : undefined}
        className={cn(
          "flex h-6 w-6 items-center justify-center rounded-full text-white transition-opacity",
          atMax && "cursor-not-allowed",
          disabled && "cursor-not-allowed opacity-40"
        )}
        style={{
          backgroundColor: atMax
            ? isDark
              ? "#475569"
              : "#CBD5E1"
            : PRIMARY,
        }}
        onClick={() => !atMax && !disabled && onChange(value + 1)}
        disabled={atMax || disabled}
      >
        <Plus className="h-3 w-3" />
      </button>
    </div>
  );
}

function CategorySidebar({
  isDark,
  skus,
  onChange,
  selectedTenders,
}: {
  isDark: boolean;
  skus: Record<string, number>;
  onChange: (id: string, value: number) => void;
  selectedTenders: Set<OperatorId>;
}) {
  // A category is only available if the selected tender(s) can actually
  // distribute it to at least one eligible main-exposure device.
  const availableCategories = React.useMemo(
    () =>
      CATEGORIES.filter((cat) =>
        categoryHasAvailableExposure(cat.id, selectedTenders)
      ),
    [selectedTenders]
  );

  return (
    <div className="flex flex-col gap-1.5">
      {availableCategories.map((cat, index) => {
        const count = skus[cat.id] ?? 0;
        const active = count > 0;
        const atMax = count >= MAX_SKUS_PER_CATEGORY;
        const Icon = cat.icon;
        return (
          <div
            key={cat.id}
            role="button"
            tabIndex={0}
            onClick={() => {
              if (atMax) return;
              onChange(cat.id, count + 1);
            }}
            onKeyDown={(event) => {
              if (atMax) return;
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onChange(cat.id, count + 1);
              }
            }}
            className={cn(
              "connect-rise flex items-center gap-2.5 rounded-xl border px-2.5 py-1.5 transition-all",
              atMax ? "cursor-default" : "cursor-pointer",
              isDark
                ? "border-slate-800 bg-slate-950/40 hover:border-slate-700"
                : "border-slate-200 bg-white/70 hover:border-slate-300",
              active && "shadow-[0_8px_18px_-14px_rgba(24,62,246,0.45)]"
            )}
            style={{
              animationDelay: `${40 + index * 20}ms`,
              ...(active ? { borderColor: PRIMARY } : {}),
            }}
          >
            <span
              aria-hidden
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
              style={{
                backgroundColor: `${cat.tint}1A`,
                color: cat.tint,
              }}
            >
              <Icon className="h-4 w-4" strokeWidth={1.8} />
            </span>
            <div
              className={cn(
                "min-w-0 flex-1 truncate text-[13px] font-semibold leading-tight",
                strongText(isDark)
              )}
            >
              {cat.name}
            </div>
            <SkuStepper
              value={count}
              onChange={(v) => onChange(cat.id, v)}
              isDark={isDark}
            />
          </div>
        );
      })}
    </div>
  );
}

// --- Step 2.5 (Tenders) — sidebar version ----------------------------------

function TenderSidebar({
  isDark,
  selected,
  onToggle,
}: {
  isDark: boolean;
  selected: Set<OperatorId>;
  onToggle: (id: OperatorId) => void;
}) {
  return (
    <div className="flex flex-col gap-2.5">
      {OPERATORS.map((op, index) => {
        const isActive = selected.has(op.id);
        const disabled = op.comingSoon;
        return (
          <button
            key={op.id}
            type="button"
            disabled={disabled}
            onClick={() => !disabled && onToggle(op.id)}
            className={cn(
              "connect-rise group relative flex items-start gap-3 rounded-2xl border p-3.5 text-left transition-all",
              isDark
                ? "border-slate-800 bg-slate-950/40"
                : "border-slate-200 bg-white/70",
              !disabled && !isActive &&
                "hover:-translate-y-[1px] hover:border-slate-300 hover:shadow-sm",
              disabled && "cursor-not-allowed opacity-80"
            )}
            style={{
              animationDelay: `${80 + index * 70}ms`,
              ...(isActive
                ? { borderColor: PRIMARY, boxShadow: `0 0 0 1px ${PRIMARY}` }
                : {}),
            }}
          >
            <span
              className={cn(
                "relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border",
                isDark
                  ? "border-slate-800 bg-slate-900"
                  : "border-slate-200 bg-white"
              )}
            >
              <img
                src={op.logo}
                alt={`${op.shortName} logo`}
                className="h-8 w-8 object-contain"
                draggable={false}
              />
            </span>

            <div className="relative min-w-0 flex-1">
              <div className="flex items-start gap-2">
                <div className="min-w-0 flex-1">
                  <div
                    className={cn(
                      "truncate text-sm font-semibold",
                      strongText(isDark)
                    )}
                  >
                    {op.shortName}
                  </div>
                  <div
                    className={cn(
                      "mt-0.5 text-[12px] leading-snug",
                      mutedText(isDark)
                    )}
                  >
                    {op.tagline}
                  </div>
                </div>
                {disabled ? (
                  <Badge
                    variant="secondary"
                    className={cn(
                      "shrink-0 rounded-full text-[10px]",
                      isDark
                        ? "bg-slate-800 text-slate-400"
                        : "bg-slate-100 text-slate-500"
                    )}
                  >
                    <Lock className="mr-1 h-3 w-3" /> Coming soon
                  </Badge>
                ) : isActive ? (
                  <span
                    className="connect-pop flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white shadow-sm"
                    style={{ backgroundColor: PRIMARY }}
                  >
                    <Check className="h-3 w-3" />
                  </span>
                ) : null}
              </div>

              {!disabled ? (
                <div
                  className={cn(
                    "mt-2 flex items-center gap-3 text-[11px]",
                    mutedText(isDark)
                  )}
                >
                  <span className="tabular-nums">
                    {op.venueTypes
                      .reduce((acc, vt) => acc + totalDevicesFor(vt), 0)
                      .toLocaleString()}{" "}
                    devices
                  </span>
                  <span aria-hidden>·</span>
                  <span className="tabular-nums">
                    {formatImpressions(
                      op.venueTypes.reduce(
                        (acc, vt) => acc + totalImpressionsFor(vt),
                        0
                      )
                    )}{" "}
                    imp / mo
                  </span>
                </div>
              ) : null}
            </div>
          </button>
        );
      })}
    </div>
  );
}

function SelectedTenderTile({
  isDark,
  operator,
}: {
  isDark: boolean;
  operator: Operator;
}) {
  const devices = operator.venueTypes.reduce(
    (acc, vt) => acc + totalDevicesFor(vt),
    0
  );
  const impressions = operator.venueTypes.reduce(
    (acc, vt) => acc + totalImpressionsFor(vt),
    0
  );
  return (
    <div
      className={cn(
        "relative flex items-center gap-3 rounded-2xl border p-3",
        isDark
          ? "border-slate-800/60 bg-slate-900/50"
          : "border-slate-200/80 bg-slate-100/80"
      )}
    >
      <span
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border",
          isDark ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
        )}
      >
        <img
          src={operator.logo}
          alt={`${operator.shortName} logo`}
          className="h-6 w-6 object-contain"
          draggable={false}
        />
      </span>
      <div className="min-w-0 flex-1">
        <div
          className={cn(
            "truncate text-sm font-semibold",
            strongText(isDark)
          )}
        >
          {operator.shortName}
        </div>
        <div
          className={cn(
            "mt-0.5 flex items-center gap-2 text-[11px]",
            mutedText(isDark)
          )}
        >
          <span className="tabular-nums">
            {devices.toLocaleString()} devices
          </span>
          <span aria-hidden>·</span>
          <span className="tabular-nums">
            {formatImpressions(impressions)} imp / mo
          </span>
        </div>
      </div>
    </div>
  );
}

function ReachInsightsModal({
  open,
  onClose,
  isDark,
  operator,
  skus,
  exposureSelections,
}: {
  open: boolean;
  onClose: () => void;
  isDark: boolean;
  operator: Operator;
  skus: Record<string, number>;
  exposureSelections: ExposureSelections;
}) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const insights = React.useMemo(() => {
    // Active venue types for this tender with at least one SKU routed.
    const routedVenueTypes = new Set<VenueTypeId>();
    Object.entries(exposureSelections).forEach(([catId, set]) => {
      const count = skus[catId] ?? 0;
      if (count <= 0) return;
      set.forEach((vt) => {
        if (VENUE_TO_OPERATOR[vt] === operator.id) {
          routedVenueTypes.add(vt);
        }
      });
    });

    const tenderVenueTypes = operator.venueTypes.filter((vt) =>
      MAIN_EXPOSURE_IDS.includes(vt)
    );
    const tenderPins = MAP_PINS.filter((p) => p.operator === operator.id);

    // SKUs routed per venue type (for this operator).
    const skusByVt: Record<string, number> = {};
    const categoriesByVt: Record<
      string,
      { id: string; name: string; tint: string; count: number }[]
    > = {};
    Object.entries(exposureSelections).forEach(([catId, set]) => {
      const count = skus[catId] ?? 0;
      if (count <= 0) return;
      const cat = CATEGORIES.find((c) => c.id === catId);
      if (!cat) return;
      set.forEach((vt) => {
        if (VENUE_TO_OPERATOR[vt] !== operator.id) return;
        skusByVt[vt] = (skusByVt[vt] ?? 0) + count;
        (categoriesByVt[vt] ||= []).push({
          id: cat.id,
          name: cat.name,
          tint: cat.tint,
          count,
        });
      });
    });

    // Top locations by SKU placements.
    const locationRows = tenderPins
      .map((p) => {
        let placements = 0;
        let deviceCount = 0;
        p.devices.forEach((d) => {
          deviceCount += d.count;
          placements += d.count * (skusByVt[d.venueTypeId] ?? 0);
        });
        return { id: p.id, label: p.label, placements, deviceCount };
      })
      .sort((a, b) => b.placements - a.placements);

    const locationsReached = locationRows.filter((r) => r.placements > 0)
      .length;
    const devicesReached = Array.from(routedVenueTypes).reduce(
      (acc, vt) => acc + totalDevicesFor(vt),
      0
    );
    const impressionsReached = Array.from(routedVenueTypes).reduce(
      (acc, vt) => acc + totalImpressionsFor(vt),
      0
    );
    const skuPlacements = locationRows.reduce(
      (acc, r) => acc + r.placements,
      0
    );

    const totalDevicesInEstate = tenderVenueTypes.reduce(
      (acc, vt) => acc + totalDevicesFor(vt),
      0
    );
    const estateCoverage =
      totalDevicesInEstate > 0
        ? Math.round((devicesReached / totalDevicesInEstate) * 100)
        : 0;

    // SKU mix across categories.
    const activeCategories = CATEGORIES.filter(
      (c) => (skus[c.id] ?? 0) > 0 && (exposureSelections[c.id]?.size ?? 0) > 0
    ).map((c) => ({
      id: c.id,
      name: c.name,
      tint: c.tint,
      count: skus[c.id] ?? 0,
    }));
    const totalSkus = activeCategories.reduce((acc, c) => acc + c.count, 0);

    // Device-type coverage
    const deviceRows = tenderVenueTypes.map((vt) => {
      const total = totalDevicesFor(vt);
      const reached = routedVenueTypes.has(vt) ? total : 0;
      return {
        id: vt,
        name: VENUE_TYPES[vt].name,
        reached,
        total,
      };
    });
    const maxDeviceTotal = deviceRows.reduce(
      (acc, r) => Math.max(acc, r.total),
      1
    );

    return {
      locationsReached,
      totalLocations: tenderPins.length,
      devicesReached,
      totalDevicesInEstate,
      impressionsReached,
      skuPlacements,
      estateCoverage,
      activeCategories,
      totalSkus,
      deviceRows,
      maxDeviceTotal,
      locationRows,
      categoriesByVt,
    };
  }, [operator, skus, exposureSelections]);

  const audience = OPERATOR_INSIGHTS[operator.id];

  if (!open) return null;

  const surfaceBg = isDark ? "bg-slate-950" : "bg-white";
  const subtleBg = isDark ? "bg-slate-900/50" : "bg-slate-50";
  const borderCol = isDark ? "border-slate-800" : "border-slate-200";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Reach insights"
      className="fixed inset-0 z-[60] flex items-center justify-center px-4 py-8"
      style={{ animation: "connect-fade-in 180ms ease-out both" }}
    >
      <div
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        className={cn(
          "relative z-10 flex max-h-full w-full max-w-[920px] flex-col overflow-hidden rounded-[28px] border shadow-2xl",
          borderCol,
          surfaceBg
        )}
        style={{
          animation:
            "connect-pop-in 260ms cubic-bezier(0.22, 1, 0.36, 1) both",
        }}
      >
        <div
          className={cn(
            "flex shrink-0 items-start gap-3 border-b px-6 py-5",
            borderCol
          )}
        >
          <span
            className={cn(
              "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border",
              isDark ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-white"
            )}
          >
            <img
              src={operator.logo}
              alt=""
              className="h-7 w-7 object-contain"
              draggable={false}
            />
          </span>
          <div className="min-w-0 flex-1">
            <div
              className={cn(
                "text-[11px] font-semibold uppercase tracking-[0.18em]",
                mutedText(isDark)
              )}
            >
              Reach insights
            </div>
            <div
              className={cn(
                "mt-1 text-lg font-semibold leading-tight",
                strongText(isDark)
              )}
            >
              {operator.name ?? operator.shortName}
            </div>
            <div
              className={cn(
                "mt-0.5 text-[12px] leading-snug",
                mutedText(isDark)
              )}
            >
              Based on your current SKU distribution across the estate.
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className={cn(
              "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors",
              isDark
                ? "text-slate-300 hover:bg-slate-800"
                : "text-slate-500 hover:bg-slate-100"
            )}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="hide-scrollbar min-h-0 flex-1 overflow-y-auto px-6 py-5">
          <div className="grid grid-cols-12 gap-2.5">
            <BentoTile className="col-span-6 sm:col-span-3" borderCol={borderCol} subtleBg={subtleBg}>
              <KpiBentoContent
                isDark={isDark}
                icon={<MapPinIcon className="h-4 w-4" />}
                label="Locations reached"
                value={insights.locationsReached.toLocaleString()}
                caption={`of ${insights.totalLocations.toLocaleString()}`}
              />
            </BentoTile>
            <BentoTile className="col-span-6 sm:col-span-3" borderCol={borderCol} subtleBg={subtleBg}>
              <KpiBentoContent
                isDark={isDark}
                icon={<Monitor className="h-4 w-4" />}
                label="Devices in campaign"
                value={insights.devicesReached.toLocaleString()}
                caption={`${insights.estateCoverage}% estate coverage`}
              />
            </BentoTile>
            <BentoTile className="col-span-6 sm:col-span-3" borderCol={borderCol} subtleBg={subtleBg}>
              <KpiBentoContent
                isDark={isDark}
                icon={<TrendingUp className="h-4 w-4" />}
                label="Impressions / mo"
                value={formatImpressions(insights.impressionsReached)}
                caption="tender-wide reach"
              />
            </BentoTile>
            <BentoTile className="col-span-6 sm:col-span-3" borderCol={borderCol} subtleBg={subtleBg}>
              <KpiBentoContent
                isDark={isDark}
                icon={<BarChart3 className="h-4 w-4" />}
                label="SKU placements"
                value={insights.skuPlacements.toLocaleString()}
                caption={`${insights.totalSkus} SKU${insights.totalSkus === 1 ? "" : "s"} declared`}
              />
            </BentoTile>

            {/* Audience demographics */}
            <BentoTile
              className="col-span-12 lg:col-span-8"
              borderCol={borderCol}
              subtleBg={subtleBg}
            >
              <BentoHeader
                isDark={isDark}
                eyebrow="Audience"
                title="Who you're reaching"
                trailing={
                  <span className={cn("text-xs", mutedText(isDark))}>
                    {operator.shortName} average
                  </span>
                }
              />
              <div className="mt-3 space-y-4">
                <GenderBar
                  isDark={isDark}
                  segments={audience.gender}
                />
                <AgeBars isDark={isDark} segments={audience.age} />
                <AffluenceRow isDark={isDark} segments={audience.affluence} />
              </div>
            </BentoTile>

            {/* Engagement / media KPIs stacked */}
            <div className="col-span-12 grid grid-cols-2 gap-2.5 lg:col-span-4 lg:grid-cols-1">
              <StatTile
                isDark={isDark}
                borderCol={borderCol}
                subtleBg={subtleBg}
                icon={<Users className="h-4 w-4" />}
                label="Monthly uniques"
                value={formatImpressions(audience.monthlyUniques)}
                caption="Estimated distinct visitors"
              />
              <StatTile
                isDark={isDark}
                borderCol={borderCol}
                subtleBg={subtleBg}
                icon={<Clock className="h-4 w-4" />}
                label="Average dwell"
                value={`${audience.avgDwellMinutes} min`}
                caption="Per visit on site"
              />
              {audience.visitsPerWeek !== undefined ? (
                <StatTile
                  isDark={isDark}
                  borderCol={borderCol}
                  subtleBg={subtleBg}
                  icon={<Repeat className="h-4 w-4" />}
                  label="Visit frequency"
                  value={`${audience.visitsPerWeek.toFixed(1)}×`}
                  caption="Visits / member / week"
                />
              ) : (
                <StatTile
                  isDark={isDark}
                  borderCol={borderCol}
                  subtleBg={subtleBg}
                  icon={<Sparkles className="h-4 w-4" />}
                  label="Travelling reach"
                  value="92%"
                  caption="Departing-pax share"
                />
              )}
              <StatTile
                isDark={isDark}
                borderCol={borderCol}
                subtleBg={subtleBg}
                icon={<PoundSterling className="h-4 w-4" />}
                label="Indicative CPM"
                value={`£${audience.estimatedCpm.toFixed(2)}`}
                caption="Per 1k impressions"
              />
            </div>

          </div>

          <p
            className={cn(
              "mt-5 text-[11px] leading-snug",
              mutedText(isDark)
            )}
          >
            Figures are modelled estimates and assume the{" "}
            <span className={cn("font-semibold", strongText(isDark))}>
              Accelerator
            </span>{" "}
            package is applied across all SKUs. Actual campaign performance
            may vary.
          </p>
        </div>
      </div>
    </div>
  );
}

function BentoTile({
  className,
  borderCol,
  subtleBg,
  children,
}: {
  className?: string;
  borderCol: string;
  subtleBg: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className={cn(
        "rounded-2xl border p-4 sm:p-5",
        borderCol,
        subtleBg,
        className
      )}
    >
      {children}
    </section>
  );
}

function BentoHeader({
  isDark,
  eyebrow,
  title,
  trailing,
}: {
  isDark: boolean;
  eyebrow: string;
  title: string;
  trailing?: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-2">
      <div className="min-w-0">
        <div
          className={cn(
            "text-[10px] font-semibold uppercase tracking-[0.18em]",
            mutedText(isDark)
          )}
        >
          {eyebrow}
        </div>
        <div
          className={cn(
            "mt-0.5 text-sm font-semibold",
            strongText(isDark)
          )}
        >
          {title}
        </div>
      </div>
      {trailing ? <div className="shrink-0">{trailing}</div> : null}
    </div>
  );
}

function KpiBentoContent({
  isDark,
  icon,
  label,
  value,
  caption,
}: {
  isDark: boolean;
  icon: React.ReactNode;
  label: string;
  value: string;
  caption?: string;
}) {
  return (
    <>
      <div
        className={cn(
          "flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em]",
          mutedText(isDark)
        )}
      >
        <span
          className={cn(
            "flex h-5 w-5 items-center justify-center rounded-md",
            isDark ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-600"
          )}
        >
          {icon}
        </span>
        {label}
      </div>
      <div
        className={cn(
          "mt-1.5 text-xl font-semibold tabular-nums leading-tight",
          strongText(isDark)
        )}
      >
        {value}
      </div>
      {caption ? (
        <div className={cn("mt-0.5 text-[11px]", mutedText(isDark))}>
          {caption}
        </div>
      ) : null}
    </>
  );
}

function StatTile({
  isDark,
  borderCol,
  subtleBg,
  icon,
  label,
  value,
  caption,
}: {
  isDark: boolean;
  borderCol: string;
  subtleBg: string;
  icon: React.ReactNode;
  label: string;
  value: string;
  caption?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-1 rounded-2xl border p-3",
        borderCol,
        subtleBg
      )}
    >
      <div
        className={cn(
          "flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em]",
          mutedText(isDark)
        )}
      >
        <span
          className={cn(
            "flex h-5 w-5 items-center justify-center rounded-md",
            isDark ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-600"
          )}
        >
          {icon}
        </span>
        {label}
      </div>
      <div
        className={cn(
          "text-base font-semibold tabular-nums leading-tight",
          strongText(isDark)
        )}
      >
        {value}
      </div>
      {caption ? (
        <div className={cn("text-[10.5px] leading-tight", mutedText(isDark))}>
          {caption}
        </div>
      ) : null}
    </div>
  );
}

function GenderBar({
  isDark,
  segments,
}: {
  isDark: boolean;
  segments: { label: string; value: number; color?: string }[];
}) {
  const [entered, setEntered] = React.useState(false);
  React.useEffect(() => {
    const t = window.setTimeout(() => setEntered(true), 80);
    return () => window.clearTimeout(t);
  }, []);
  return (
    <div>
      <div
        className={cn(
          "flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.18em]",
          mutedText(isDark)
        )}
      >
        <span>Gender</span>
        <span className={cn(mutedText(isDark))}>Share of audience</span>
      </div>
      <div
        className={cn(
          "mt-2 flex h-3 w-full overflow-hidden rounded-full",
          isDark ? "bg-slate-800" : "bg-slate-200/70"
        )}
      >
        {segments.map((s, i) => (
          <div
            key={s.label}
            className="h-full"
            style={{
              width: entered ? `${s.value}%` : "0%",
              backgroundColor: s.color ?? PRIMARY,
              transition:
                "width 700ms cubic-bezier(0.22, 1, 0.36, 1)",
              transitionDelay: `${i * 80}ms`,
            }}
          />
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
        {segments.map((s) => (
          <div
            key={s.label}
            className="flex items-center gap-1.5 text-[11px]"
          >
            <span
              aria-hidden
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: s.color ?? PRIMARY }}
            />
            <span className={cn(strongText(isDark), "font-medium")}>
              {s.label}
            </span>
            <span className={cn(mutedText(isDark), "tabular-nums")}>
              {s.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function AgeBars({
  isDark,
  segments,
}: {
  isDark: boolean;
  segments: { label: string; value: number }[];
}) {
  const [entered, setEntered] = React.useState(false);
  React.useEffect(() => {
    const t = window.setTimeout(() => setEntered(true), 120);
    return () => window.clearTimeout(t);
  }, []);
  const max = Math.max(...segments.map((s) => s.value), 1);
  const peakIdx = segments.reduce(
    (best, s, i) => (s.value > segments[best].value ? i : best),
    0
  );
  const BAR_AREA_H = 96; // px of usable height for the bar itself
  return (
    <div>
      <div
        className={cn(
          "flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.18em]",
          mutedText(isDark)
        )}
      >
        <span>Age</span>
        <span>% of audience</span>
      </div>
      <div
        className="mt-3 flex items-end gap-2"
        style={{ height: BAR_AREA_H + 32 }}
      >
        {segments.map((s, i) => {
          const h = (s.value / max) * BAR_AREA_H;
          const isPeak = i === peakIdx;
          return (
            <div
              key={s.label}
              className="relative flex flex-1 flex-col items-center"
            >
              {/* value label floating above bar */}
              <div
                className={cn(
                  "mb-1 text-[11px] font-semibold tabular-nums leading-none",
                  isPeak
                    ? "opacity-100"
                    : isDark
                      ? "text-slate-400"
                      : "text-slate-500"
                )}
                style={{
                  color: isPeak ? PRIMARY : undefined,
                  transition: "opacity 400ms ease-out",
                  transitionDelay: `${240 + i * 60}ms`,
                  opacity: entered ? 1 : 0,
                }}
              >
                {s.value}%
              </div>
              {/* bar */}
              <div
                className="relative w-full overflow-hidden rounded-[6px]"
                style={{
                  height: entered ? h : 0,
                  background: isPeak
                    ? `linear-gradient(180deg, ${PRIMARY} 0%, #5B7BFF 100%)`
                    : isDark
                      ? "linear-gradient(180deg, #334155 0%, #1E293B 100%)"
                      : "linear-gradient(180deg, #CBD5E1 0%, #E2E8F0 100%)",
                  transition:
                    "height 700ms cubic-bezier(0.22, 1, 0.36, 1)",
                  transitionDelay: `${i * 60}ms`,
                  boxShadow: isPeak
                    ? `0 6px 16px -6px ${PRIMARY}55`
                    : undefined,
                }}
              />
              {/* age band label */}
              <div
                className={cn(
                  "mt-1.5 text-[10px] font-medium leading-none tabular-nums",
                  isPeak
                    ? strongText(isDark)
                    : mutedText(isDark)
                )}
              >
                {s.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AffluenceRow({
  isDark,
  segments,
}: {
  isDark: boolean;
  segments: { label: string; value: number }[];
}) {
  const [entered, setEntered] = React.useState(false);
  React.useEffect(() => {
    const t = window.setTimeout(() => setEntered(true), 160);
    return () => window.clearTimeout(t);
  }, []);
  const palette = ["#183EF6", "#5B7BFF", "#94A3B8", "#CBD5E1"];
  return (
    <div>
      <div
        className={cn(
          "flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.18em]",
          mutedText(isDark)
        )}
      >
        <span>Social grade</span>
        <span>AB skew = premium</span>
      </div>
      <div
        className={cn(
          "mt-2 flex h-3 w-full overflow-hidden rounded-full",
          isDark ? "bg-slate-800" : "bg-slate-200/70"
        )}
      >
        {segments.map((s, i) => (
          <div
            key={s.label}
            className="h-full"
            style={{
              width: entered ? `${s.value}%` : "0%",
              backgroundColor: palette[i] ?? PRIMARY,
              transition:
                "width 700ms cubic-bezier(0.22, 1, 0.36, 1)",
              transitionDelay: `${i * 60}ms`,
            }}
          />
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
        {segments.map((s, i) => (
          <div
            key={s.label}
            className="flex items-center gap-1.5 text-[11px]"
          >
            <span
              aria-hidden
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: palette[i] ?? PRIMARY }}
            />
            <span className={cn(strongText(isDark), "font-medium")}>
              {s.label}
            </span>
            <span className={cn(mutedText(isDark), "tabular-nums")}>
              {s.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// --- Step 3 (Exposures) — sidebar version ----------------------------------

interface SkuGroupItem {
  key: string; // category id
  category: (typeof CATEGORIES)[number];
  count: number;
}

function ExposureSidebar({
  isDark,
  skuGroups,
  exposureSelections,
  toggleExposure,
  activeTenderIds,
  showValidation = false,
}: {
  isDark: boolean;
  skuGroups: SkuGroupItem[];
  exposureSelections: ExposureSelections;
  toggleExposure: (categoryId: string, venueTypeId: VenueTypeId) => void;
  activeTenderIds: Set<OperatorId>;
  showValidation?: boolean;
}) {
  const totalSkus = skuGroups.reduce((acc, g) => acc + g.count, 0);
  return (
    <div className="flex flex-col gap-3">
      <div
        className={cn(
          "flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em]",
          mutedText(isDark)
        )}
      >
        <span>SKU distribution</span>
        <span className="tabular-nums normal-case tracking-normal">
          {totalSkus} total
        </span>
      </div>
      {skuGroups.length === 0 ? (
        <div
          className={cn(
            "rounded-2xl border border-dashed px-4 py-5 text-center text-xs",
            isDark
              ? "border-slate-800 text-slate-400"
              : "border-slate-200 text-slate-500"
          )}
        >
          Add SKUs in the previous step to configure exposures.
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {skuGroups.map((group, index) => (
            <SkuExposureRow
              key={group.key}
              group={group}
              isDark={isDark}
              selections={exposureSelections[group.key] ?? new Set()}
              onToggle={(vt) => toggleExposure(group.key, vt)}
              defaultOpen={index === 0}
              activeTenderIds={activeTenderIds}
              showValidation={showValidation}
            />
          ))}
        </div>
      )}
    </div>
  );
}

function SkuExposureRow({
  group,
  isDark,
  selections,
  onToggle,
  defaultOpen = false,
  activeTenderIds,
  showValidation = false,
}: {
  group: SkuGroupItem;
  isDark: boolean;
  selections: Set<VenueTypeId>;
  onToggle: (venueTypeId: VenueTypeId) => void;
  defaultOpen?: boolean;
  activeTenderIds: Set<OperatorId>;
  showValidation?: boolean;
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  const Icon = group.category.icon;
  const tint = group.category.tint;

  // Only devices that are eligible for this category AND belong to the
  // selected tender are shown. Ineligible/disallowed types are hidden
  // outright rather than greyed out.
  const availableVenueTypes = React.useMemo(
    () =>
      MAIN_EXPOSURE_IDS.filter(
        (vt) =>
          isExposureEligible(group.category.id, vt) &&
          activeTenderIds.has(VENUE_TO_OPERATOR[vt])
      ),
    [group.category.id, activeTenderIds]
  );

  const hasSelection = availableVenueTypes.some((vt) => selections.has(vt));
  const needsAttention = !hasSelection && showValidation;

  // Auto-open tiles that still need attention when the user attempts to
  // continue so they can see exactly where to click.
  React.useEffect(() => {
    if (needsAttention) setOpen(true);
  }, [needsAttention]);

  return (
    <div
      className={cn(
        "rounded-2xl border transition-colors",
        isDark
          ? "border-slate-800 bg-slate-950/40"
          : "border-slate-200 bg-white/70",
        needsAttention && "border-amber-400"
      )}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center gap-2.5 rounded-2xl p-3 text-left transition-colors hover:bg-black/[0.02] dark:hover:bg-white/[0.02]"
      >
        <span
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
          style={{ backgroundColor: `${tint}1A`, color: tint }}
        >
          <Icon className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <div
            className={cn(
              "truncate text-sm font-semibold",
              strongText(isDark)
            )}
          >
            {group.category.name}
          </div>
          <div className={cn("text-[11px]", mutedText(isDark))}>
            {group.count} SKU{group.count === 1 ? "" : "s"}
          </div>
        </div>
        {hasSelection ? (
          <span
            aria-label="Devices selected"
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white shadow-sm"
            style={{ backgroundColor: PRIMARY }}
          >
            <Check className="h-3.5 w-3.5" />
          </span>
        ) : (
          <span
            className={cn(
              "shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide transition-colors",
              needsAttention
                ? "bg-amber-100 text-amber-900 ring-1 ring-amber-400"
                : isDark
                  ? "bg-slate-800 text-slate-400"
                  : "bg-slate-100 text-slate-500"
            )}
          >
            Select devices
          </span>
        )}
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 transition-transform",
            mutedText(isDark),
            open && "rotate-180"
          )}
        />
      </button>

      {open ? (
        <div className="flex flex-col gap-0.5 px-3 pb-3">
          {availableVenueTypes.length === 0 ? (
            <div
              className={cn(
                "rounded-md px-1.5 py-1 text-[11px]",
                mutedText(isDark)
              )}
            >
              No devices available from the selected tender.
            </div>
          ) : (
            availableVenueTypes.map((vt) => {
              const venue = VENUE_TYPES[vt];
              const isSelected = selections.has(vt);
              return (
                <button
                  key={vt}
                  type="button"
                  onClick={() => onToggle(vt)}
                  aria-pressed={isSelected}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-md px-1.5 py-1 text-left text-[12px] transition-colors",
                    isDark
                      ? "hover:bg-slate-800/60"
                      : "hover:bg-slate-100"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors",
                      isSelected
                        ? "border-transparent text-white"
                        : isDark
                          ? "border-slate-600"
                          : "border-slate-300"
                    )}
                    style={
                      isSelected ? { backgroundColor: PRIMARY } : undefined
                    }
                  >
                    {isSelected ? <Check className="h-3 w-3" /> : null}
                  </span>
                  <span
                    className={cn(
                      "truncate font-medium",
                      isDark ? "text-slate-200" : "text-slate-700"
                    )}
                  >
                    {venue.name}
                  </span>
                  <span
                    className={cn(
                      "ml-auto shrink-0 text-[11px] tabular-nums",
                      mutedText(isDark)
                    )}
                  >
                    {totalDevicesFor(vt).toLocaleString()} devices
                  </span>
                </button>
              );
            })
          )}
        </div>
      ) : null}
    </div>
  );
}


function StatPill({
  isDark,
  label,
  value,
}: {
  isDark: boolean;
  label: string;
  value: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border px-3 py-2",
        isDark
          ? "border-slate-800 bg-slate-950/50"
          : "border-slate-200 bg-white/70"
      )}
    >
      <div
        className={cn(
          "text-[10px] uppercase tracking-wider",
          mutedText(isDark)
        )}
      >
        {label}
      </div>
      <div
        className={cn(
          "mt-0.5 text-lg font-semibold tabular-nums",
          strongText(isDark)
        )}
      >
        {value}
      </div>
    </div>
  );
}

// --- Steps 4 & 5 (unchanged) -----------------------------------------------

type SkuAssignment = Record<string, PackageId>;

function packageAccent(tone: "blue" | "deep-blue" | "purple") {
  switch (tone) {
    case "blue":
      return { fg: "#3B5CF6", soft: "rgba(59,92,246,0.10)" };
    case "deep-blue":
      return { fg: "#183EF6", soft: "rgba(24,62,246,0.10)" };
    case "purple":
      return { fg: "#7C3AED", soft: "rgba(124,58,237,0.12)" };
  }
}

function packageIcon(id: PackageId) {
  if (id === "launch") return Sparkles;
  if (id === "accelerator") return Gauge;
  return Trophy;
}

function PackageStep({
  isDark,
  skus,
  assignments,
  onAssign,
  onBulkAssign,
}: {
  isDark: boolean;
  skus: Record<string, number>;
  assignments: SkuAssignment;
  onAssign: (key: string, pkg: PackageId) => void;
  onBulkAssign: (categoryId: string, pkg: PackageId) => void;
}) {
  const activeCategoryIds = Object.keys(skus).filter((id) => skus[id] > 0);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 md:grid-cols-3">
        {PACKAGES.map((pkg) => {
          const Icon = packageIcon(pkg.id);
          const accent = packageAccent(pkg.tone);
          return (
            <Card
              key={pkg.id}
              className={cn(
                "relative overflow-hidden rounded-[24px] shadow-sm",
                cardSurface(isDark)
              )}
            >
              <div
                className="absolute inset-x-0 top-0 h-1"
                style={{ backgroundColor: accent.fg }}
              />
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{ backgroundColor: accent.soft, color: accent.fg }}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <CardTitle
                      className={cn("text-base font-semibold", strongText(isDark))}
                    >
                      {pkg.name}
                    </CardTitle>
                    <CardDescription className={cn("text-xs", mutedText(isDark))}>
                      {pkg.tagline}
                    </CardDescription>
                  </div>
                  <div className="ml-auto text-right">
                    <div className={cn("text-xs", mutedText(isDark))}>from</div>
                    <div className={cn("text-lg font-semibold", strongText(isDark))}>
                      {currency(pkg.pricePerSku)}
                    </div>
                    <div className={cn("text-[10px]", mutedText(isDark))}>per SKU</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className={cn("text-sm italic", mutedText(isDark))}>
                  “{pkg.goal}”
                </p>
                <div>
                  <div className={cn("text-[11px] font-semibold uppercase tracking-wider", mutedText(isDark))}>
                    Placements
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {pkg.placements.map((p) => (
                      <Badge
                        key={p}
                        variant="secondary"
                        className={cn(
                          "rounded-full text-[11px]",
                          isDark ? "bg-slate-800 text-slate-200" : "bg-slate-100 text-slate-700"
                        )}
                      >
                        {p}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <div className={cn("text-[11px] font-semibold uppercase tracking-wider", mutedText(isDark))}>
                    Reality
                  </div>
                  <ul className="mt-2 space-y-1.5">
                    {pkg.reality.map((r) => (
                      <li
                        key={r}
                        className={cn(
                          "flex items-start gap-2 text-xs",
                          isDark ? "text-slate-300" : "text-slate-600"
                        )}
                      >
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0"
                          style={{ color: accent.fg }}
                        />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="space-y-4">
        {activeCategoryIds.map((catId) => {
          const cat = CATEGORIES.find((c) => c.id === catId)!;
          const count = skus[catId];
          const distinctAssignments = new Set(
            Array.from({ length: count }, (_, i) => assignments[skuKey(catId, i)])
          );
          const uniform =
            distinctAssignments.size === 1 && !distinctAssignments.has(undefined as unknown as PackageId);

          return (
            <Card
              key={catId}
              className={cn("rounded-[24px] shadow-sm", cardSurface(isDark))}
            >
              <CardHeader className="flex flex-row items-center justify-between gap-4 space-y-0">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${cat.tint}1A`, color: cat.tint }}
                  >
                    <cat.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <CardTitle
                      className={cn("text-base font-semibold", strongText(isDark))}
                    >
                      {cat.name}
                    </CardTitle>
                    <CardDescription className={cn("text-xs", mutedText(isDark))}>
                      {count} SKU{count === 1 ? "" : "s"}
                      {uniform
                        ? ` · all on ${PACKAGES.find((p) => p.id === distinctAssignments.values().next().value)?.name}`
                        : " · mixed packages"}
                    </CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  {PACKAGES.map((pkg) => (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => onBulkAssign(catId, pkg.id)}
                      className={cn(
                        "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
                        uniform &&
                          distinctAssignments.values().next().value === pkg.id
                          ? "text-white shadow-sm"
                          : isDark
                            ? "bg-slate-800 text-slate-300 hover:bg-slate-700"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      )}
                      style={
                        uniform &&
                        distinctAssignments.values().next().value === pkg.id
                          ? { backgroundColor: packageAccent(pkg.tone).fg }
                          : undefined
                      }
                    >
                      All {pkg.name}
                    </button>
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {Array.from({ length: count }).map((_, index) => {
                    const key = skuKey(catId, index);
                    const current = assignments[key];
                    return (
                      <div
                        key={key}
                        className={cn(
                          "flex items-center justify-between gap-3 rounded-2xl border px-3 py-2",
                          isDark ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                        )}
                      >
                        <div>
                          <div
                            className={cn(
                              "text-sm font-medium",
                              strongText(isDark)
                            )}
                          >
                            {cat.name} · SKU {index + 1}
                          </div>
                          <div className={cn("text-[11px]", mutedText(isDark))}>
                            {current
                              ? `${PACKAGES.find((p) => p.id === current)?.name} — ${currency(
                                  PACKAGES.find((p) => p.id === current)?.pricePerSku ?? 0
                                )}`
                              : "No package selected"}
                          </div>
                        </div>
                        <Select
                          value={current}
                          onValueChange={(v) => onAssign(key, v as PackageId)}
                        >
                          <SelectTrigger
                            className={cn(
                              "h-9 w-[140px] rounded-full text-xs",
                              isDark
                                ? "border-slate-800 bg-slate-900 text-slate-200"
                                : "border-slate-200 bg-white text-slate-700"
                            )}
                          >
                            <SelectValue placeholder="Pick package" />
                          </SelectTrigger>
                          <SelectContent>
                            {PACKAGES.map((pkg) => (
                              <SelectItem key={pkg.id} value={pkg.id}>
                                {pkg.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function ReviewStep({
  isDark,
  skus,
  assignments,
  submitted,
  bid,
  onBidChange,
  total,
}: {
  isDark: boolean;
  skus: Record<string, number>;
  assignments: SkuAssignment;
  submitted: boolean;
  bid: number;
  onBidChange: (v: number) => void;
  total: number;
}) {
  const activeCategoryIds = Object.keys(skus).filter((id) => skus[id] > 0);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <Card className={cn("rounded-[24px] shadow-sm", cardSurface(isDark))}>
          <CardHeader>
            <CardTitle className={cn("text-base font-semibold", strongText(isDark))}>
              Submission summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {activeCategoryIds.map((catId) => {
              const cat = CATEGORIES.find((c) => c.id === catId)!;
              const count = skus[catId];
              const keys = Array.from({ length: count }, (_, i) => skuKey(catId, i));
              const pkgCounts = keys.reduce<Record<string, number>>((acc, k) => {
                const id = assignments[k];
                if (!id) return acc;
                acc[id] = (acc[id] ?? 0) + 1;
                return acc;
              }, {});
              const subtotal = Object.entries(pkgCounts).reduce(
                (acc, [pkgId, c]) =>
                  acc +
                  (PACKAGES.find((p) => p.id === pkgId)?.pricePerSku ?? 0) * c,
                0
              );
              return (
                <div
                  key={catId}
                  className={cn(
                    "flex flex-col gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center sm:justify-between",
                    isDark ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-slate-50"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-xl"
                      style={{ backgroundColor: `${cat.tint}1A`, color: cat.tint }}
                    >
                      <cat.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <div className={cn("text-sm font-semibold", strongText(isDark))}>
                        {cat.name}
                      </div>
                      <div className={cn("text-xs", mutedText(isDark))}>
                        {count} SKU{count === 1 ? "" : "s"} ·{" "}
                        {Object.entries(pkgCounts)
                          .map(([id, c]) => `${c}× ${PACKAGES.find((p) => p.id === id)?.name}`)
                          .join(", ")}
                      </div>
                    </div>
                  </div>
                  <div className={cn("text-base font-semibold", strongText(isDark))}>
                    {currency(subtotal)}
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card className={cn("rounded-[24px] shadow-sm", cardSurface(isDark))}>
          <CardHeader>
            <CardTitle className={cn("text-base font-semibold", strongText(isDark))}>
              Your bid
            </CardTitle>
            <CardDescription className={cn("text-xs", mutedText(isDark))}>
              Final grand total from your packages
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className={cn("text-[11px] uppercase tracking-wider", mutedText(isDark))}>
                Grand total
              </div>
              <div className={cn("text-3xl font-semibold tracking-tight", strongText(isDark))}>
                {currency(total)}
              </div>
            </div>
            <div>
              <label
                htmlFor="bid-input"
                className={cn("text-[11px] uppercase tracking-wider", mutedText(isDark))}
              >
                Your bid (monthly)
              </label>
              <div
                className={cn(
                  "mt-1 flex items-center gap-2 rounded-2xl border px-3 py-2",
                  isDark ? "border-slate-800 bg-slate-950" : "border-slate-200 bg-white"
                )}
              >
                <span className={cn("text-sm font-medium", mutedText(isDark))}>£</span>
                <input
                  id="bid-input"
                  type="number"
                  min={total}
                  value={bid}
                  onChange={(event) => onBidChange(Number(event.target.value))}
                  className={cn(
                    "w-full bg-transparent text-lg font-semibold tabular-nums outline-none",
                    strongText(isDark)
                  )}
                />
                <span className={cn("text-xs", mutedText(isDark))}>/mo</span>
              </div>
              <div className={cn("mt-1 text-[11px]", mutedText(isDark))}>
                {bid > total ? (
                  <span className="text-emerald-500">
                    +{currency(bid - total)} above grand total · stronger placement odds
                  </span>
                ) : bid < total ? (
                  <span className="text-rose-500">
                    Bid below grand total — operators are unlikely to accept.
                  </span>
                ) : (
                  "Bid equals grand total — fair baseline."
                )}
              </div>
            </div>
            {submitted ? (
              <div
                className={cn(
                  "rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-700",
                  isDark && "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                )}
              >
                Your submission is now visible to the MAG Group & The Gym Group estates. Expect a
                response within 2 working days.
              </div>
            ) : null}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------

interface ConnectPageProps {
  isDark: boolean;
  step: StepId;
  setStep: (step: StepId) => void;
  completed: Set<StepId>;
  setCompleted: React.Dispatch<React.SetStateAction<Set<StepId>>>;
}

export function ConnectPage({
  isDark,
  step,
  setStep,
  completed,
  setCompleted,
}: ConnectPageProps) {
  const [objective, setObjective] = React.useState<ObjectiveId | null>("long-term");
  const [skus, setSkus] = React.useState<Record<string, number>>({});
  const [assignments, setAssignments] = React.useState<SkuAssignment>({});
  const [submitted, setSubmitted] = React.useState(false);
  const [exposureSelections, setExposureSelections] =
    React.useState<ExposureSelections>({});
  const [selectedTenders, setSelectedTenders] = React.useState<Set<OperatorId>>(
    () => new Set<OperatorId>()
  );
  const [attemptedExposureContinue, setAttemptedExposureContinue] =
    React.useState(false);
  const [insightsOpen, setInsightsOpen] = React.useState(false);

  // Reset the exposure validation highlight whenever the user leaves the
  // exposures step so it doesn't persist on the way back.
  React.useEffect(() => {
    if (step !== "exposures") {
      setAttemptedExposureContinue(false);
      setInsightsOpen(false);
    }
  }, [step]);

  const totalSkus = React.useMemo(
    () => Object.values(skus).reduce((a, b) => a + b, 0),
    [skus]
  );
  const assignedCount = Object.keys(assignments).length;

  const total = React.useMemo(
    () =>
      Object.values(assignments).reduce((acc, pkgId) => {
        const pkg = PACKAGES.find((p) => p.id === pkgId);
        return acc + (pkg?.pricePerSku ?? 0);
      }, 0),
    [assignments]
  );

  const [bid, setBid] = React.useState<number>(0);
  React.useEffect(() => {
    setBid(Math.round(total * 1.1));
  }, [total]);

  const selectedVenueTypes = React.useMemo(() => {
    const set = new Set<VenueTypeId>();
    Object.values(exposureSelections).forEach((venueSet) =>
      venueSet.forEach((vt) => set.add(vt))
    );
    return set;
  }, [exposureSelections]);

  const skuGroups: SkuGroupItem[] = React.useMemo(() => {
    const groups: SkuGroupItem[] = [];
    CATEGORIES.forEach((cat) => {
      const count = skus[cat.id] ?? 0;
      if (count > 0) groups.push({ key: cat.id, category: cat, count });
    });
    return groups;
  }, [skus]);

  // Per venue type → list of {category, sku count} routed there. Drives
  // the map blip numbers and the rich popup breakdown.
  const skuDistribution = React.useMemo<SkuDistribution>(() => {
    const dist: SkuDistribution = {};
    Object.entries(exposureSelections).forEach(([catId, venueSet]) => {
      const count = skus[catId] ?? 0;
      if (count <= 0) return;
      const cat = CATEGORIES.find((c) => c.id === catId);
      if (!cat) return;
      venueSet.forEach((vt) => {
        const arr = dist[vt] ?? (dist[vt] = []);
        arr.push({
          categoryId: cat.id,
          categoryName: cat.name,
          tint: cat.tint,
          skuCount: count,
        });
      });
    });
    return dist;
  }, [exposureSelections, skus]);

  // Set of venue types the map should count & display for the current step.
  // Drives both pin visibility and the number rendered on each blip so the
  // map reflects the user's ongoing narrowing of the estate.
  const activeVenueTypes = React.useMemo<ReadonlySet<VenueTypeId>>(() => {
    const allVenueTypes = Object.keys(VENUE_TYPES) as VenueTypeId[];
    if (step === "objective") {
      return new Set(allVenueTypes);
    }
    if (step === "tenders") {
      if (selectedTenders.size === 0) return new Set(allVenueTypes);
      const s = new Set<VenueTypeId>();
      OPERATORS.forEach((op) => {
        if (selectedTenders.has(op.id)) {
          op.venueTypes.forEach((v) => s.add(v));
        }
      });
      return s;
    }
    if (step === "categories") {
      // Base set is whatever the chosen tenders support, so the map never
      // shows venue types from operators the user didn't select.
      const tenderVenueTypes = new Set<VenueTypeId>();
      OPERATORS.forEach((op) => {
        if (selectedTenders.has(op.id)) {
          op.venueTypes.forEach((v) => tenderVenueTypes.add(v));
        }
      });
      const base =
        tenderVenueTypes.size > 0 ? tenderVenueTypes : new Set(allVenueTypes);

      const activeCats = Object.keys(skus).filter((id) => (skus[id] ?? 0) > 0);
      if (activeCats.length === 0) return base;

      const s = new Set<VenueTypeId>();
      activeCats.forEach((c) =>
        (CATEGORY_TO_VENUE_TYPES[c] ?? []).forEach((v) => {
          if (base.has(v)) s.add(v);
        })
      );
      return s.size > 0 ? s : base;
    }
    if (step === "exposures") {
      if (selectedVenueTypes.size > 0) return selectedVenueTypes;
      const s = new Set<VenueTypeId>();
      OPERATORS.forEach((op) => {
        if (selectedTenders.has(op.id)) {
          op.venueTypes.forEach((v) => s.add(v));
        }
      });
      return s;
    }
    return new Set(allVenueTypes);
  }, [step, skus, selectedVenueTypes, selectedTenders]);

  React.useEffect(() => {
    setCompleted((prev) => {
      const next = new Set(prev);
      if (step === "tenders" && objective) next.add("objective");
      if (step === "categories") next.add("tenders");
      if (step === "exposures") next.add("categories");
      if (step === "packages") next.add("exposures");
      if (step === "review") next.add("packages");
      return next;
    });
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [step, objective, setCompleted]);

  const handleSkuChange = (id: string, rawValue: number) => {
    const value = Math.max(0, Math.min(rawValue, MAX_SKUS_PER_CATEGORY));
    setSkus((prev) => {
      const next = { ...prev };
      if (value <= 0) delete next[id];
      else next[id] = value;
      return next;
    });
    setAssignments((prev) => {
      const next: SkuAssignment = {};
      Object.entries(prev).forEach(([key, val]) => {
        const [categoryId, indexStr] = key.split("::");
        const index = Number(indexStr);
        const newCount = categoryId === id ? value : (skus[categoryId] ?? 0);
        if (index < newCount) {
          next[key] = val;
        }
      });
      return next;
    });
    setExposureSelections((prev) => {
      const next: ExposureSelections = { ...prev };
      if (value <= 0) {
        delete next[id];
      } else if (!next[id]) {
        next[id] = defaultExposuresForCategory(id);
      }
      return next;
    });
  };

  const handleAssign = (key: string, pkg: PackageId) => {
    setAssignments((prev) => ({ ...prev, [key]: pkg }));
  };

  const handleBulkAssign = (categoryId: string, pkg: PackageId) => {
    setAssignments((prev) => {
      const next = { ...prev };
      const count = skus[categoryId] ?? 0;
      for (let i = 0; i < count; i += 1) {
        next[skuKey(categoryId, i)] = pkg;
      }
      return next;
    });
  };

  const toggleTender = (operatorId: OperatorId) => {
    setSelectedTenders((prev) => {
      // Single-select: clicking the active tender deselects it, clicking a
      // different tender replaces the current selection.
      const next = new Set<OperatorId>();
      if (!prev.has(operatorId)) next.add(operatorId);

      // Prune any exposure selections that belong to operators that are no
      // longer active so step 3 stays in sync with the chosen tenders.
      setExposureSelections((exp) => {
        const cleaned: ExposureSelections = {};
        Object.entries(exp).forEach(([key, set]) => {
          const filtered = new Set<VenueTypeId>();
          set.forEach((vt) => {
            if (next.has(VENUE_TO_OPERATOR[vt])) filtered.add(vt);
          });
          cleaned[key] = filtered;
        });
        return cleaned;
      });

      // Drop SKU counts for categories that the remaining tender can't
      // actually distribute to any main-exposure device.
      if (next.size > 0) {
        setSkus((prevSkus) => {
          const cleaned: Record<string, number> = {};
          Object.entries(prevSkus).forEach(([catId, count]) => {
            if (categoryHasAvailableExposure(catId, next)) {
              cleaned[catId] = count;
            }
          });
          return cleaned;
        });
      }

      return next;
    });
  };

  const toggleExposure = (key: string, venueTypeId: VenueTypeId) => {
    setExposureSelections((prev) => {
      const nextSet = new Set(prev[key] ?? []);
      if (nextSet.has(venueTypeId)) nextSet.delete(venueTypeId);
      else nextSet.add(venueTypeId);
      return { ...prev, [key]: nextSet };
    });
  };

  const footerProps = React.useMemo<{
    back: { onClick: () => void; label?: string } | null;
    next:
      | {
          onClick: () => void;
          label?: string;
          disabled?: boolean;
          invalid?: boolean;
          icon?: React.ReactNode;
        }
      | null;
  }>(() => {
    switch (step) {
      case "objective":
        return {
          back: null,
          next: {
            onClick: () => setStep("tenders"),
            disabled: !objective,
            label: "Pick tenders",
          },
        };
      case "tenders":
        return {
          back: { onClick: () => setStep("objective") },
          next: {
            onClick: () => setStep("categories"),
            disabled: selectedTenders.size === 0,
            label: "Declare SKUs",
          },
        };
      case "categories":
        return {
          back: { onClick: () => setStep("tenders") },
          next: {
            onClick: () => setStep("exposures"),
            disabled: totalSkus === 0,
            label: "Review exposures",
          },
        };
      case "exposures": {
        const activeCategoryIds = Object.keys(skus).filter(
          (id) => (skus[id] ?? 0) > 0
        );
        const allSkusHaveExposures =
          activeCategoryIds.length > 0 &&
          activeCategoryIds.every(
            (id) => (exposureSelections[id]?.size ?? 0) > 0
          );
        return {
          back: { onClick: () => setStep("categories") },
          next: {
            // Keep the button visually disabled until every SKU has a
            // device selected, but still handle the click so we can light
            // up the incomplete rows.
            onClick: () => {
              if (allSkusHaveExposures) {
                setStep("packages");
              } else {
                setAttemptedExposureContinue(true);
              }
            },
            invalid: !allSkusHaveExposures,
            label: "Continue",
          },
        };
      }
      case "packages": {
        const allAssigned = assignedCount === totalSkus && totalSkus > 0;
        return {
          back: { onClick: () => setStep("exposures") },
          next: {
            onClick: () => setStep("review"),
            disabled: !allAssigned,
            label: "Review bid",
          },
        };
      }
      case "review":
        return {
          back: { onClick: () => setStep("packages") },
          next: submitted
            ? null
            : {
                onClick: () => setSubmitted(true),
                label: "Place bid",
                icon: <CheckCircle2 className="h-4 w-4" />,
              },
        };
      default:
        return { back: null, next: null };
    }
  }, [
    step,
    objective,
    totalSkus,
    exposureSelections,
    skus,
    assignedCount,
    submitted,
    selectedTenders,
    setStep,
  ]);

  // Sidebar layout for steps 1-3 ------------------------------------------------
  if (SIDEBAR_STEPS.includes(step)) {
    const exposureTotals = (() => {
      let devices = 0;
      let impressions = 0;
      selectedVenueTypes.forEach((vt) => {
        devices += totalDevicesFor(vt);
        impressions += totalImpressionsFor(vt);
      });
      return { devices, impressions };
    })();

    let sidebarTitle: React.ReactNode;
    let sidebarSubtitle: React.ReactNode;
    let afterHeader: React.ReactNode = null;
    let body: React.ReactNode;

    if (step === "objective") {
      sidebarTitle = (
        <>
          Connect to the
          <br />
          <span style={{ color: PRIMARY }}>audiences that matter</span>
        </>
      );
      sidebarSubtitle =
        "Put your brand in front of the right shoppers. Start by picking how you want to show up.";
      body = (
        <ObjectiveSidebar
          isDark={isDark}
          value={objective}
          onChange={setObjective}
        />
      );
    } else if (step === "categories") {
      sidebarTitle = "Declare your SKUs";
      sidebarSubtitle =
        "Tap a category to declare a SKU. Each one unlocks a different set of exposures across the estates.";
      body = (
        <CategorySidebar
          isDark={isDark}
          skus={skus}
          onChange={handleSkuChange}
          selectedTenders={selectedTenders}
        />
      );
    } else if (step === "tenders") {
      sidebarTitle = "Pick your tender";
      sidebarSubtitle =
        "Choose the operator estate you want to bid into. One tender per submission.";
      body = (
        <TenderSidebar
          isDark={isDark}
          selected={selectedTenders}
          onToggle={toggleTender}
        />
      );
    } else {
      sidebarTitle = "Assign exposures";
      sidebarSubtitle =
        "Pick exposures per SKU — the map updates with selected planograms.";
      const selectedTender = OPERATORS.find((op) => selectedTenders.has(op.id));
      afterHeader = selectedTender ? (
        <SelectedTenderTile isDark={isDark} operator={selectedTender} />
      ) : null;
      body = (
        <ExposureSidebar
          isDark={isDark}
          skuGroups={skuGroups}
          exposureSelections={exposureSelections}
          toggleExposure={toggleExposure}
          activeTenderIds={selectedTenders}
          showValidation={attemptedExposureContinue}
        />
      );
    }

    return (
      <>
        <MapBackdrop
          isDark={isDark}
          activeVenueTypes={activeVenueTypes}
          skuDistribution={skuDistribution}
        />
        <WizardSidebar
          isDark={isDark}
          title={sidebarTitle}
          subtitle={sidebarSubtitle}
          stepper={
            <Stepper
              current={step}
              completed={completed}
              isDark={isDark}
              onJump={setStep}
              compact
            />
          }
          afterHeader={afterHeader}
          stickyBottom={
            step === "exposures" ? (
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div
                    className={cn(
                      "text-[10px] font-semibold uppercase tracking-[0.18em]",
                      mutedText(isDark)
                    )}
                  >
                    Reach
                  </div>
                  <button
                    type="button"
                    onClick={() => setInsightsOpen(true)}
                    className={cn(
                      "flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors",
                      isDark
                        ? "border-slate-700 text-slate-300 hover:border-slate-600 hover:bg-slate-800/60"
                        : "border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-100"
                    )}
                    aria-label="Open reach insights"
                  >
                    <Expand className="h-3 w-3" />
                    Insights
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <StatPill
                    isDark={isDark}
                    label="Devices reached"
                    value={exposureTotals.devices.toLocaleString()}
                  />
                  <StatPill
                    isDark={isDark}
                    label="Impressions / mo"
                    value={formatImpressions(exposureTotals.impressions)}
                  />
                </div>
              </div>
            ) : null
          }
          footer={
            <SidebarFooter
              isDark={isDark}
              back={footerProps.back}
              next={footerProps.next}
            />
          }
        >
          {body}
        </WizardSidebar>
        {step === "exposures" ? (() => {
          const op = OPERATORS.find((o) => selectedTenders.has(o.id));
          if (!op) return null;
          return (
            <ReachInsightsModal
              open={insightsOpen}
              onClose={() => setInsightsOpen(false)}
              isDark={isDark}
              operator={op}
              skus={skus}
              exposureSelections={exposureSelections}
            />
          );
        })() : null}
      </>
    );
  }

  // Full-width layout for steps 4 & 5 ------------------------------------------
  return (
    <>
      <div
        className={cn(
          "relative z-10 px-4 pt-4 sm:px-6 lg:px-8 pb-32"
        )}
      >
        <div className="mx-auto w-full max-w-[1600px]">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <div>
                <div
                  className={cn(
                    "text-[24px] font-semibold leading-tight tracking-tight",
                    strongText(isDark)
                  )}
                >
                  {step === "packages" ? (
                    <>
                      Pick a <span style={{ color: PRIMARY }}>package</span> for
                      each SKU
                    </>
                  ) : (
                    <>
                      Confirm your submission
                      <br />
                      and <span style={{ color: PRIMARY }}>place your bid</span>
                    </>
                  )}
                </div>
                <div
                  className={cn(
                    "mt-1 max-w-2xl text-xs leading-snug",
                    mutedText(isDark)
                  )}
                >
                  {step === "packages"
                    ? "Each package bundles different retail-media placements. You can apply one package to every SKU in a category, or vary per SKU for precision bidding."
                    : "You can bid above the grand total to improve your chance of clearing the auction. You'll be notified as soon as operators respond."}
                </div>
              </div>
              <div className="hide-scrollbar -mx-1 flex overflow-x-auto px-1">
                <Stepper
                  current={step}
                  completed={completed}
                  isDark={isDark}
                  onJump={setStep}
                  compact
                />
              </div>
            </div>

            {step === "packages" ? (
              <PackageStep
                isDark={isDark}
                skus={skus}
                assignments={assignments}
                onAssign={handleAssign}
                onBulkAssign={handleBulkAssign}
              />
            ) : null}

            {step === "review" ? (
              <ReviewStep
                isDark={isDark}
                skus={skus}
                assignments={assignments}
                submitted={submitted}
                bid={bid}
                onBidChange={setBid}
                total={total}
              />
            ) : null}
          </div>
        </div>
      </div>

      <ConnectFooter
        isDark={isDark}
        back={footerProps.back}
        next={footerProps.next}
      />
    </>
  );
}
