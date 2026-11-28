"use client";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useRef } from "react";

// Mini-carte : cliquer pour placer le centre et remplir les coordonnées GPS
export default function ChoixPosition({ lat, lng, onChange }: { lat: number | null; lng: number | null; onChange: (lat: number, lng: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const carte = useRef<L.Map | null>(null);
  const m = useRef<L.CircleMarker | null>(null);
  useEffect(() => {
    if (!ref.current || carte.current) return;
    carte.current = L.map(ref.current).setView(lat && lng ? [lat, lng] : [7.54, -5.55], lat && lng ? 14 : 6);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "&copy; OpenStreetMap" }).addTo(carte.current);
    carte.current.on("click", (e: L.LeafletMouseEvent) => onChange(+e.latlng.lat.toFixed(6), +e.latlng.lng.toFixed(6)));
    return () => { carte.current?.remove(); carte.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!carte.current) return;
    m.current?.remove();
    if (lat && lng && !isNaN(lat) && !isNaN(lng)) m.current = L.circleMarker([lat, lng], { radius: 9, color: "#C8102E", fillOpacity: 0.7 }).addTo(carte.current);
  }, [lat, lng]);
  return <div ref={ref} className="h-72 rounded-lg border border-slate-300" />;
}
