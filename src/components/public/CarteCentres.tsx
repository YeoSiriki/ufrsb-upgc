"use client";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useRef } from "react";
import type { CentrePublic } from "@/lib/data";
import { CENTRE_CI } from "@/lib/geo";

const icone = (couleur: string, actif = false) =>
  L.divIcon({
    className: "",
    html: `<svg width="${actif ? 38 : 30}" height="${actif ? 50 : 40}" viewBox="0 0 24 32" aria-hidden="true"><path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 20 12 20s12-11 12-20C24 5.4 18.6 0 12 0Z" fill="${couleur}" stroke="#fff" stroke-width="2"/><circle cx="12" cy="12" r="4.5" fill="#fff"/></svg>`,
    iconSize: actif ? [38, 50] : [30, 40],
    iconAnchor: actif ? [19, 50] : [15, 40],
    popupAnchor: [0, -36],
  });

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export default function CarteCentres({ centres, selection, onSelect, position }: { centres: CentrePublic[]; selection: string | null; onSelect: (id: string) => void; position: [number, number] | null }) {
  const ref = useRef<HTMLDivElement>(null);
  const carte = useRef<L.Map | null>(null);
  const couche = useRef<L.LayerGroup | null>(null);
  const marqueurs = useRef<Map<string, L.Marker>>(new Map());
  const moi = useRef<L.CircleMarker | null>(null);

  useEffect(() => {
    if (!ref.current || carte.current) return;
    carte.current = L.map(ref.current, { scrollWheelZoom: false }).setView(CENTRE_CI, 7);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">contributeurs OpenStreetMap</a>',
    }).addTo(carte.current);
    couche.current = L.layerGroup().addTo(carte.current);
    carte.current.on("focus", () => carte.current?.scrollWheelZoom.enable());
    carte.current.on("blur", () => carte.current?.scrollWheelZoom.disable());
    return () => { carte.current?.remove(); carte.current = null; };
  }, []);

  useEffect(() => {
    if (!carte.current || !couche.current) return;
    couche.current.clearLayers();
    marqueurs.current.clear();
    centres.forEach((c) => {
      const m = L.marker([c.latitude, c.longitude], { icon: icone("#C8102E"), title: c.nom, alt: c.nom })
        .bindPopup(`<strong>${esc(c.nom)}</strong><br>${esc(c.type)}<br>${esc(c.ville)} — ${esc(c.region)}<br><a href="#centre-${esc(c.id)}">Voir la fiche</a>`)
        .on("click", () => onSelect(c.id));
      m.addTo(couche.current!);
      marqueurs.current.set(c.id, m);
    });
    if (centres.length) {
      const b = L.latLngBounds(centres.map((c) => [c.latitude, c.longitude] as [number, number]));
      if (position) b.extend(position);
      carte.current.fitBounds(b, { padding: [40, 40], maxZoom: 13 });
    }
  }, [centres, onSelect, position]);

  useEffect(() => {
    marqueurs.current.forEach((m, id) => {
      m.setIcon(icone("#C8102E", id === selection));
    });
    if (selection) {
      const m = marqueurs.current.get(selection);
      if (m && carte.current) { carte.current.setView(m.getLatLng(), Math.max(carte.current.getZoom(), 13)); m.openPopup(); }
    }
  }, [selection, centres]);

  useEffect(() => {
    if (!carte.current) return;
    moi.current?.remove();
    if (position) moi.current = L.circleMarker(position, { radius: 9, color: "#1E4E8C", fillColor: "#1E4E8C", fillOpacity: 0.6 }).bindTooltip("Votre position").addTo(carte.current);
  }, [position]);

  return <div ref={ref} className="h-full w-full rounded-2xl" role="application" aria-label="Carte interactive des centres de dépistage en Côte d'Ivoire" tabIndex={0} />;
}
