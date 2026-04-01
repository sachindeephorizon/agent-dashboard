"use client";

import { useRef, useEffect } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import type { LiveUser } from "@/hooks/useLocationSocket";

interface LiveOverviewMapProps {
  users: Record<string, LiveUser>;
  height?: string;
}

const OSM_STYLE: maplibregl.StyleSpecification = {
  version: 8,
  name: "OpenStreetMap",
  sources: {
    osm: {
      type: "raster",
      tiles: [
        "https://a.tile.openstreetmap.org/{z}/{x}/{y}.png",
        "https://b.tile.openstreetmap.org/{z}/{x}/{y}.png",
        "https://c.tile.openstreetmap.org/{z}/{x}/{y}.png",
      ],
      tileSize: 256,
      maxzoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    },
  },
  layers: [{ id: "osm", type: "raster", source: "osm" }],
  glyphs: "https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf",
};

const MIN_DOT_DIST = 0.0001; // ~10m — skip dots closer than this

function dedupIndices(trail: [number, number][]): number[] {
  if (trail.length <= 1) return trail.map((_, i) => i);
  const indices: number[] = [0];
  for (let i = 1; i < trail.length; i++) {
    const prevIdx = indices[indices.length - 1];
    const dx = trail[i][0] - trail[prevIdx][0];
    const dy = trail[i][1] - trail[prevIdx][1];
    if (Math.sqrt(dx * dx + dy * dy) >= MIN_DOT_DIST) {
      indices.push(i);
    }
  }
  return indices;
}

