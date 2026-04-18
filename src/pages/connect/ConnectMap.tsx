import React from "react";
import L from "leaflet";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";

import { cn } from "@/lib/utils";
import {
  VENUE_TYPES,
  countPinDevices,
  type MapPin,
  type VenueTypeId,
} from "./data";

export interface SkuDistributionEntry {
  categoryId: string;
  categoryName: string;
  tint: string;
  /** Number of SKUs of this category routed to the venue type. */
  skuCount: number;
}

export type SkuDistribution = Partial<
  Record<VenueTypeId, SkuDistributionEntry[]>
>;

interface ConnectMapProps {
  pins: MapPin[];
  isDark: boolean;
  bare?: boolean;
  /** When provided, only devices with matching venue types are counted and displayed. */
  activeVenueTypes?: ReadonlySet<VenueTypeId>;
  /** Per-venue-type list of categories and SKU counts routed there. Used to
   *  compute each pin's blip number and its per-device popup breakdown. */
  skuDistribution?: SkuDistribution;
}

const UK_CENTER: [number, number] = [54.6, -3.0];
const UK_BOUNDS: L.LatLngBoundsExpression = [
  [49.85, -8.5],
  [58.7, 1.8],
];

function makeClusterIcon(count: number) {
  const size = count >= 40 ? 54 : count >= 20 ? 48 : count >= 10 ? 42 : count >= 4 ? 38 : 32;
  const label =
    count >= 10_000
      ? `${Math.round(count / 1000)}k`
      : count >= 1_000
        ? `${(count / 1000).toFixed(1)}k`
        : String(count);
  const fontSize = count >= 100 ? 12 : count >= 10 ? 13 : 14;
  const html = `
    <div style="
      width:${size}px;height:${size}px;
      border-radius:999px;
      background:#183EF6;
      color:#fff;
      display:flex;align-items:center;justify-content:center;
      font-family:'DM Sans',sans-serif;font-weight:700;font-size:${fontSize}px;
      box-shadow:0 6px 18px rgba(24,62,246,0.35), 0 0 0 5px rgba(24,62,246,0.15);
      border:2px solid #fff;
    ">${label}</div>`;
  return L.divIcon({
    html,
    className: "connect-cluster-icon",
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

function MapFitBounds({ pins }: { pins: MapPin[] }) {
  const map = useMap();
  const last = React.useRef<string>("");

  React.useEffect(() => {
    const key = pins.map((p) => p.id).join(",");
    if (key === last.current) return;
    last.current = key;

    const invoke = () => {
      try {
        if (pins.length === 0) {
          map.fitBounds(UK_BOUNDS, { padding: [48, 48], animate: true });
          return;
        }
        if (pins.length === 1) {
          map.flyTo([pins[0].lat, pins[0].lng], 12, { duration: 0.8 });
          return;
        }
        const bounds = L.latLngBounds(pins.map((p) => [p.lat, p.lng] as [number, number]));
        map.flyToBounds(bounds, { padding: [56, 56], maxZoom: 11, duration: 0.8 });
      } catch {
        /* leaflet internals not ready */
      }
    };

    const size = map.getSize();
    if (size.x === 0 || size.y === 0) {
      const t = window.setTimeout(invoke, 80);
      return () => window.clearTimeout(t);
    }
    invoke();
  }, [pins, map]);

  return null;
}

function MapInvalidator() {
  const map = useMap();
  React.useEffect(() => {
    const invalidate = () => {
      try {
        map.invalidateSize();
      } catch {
        /* noop */
      }
    };
    const handles = [
      window.setTimeout(invalidate, 60),
      window.setTimeout(invalidate, 300),
    ];
    window.addEventListener("resize", invalidate);
    return () => {
      handles.forEach((h) => window.clearTimeout(h));
      window.removeEventListener("resize", invalidate);
    };
  }, [map]);
  return null;
}

export function ConnectMap({
  pins,
  isDark,
  bare = false,
  activeVenueTypes,
  skuDistribution,
}: ConnectMapProps) {
  const tileUrl = isDark
    ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
    : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png";
  const tileAttribution =
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';

  const visiblePins = React.useMemo(() => {
    if (!activeVenueTypes || activeVenueTypes.size === 0) return pins;
    return pins.filter((p) => countPinDevices(p, activeVenueTypes) > 0);
  }, [pins, activeVenueTypes]);

  return (
    <div
      className={cn(
        "relative h-full w-full",
        bare ? "" : "overflow-hidden rounded-[24px]",
        isDark ? "bg-slate-950" : "bg-slate-100"
      )}
    >
      <MapContainer
        center={UK_CENTER}
        zoom={6}
        minZoom={5}
        scrollWheelZoom={false}
        style={{ height: "100%", width: "100%" }}
        className="z-0"
        zoomControl={!bare}
        worldCopyJump={false}
      >
        <TileLayer url={tileUrl} attribution={tileAttribution} />
        <MapFitBounds pins={visiblePins} />
        <MapInvalidator />
        {visiblePins.map((pin) => {
          const perType = pin.devices.filter(
            (d) => !activeVenueTypes || activeVenueTypes.has(d.venueTypeId)
          );
          const deviceCount = perType.reduce((acc, d) => acc + d.count, 0);

          // Sum SKU-placements at this pin = for every device type at the
          // pin, (machines × SKUs routed to that type), summed.
          let skuPlacements = 0;
          perType.forEach((d) => {
            const entries = skuDistribution?.[d.venueTypeId] ?? [];
            const skusForType = entries.reduce(
              (acc, e) => acc + e.skuCount,
              0
            );
            skuPlacements += d.count * skusForType;
          });

          return (
            <Marker
              key={pin.id}
              position={[pin.lat, pin.lng]}
              icon={makeClusterIcon(skuPlacements)}
            >
              <Popup>
                <div
                  style={{
                    fontFamily: "'DM Sans',sans-serif",
                    minWidth: 220,
                    maxWidth: 280,
                  }}
                >
                  <div
                    style={{ fontWeight: 700, fontSize: 13, lineHeight: 1.3 }}
                  >
                    {pin.label}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      marginTop: 6,
                      color: "#64748B",
                      textTransform: "uppercase",
                      letterSpacing: 0.4,
                      fontWeight: 600,
                    }}
                  >
                    {deviceCount} device{deviceCount === 1 ? "" : "s"}
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                      borderTop: "1px solid #E2E8F0",
                      paddingTop: 8,
                    }}
                  >
                    {perType.flatMap((d) => {
                      const entries =
                        skuDistribution?.[d.venueTypeId] ?? [];
                      const vtName = VENUE_TYPES[d.venueTypeId].name;
                      // One block per physical machine. When more than one
                      // machine of the same venue type exists at a site, we
                      // index them (e.g. "Bevmax 1", "Bevmax 2").
                      return Array.from({ length: d.count }, (_, machineIdx) => {
                        const machineLabel =
                          d.count > 1 ? `${vtName} ${machineIdx + 1}` : vtName;
                        return (
                          <div
                            key={`${d.venueTypeId}-${machineIdx}`}
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              gap: 4,
                            }}
                          >
                            <div
                              style={{
                                fontSize: 12,
                                color: "#0F172A",
                                fontWeight: 600,
                              }}
                            >
                              {machineLabel}
                            </div>
                            {entries.length === 0 ? (
                              <div
                                style={{
                                  fontSize: 11,
                                  color: "#94A3B8",
                                  fontStyle: "italic",
                                }}
                              >
                                No SKUs distributed yet
                              </div>
                            ) : (
                              <div
                                style={{
                                  display: "flex",
                                  flexDirection: "column",
                                  gap: 2,
                                  paddingLeft: 4,
                                }}
                              >
                                {entries.map((e) => (
                                  <div
                                    key={e.categoryId}
                                    style={{
                                      display: "flex",
                                      alignItems: "center",
                                      gap: 6,
                                      fontSize: 11,
                                      color: "#334155",
                                    }}
                                  >
                                    <span
                                      aria-hidden
                                      style={{
                                        width: 6,
                                        height: 6,
                                        borderRadius: 999,
                                        background: e.tint,
                                        flexShrink: 0,
                                      }}
                                    />
                                    <span style={{ flex: 1 }}>
                                      {e.categoryName}
                                    </span>
                                    <span style={{ fontWeight: 600 }}>
                                      {e.skuCount} SKU
                                      {e.skuCount === 1 ? "" : "s"}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      });
                    })}
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
