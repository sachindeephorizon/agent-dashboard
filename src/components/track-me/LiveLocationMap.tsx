"use client";

import { useRef, useEffect } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

/* ══════════════════════════════════════════════════════════════════
   Props
   ══════════════════════════════════════════════════════════════════ */
export interface LiveLocationMapProps {
  latitude: number;
  longitude: number;
  label?: string;
  height?: string;
  zoom?: number;
}

/* ══════════════════════════════════════════════════════════════════
   Dark style with full place-name labels
   Uses CARTO dark base + labels-only overlay so streets,
   neighbourhoods, landmarks, POIs are all visible.
   ══════════════════════════════════════════════════════════════════ */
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

/* ══════════════════════════════════════════════════════════════════
   Component
   ══════════════════════════════════════════════════════════════════ */
export function LiveLocationMap({
  latitude,
  longitude,
  label,
  height = "320px",
  zoom = 15,
}: LiveLocationMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markerRef = useRef<maplibregl.Marker | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    /* ── static marker DOM ───────────────────────────────────── */
    const createMarkerEl = () => {
      const wrapper = document.createElement("div");
      wrapper.className = "llm-marker-wrapper";
      wrapper.innerHTML = `
        <div class="llm-marker-dot">
          <div class="llm-marker-inner"></div>
        </div>
      `;
      return wrapper;
    };

    /* ── init map ─────────────────────────────────────────────── */
    const map = new maplibregl.Map({
      container: containerRef.current,
      style: OSM_STYLE,
      center: [longitude, latitude],
      zoom,
      maxZoom: 30,
      pitch: 25,
      bearing: -8,
      attributionControl: false,
    });

    mapRef.current = map;

    /* controls */
    map.addControl(new maplibregl.NavigationControl({ showCompass: true }), "top-right");
    map.addControl(new maplibregl.ScaleControl({ maxWidth: 120 }), "bottom-left");

    /* ── pulsing marker ───────────────────────────────────────── */
    const el = createMarkerEl();
    const marker = new maplibregl.Marker({ element: el, anchor: "center" })
      .setLngLat([longitude, latitude])
      .addTo(map);

    if (label) {
      marker.setPopup(
        new maplibregl.Popup({
          offset: 18,
          closeButton: false,
          className: "llm-popup",
        }).setHTML(`
          <div class="llm-popup-content">
            <div class="llm-popup-dot"></div>
            <span>${label}</span>
          </div>
        `)
      );
    }

    markerRef.current = marker;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []); // mount once

  /* ── sync position prop changes ───────────────────────────── */
  useEffect(() => {
    if (!mapRef.current) return;
    mapRef.current.flyTo({
      center: [longitude, latitude],
      zoom,
      speed: 0.8,
      curve: 1.2,
    });
    markerRef.current?.setLngLat([longitude, latitude]);
  }, [latitude, longitude, zoom]);

  return <div ref={containerRef} className="w-full rounded-lg" style={{ height }} />;
}
