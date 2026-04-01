"use client";

import { useRef, useEffect } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

export interface TrailPoint {
  lat: number;
  lng: number;
  time?: string;
}

interface SessionTrailMapProps {
  trail: TrailPoint[];
  height?: string;
}

const DARK_STYLE: maplibregl.StyleSpecification = {
  version: 8,
  name: "DeepHorizon Dark",
  sources: {
    "carto-dark": {
      type: "raster",
      tiles: [
        "https://a.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png",
        "https://b.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png",
        "https://c.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}@2x.png",
      ],
      tileSize: 256,
      maxzoom: 20,
      attribution: "&copy; OpenStreetMap &copy; CARTO",
    },
  },
  layers: [{ id: "base", type: "raster", source: "carto-dark" }],
  glyphs: "https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf",
};

const MIN_DOT_DIST = 0.0001;

function dedup(points: TrailPoint[]): TrailPoint[] {
  if (points.length <= 1) return points;
  const result: TrailPoint[] = [points[0]];
  for (let i = 1; i < points.length; i++) {
    const prev = result[result.length - 1];
    const dx = points[i].lat - prev.lat;
    const dy = points[i].lng - prev.lng;
    if (Math.sqrt(dx * dx + dy * dy) >= MIN_DOT_DIST) {
      result.push(points[i]);
    }
  }
  return result;
}

export function SessionTrailMap({
  trail,
  height = "280px",
}: SessionTrailMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current || trail.length === 0) return;

    const unique = dedup(trail);
    const startCoord: [number, number] = [trail[0].lng, trail[0].lat];
    const endCoord: [number, number] = [trail[trail.length - 1].lng, trail[trail.length - 1].lat];

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: DARK_STYLE,
      center: startCoord,
      zoom: 14,
      attributionControl: false,
    });
    mapRef.current = map;

    map.addControl(
      new maplibregl.NavigationControl({ showCompass: false }),
      "top-right"
    );

    map.on("load", () => {
      map.addSource("dots", {
        type: "geojson",
        data: {
          type: "FeatureCollection",
          features: unique.map((p) => ({
            type: "Feature" as const,
            properties: {
              lat: p.lat.toFixed(6),
              lng: p.lng.toFixed(6),
              time: p.time ? new Date(p.time).toLocaleString() : "",
            },
            geometry: { type: "Point" as const, coordinates: [p.lng, p.lat] },
          })),
        },
      });

      map.addLayer({
        id: "dots-glow",
        type: "circle",
        source: "dots",
        paint: {
          "circle-radius": 8,
          "circle-color": "#3b82f6",
          "circle-opacity": 0.15,
          "circle-blur": 1,
        },
      });

      map.addLayer({
        id: "dots-fill",
        type: "circle",
        source: "dots",
        paint: {
          "circle-radius": 4,
          "circle-color": "#3b82f6",
          "circle-opacity": 0.85,
          "circle-stroke-width": 1,
          "circle-stroke-color": "#1d4ed8",
          "circle-stroke-opacity": 0.5,
        },
      });

      // Click on dot → show popup
      map.on("click", "dots-fill", (e) => {
        const f = e.features?.[0];
        if (!f || f.geometry.type !== "Point") return;
        const coords = f.geometry.coordinates as [number, number];
        const { lat, lng, time } = f.properties as { lat: string; lng: string; time: string };
        new maplibregl.Popup({ offset: 8, closeButton: false })
          .setLngLat(coords)
          .setHTML(`
            <div style="padding:5px 8px;font-family:system-ui;font-size:11px;line-height:1.5">
              <div style="font-weight:700;color:#3b82f6">${lat}, ${lng}</div>
              ${time ? `<div style="color:#71717a">${time}</div>` : ""}
            </div>
          `)
          .addTo(map);
      });

      map.on("mouseenter", "dots-fill", () => { map.getCanvas().style.cursor = "pointer"; });
      map.on("mouseleave", "dots-fill", () => { map.getCanvas().style.cursor = ""; });

      const bounds = new maplibregl.LngLatBounds();
      unique.forEach((p) => bounds.extend([p.lng, p.lat]));
      map.fitBounds(bounds, { padding: 50, maxZoom: 16 });
    });

    // Start marker
    const startEl = document.createElement("div");
    startEl.innerHTML = `
      <div style="position:relative;width:18px;height:18px">
        <div style="position:absolute;inset:0;border-radius:50%;background:rgba(34,197,94,0.25);animation:pulse 2s infinite"></div>
        <div style="position:absolute;top:3px;left:3px;width:12px;height:12px;border-radius:50%;background:#22c55e;border:2px solid #fff;box-shadow:0 0 6px rgba(34,197,94,0.5)"></div>
      </div>`;
    new maplibregl.Marker({ element: startEl, anchor: "center" })
      .setLngLat(startCoord)
      .setPopup(new maplibregl.Popup({ offset: 12, closeButton: false }).setHTML(
        '<div style="font-size:11px;font-weight:600;color:#22c55e">Start</div>'
      ))
      .addTo(map);

    // End marker
    const endEl = document.createElement("div");
    endEl.innerHTML = `
      <div style="position:relative;width:18px;height:18px">
        <div style="position:absolute;top:3px;left:3px;width:12px;height:12px;border-radius:50%;background:#ef4444;border:2px solid #fff;box-shadow:0 0 6px rgba(239,68,68,0.5)"></div>
      </div>`;
    new maplibregl.Marker({ element: endEl, anchor: "center" })
      .setLngLat(endCoord)
      .setPopup(new maplibregl.Popup({ offset: 12, closeButton: false }).setHTML(
        '<div style="font-size:11px;font-weight:600;color:#ef4444">End</div>'
      ))
      .addTo(map);

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [trail]);

  if (trail.length === 0) return null;

  return <div ref={containerRef} className="w-full rounded-lg" style={{ height }} />;
}