export function LiveOverviewMap({
  users,
  height = "400px",
}: LiveOverviewMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<Map<string, maplibregl.Marker>>(new Map());
  const mapLoadedRef = useRef(false);
  const firstFitRef = useRef(false);

  // Init map once
  useEffect(() => {
    if (!containerRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: OSM_STYLE,
      center: [91.74, 26.14],
      zoom: 12,
      attributionControl: false,
    });
    mapRef.current = map;

    map.addControl(
      new maplibregl.NavigationControl({ showCompass: true }),
      "top-right"
    );
    map.addControl(
      new maplibregl.ScaleControl({ maxWidth: 120 }),
      "bottom-left"
    );

    map.on("load", () => {
      // Trail dots source (updated on each render)
      map.addSource("trail-dots", {
        type: "geojson",
        data: { type: "FeatureCollection", features: [] },
      });

      // Glow behind dots
      map.addLayer({
        id: "trail-dots-glow",
        type: "circle",
        source: "trail-dots",
        paint: {
          "circle-radius": 6,
          "circle-color": "#3b82f6",
          "circle-opacity": 0.12,
          "circle-blur": 1,
        },
      });

      // Trail dots
      map.addLayer({
        id: "trail-dots-fill",
        type: "circle",
        source: "trail-dots",
        paint: {
          "circle-radius": 3,
          "circle-color": "#3b82f6",
          "circle-opacity": 0.7,
          "circle-stroke-width": 0.5,
          "circle-stroke-color": "#1d4ed8",
          "circle-stroke-opacity": 0.4,
        },
      });

      // Click on dot → show popup
      map.on("click", "trail-dots-fill", (e) => {
        const f = e.features?.[0];
        if (!f || f.geometry.type !== "Point") return;
        const coords = f.geometry.coordinates as [number, number];
        const { lat, lng, time, user } = f.properties as Record<string, string>;
        new maplibregl.Popup({ offset: 8, closeButton: false })
          .setLngLat(coords)
          .setHTML(`
            <div style="padding:5px 8px;font-family:system-ui;font-size:11px;line-height:1.5">
              <div style="font-weight:700;color:#3b82f6">${lat}, ${lng}</div>
              ${time ? `<div style="color:#71717a">${time}</div>` : ""}
              ${user ? `<div style="color:#a1a1aa;font-size:10px">${user}</div>` : ""}
            </div>
          `)
          .addTo(map);
      });

      map.on("mouseenter", "trail-dots-fill", () => { map.getCanvas().style.cursor = "pointer"; });
      map.on("mouseleave", "trail-dots-fill", () => { map.getCanvas().style.cursor = ""; });

      mapLoadedRef.current = true;
    });

    return () => {
      markersRef.current.forEach((m) => m.remove());
      markersRef.current.clear();
      map.remove();
      mapRef.current = null;
      mapLoadedRef.current = false;
      firstFitRef.current = false;
    };
  }, []);

  // Sync markers + trail dots with live users
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const currentIds = new Set(Object.keys(users));
    const existingIds = markersRef.current;

    // Remove markers for users no longer active
    existingIds.forEach((marker, id) => {
      if (!currentIds.has(id)) {
        marker.remove();
        existingIds.delete(id);
      }
    });

    // Build trail dot features from all users
    const dotFeatures: GeoJSON.Feature[] = [];
    const bounds = new maplibregl.LngLatBounds();
    let hasPoints = false;

    Object.entries(users).forEach(([userId, user]) => {
      const { lat, lng } = user.data;
      const lngLat: [number, number] = [lng, lat];
      bounds.extend(lngLat);
      hasPoints = true;

      // Add deduped trail dots with timestamps
      const indices = dedupIndices(user.trail);
      for (const idx of indices) {
        const [tLat, tLng] = user.trail[idx];
        const time = user.trailTimes?.[idx];
        dotFeatures.push({
          type: "Feature",
          properties: {
            lat: tLat.toFixed(6),
            lng: tLng.toFixed(6),
            time: time ? new Date(time).toLocaleString() : "",
            user: userId,
          },
          geometry: { type: "Point", coordinates: [tLng, tLat] },
        });
      }

      // User marker
      const existing = existingIds.get(userId);
      if (existing) {
        existing.setLngLat(lngLat);
      } else {
        const el = document.createElement("div");
        el.innerHTML = `
          <div style="position:relative;width:28px;height:28px;cursor:pointer">
            <div style="position:absolute;inset:0;border-radius:50%;background:rgba(34,197,94,0.2);animation:pulse 2s infinite"></div>
            <div style="position:absolute;top:4px;left:4px;width:20px;height:20px;border-radius:50%;background:#22c55e;border:2.5px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,0.3);display:flex;align-items:center;justify-content:center">
              <span style="font-size:9px;font-weight:800;color:#fff;line-height:1">${userId.slice(0, 2).toUpperCase()}</span>
            </div>
          </div>`;

        const marker = new maplibregl.Marker({ element: el, anchor: "center" })
          .setLngLat(lngLat)
          .setPopup(
            new maplibregl.Popup({
              offset: 18,
              closeButton: false,
            }).setHTML(`
              <div style="padding:6px 10px;font-family:system-ui;min-width:120px">
                <div style="font-size:13px;font-weight:700;color:#18181b">${userId}</div>
                <div style="font-size:11px;color:#71717a;margin-top:2px">${lat.toFixed(5)}, ${lng.toFixed(5)}</div>
              </div>
            `)
          )
          .addTo(map);

        existingIds.set(userId, marker);
      }
    });

    // Update trail dots layer
    if (mapLoadedRef.current) {
      const source = map.getSource("trail-dots") as maplibregl.GeoJSONSource | undefined;
      if (source) {
        source.setData({
          type: "FeatureCollection",
          features: dotFeatures,
        });
      }
    }

    // Fit bounds only on first load
    if (hasPoints && !firstFitRef.current) {
      firstFitRef.current = true;
      if (Object.keys(users).length === 1) {
        const u = Object.values(users)[0];
        map.flyTo({ center: [u.data.lng, u.data.lat], zoom: 15, speed: 0.8 });
      } else {
        map.fitBounds(bounds, { padding: 60, maxZoom: 16, speed: 0.8 });
      }
    }
  }, [users]);

  return (
    <div className="rounded-xl overflow-hidden border border-zinc-800">
      <div ref={containerRef} className="w-full" style={{ height }} />
    </div>
  );
}
