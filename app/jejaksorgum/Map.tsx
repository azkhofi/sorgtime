import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  Plus,
  Minus,
  LocateFixed,
  ArrowDown,
  Map as MapIcon,
  List,
} from "lucide-react";
import { assetPath } from "@/lib/asset-path";
import regions from "./regions.json";
import provinces from "./provinces.json";
import points from "./points.json";
import {
  Factory,
  Sprout,
  Tractor,
  Wheat,
  CookingPot,
  Handshake,
  Utensils,
} from "lucide-react";
import { verifiedSupply } from "./data";

function point(code: string) {
  // Natural Earth, equirectangular. Last pair sets the end of the leader line.
  const [, lon, lat, x, y] = points[code as keyof typeof points].map(Number);
  return { cx: (lon - 94) * 20, cy: (7 - lat) * 20, x, y };
}
const regionalIcons = {
  "35": Factory,
  "36": Sprout,
  "32": Tractor,
  "33": Wheat,
  "61": CookingPot,
  "64": Handshake,
  "53": Utensils,
};
function RegionSymbol({ code }: { code: string }) {
  const Icon = regionalIcons[code as keyof typeof regionalIcons];
  return Icon ? <Icon aria-hidden="true" className="region-symbol" /> : null;
}
const ntt = regions.find((r) => r.kode === "53")!;
const harvest = ntt.statistikProvinsi!;
const supply = verifiedSupply.filter((s) => s.approved && s.publicEvidence);
function Origins() {
  const [filter, setFilter] = useState<string>(supply[0]?.ingredient);
  return (
    <details>
      <summary>Asal bahan Sorgtime</summary>
      <select
        aria-label="Jenis bahan"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        {Array.from(new Set(supply.map((s) => s.ingredient))).map((k) => (
          <option key={k}>{k}</option>
        ))}
      </select>
      {supply
        .filter((s) => s.ingredient === filter)
        .map((s) => (
          <p key={s.publicEvidence}>
            Budidaya di {s.farm} · Pengolah di {s.processor} · Gerai di{" "}
            {s.store} · <a href={s.publicEvidence}>Sumber</a>
          </p>
        ))}
    </details>
  );
}
export default function RegionMap({
  selected,
  choose,
  openStage,
  ready,
}: {
  selected: string;
  choose: (code: string) => void;
  openStage: (id: string) => void;
  ready: boolean;
}) {
  const [list, setList] = useState(false);
  const [failed, setFailed] = useState(false);
  const [zoom, setZoom] = useState(1);
  const viewport = useRef<HTMLDivElement>(null);
  const centerMap = useCallback(() => {
    const el = viewport.current;
    if (!el || zoom === 1) return;
    const { x, y, cx, cy } = point(selected);
    el.scrollTo({
      left: (el.scrollWidth * (x + cx)) / 2000 - el.clientWidth / 2,
      top: (el.scrollHeight * (y + cy)) / 1000 - el.clientHeight / 2,
      behavior: "instant",
    });
  }, [zoom, selected]);
  useEffect(() => {
    const el = viewport.current;
    if (!el || zoom === 1) return;
    const observer = new ResizeObserver(centerMap);
    observer.observe(el);
    centerMap();
    return () => observer.disconnect();
  }, [zoom, centerMap, list, failed]);
  const [highlight, setHighlight] = useState("");

  const current = regions.find((r) => r.kode === selected) ?? regions[0];
  const format = (n: number) =>
    n.toLocaleString("id-ID", {
      minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    });
  return (
    <section id="peta" className="wrap">
      <h2>Indonesia Sorghum Map</h2>
      <p>
        <b>Sorgum tumbuh di mana saja?</b> Dari varietas lokal Wonogiri sampai
        olahan rumahan di Entikong, setiap daerah punya cerita sendiri. Pilih
        satu wilayah untuk mengenalnya.
      </p>
      {ready && !failed && (
        <div className="switch">
          <button aria-pressed={!list} onClick={() => setList(false)}>
            <MapIcon />
            Peta
          </button>
          <button aria-pressed={list} onClick={() => setList(true)}>
            <List />
            Daftar
          </button>
        </div>
      )}
      <div
        className="atlas-track"
        data-map={ready && !list && !failed && zoom === 1}
      >
        <div className="atlas">
          <div>
            {!failed && !list && (
              <>
                <div
                  className="map-window"
                  data-expanded={zoom > 1}
                  ref={viewport}
                >
                  <div
                    style={{ width: zoom * 100 + "%" }}
                    className="geo"
                    role="group"
                    aria-label="Peta cerita sorgum Indonesia"
                  >
                    <Image
                      src={assetPath("/jejak/indonesia.svg")}
                      alt="Indonesia dari Sumatra sampai Papua"
                      unoptimized
                      fill
                      onError={() => setFailed(true)}
                    />
                    {ready && (
                      <>
                        <svg viewBox="0 0 1000 500" aria-hidden="true">
                          {regions.map((r, i) => (
                            <path
                              key={r.kode}
                              className="province"
                              d={provinces[r.kode as keyof typeof provinces]}
                              fill={
                                selected === r.kode
                                  ? "#334933"
                                  : highlight === r.kode
                                    ? "#ecac4a"
                                    : [
                                        "#a05749",
                                        "#8a3d2f",
                                        "#d18a59",
                                        "#95754c",
                                        "#71634d",
                                        "#7d8856",
                                        "#996653",
                                      ][i]
                              }
                              stroke="white"
                              strokeWidth="1"
                              onMouseEnter={() => setHighlight(r.kode)}
                              onMouseLeave={() => setHighlight("")}
                              onClick={() => choose(r.kode)}
                            />
                          ))}

                          {regions.map((r) => {
                            const { cx, cy, x, y } = point(r.kode);
                            return (
                              <g
                                key={r.kode}
                                pointerEvents="none"
                                stroke="#313f2e"
                                strokeWidth="2"
                              >
                                <line x1={cx} y1={cy} x2={x} y2={y} />
                                <circle cx={cx} cy={cy} r={5} fill="#ffbd51" />
                              </g>
                            );
                          })}
                        </svg>
                        {regions.map((r) => {
                          const { x, y } = point(r.kode);
                          return (
                            <button
                              key={r.kode}
                              className="pin"
                              data-highlight={highlight === r.kode}
                              onMouseEnter={() => setHighlight(r.kode)}
                              onMouseLeave={() => setHighlight("")}
                              style={{ left: x / 10 + "%", top: y / 5 + "%" }}
                              aria-pressed={selected === r.kode}
                              aria-label={r.provinsi}
                              onClick={() => choose(r.kode)}
                            >
                              <span>{r.provinsi}</span>
                            </button>
                          );
                        })}
                      </>
                    )}
                  </div>
                </div>
                {ready && (
                  <div className="zoom-bar">
                    <button
                      aria-label="Perkecil peta"
                      disabled={zoom === 1}
                      onClick={() => setZoom(zoom - 0.5)}
                    >
                      <Minus />
                    </button>
                    <button
                      aria-label="Tampilkan seluruh Indonesia"
                      onClick={() => setZoom(1)}
                    >
                      <LocateFixed />
                      {Math.round(zoom * 100)}%
                    </button>
                    <button
                      aria-label="Perbesar peta"
                      disabled={zoom === 2.5}
                      onClick={() => setZoom(zoom + 0.5)}
                    >
                      <Plus />
                    </button>
                  </div>
                )}
              </>
            )}
            {ready && (failed || list) && (
              <div className="places">
                {regions.map((r) => (
                  <button
                    key={r.kode}
                    aria-pressed={selected === r.kode}
                    onClick={() => choose(r.kode)}
                  >
                    {r.provinsi}
                  </button>
                ))}
              </div>
            )}
            {ready && !failed && !list && (
              <select
                aria-label="Pilih wilayah"
                value={selected}
                onChange={(e) => choose(e.target.value)}
              >
                {regions.map((r) => (
                  <option key={r.kode} value={r.kode}>
                    {r.provinsi}
                  </option>
                ))}
              </select>
            )}
            <p className="legend">
              Peta ini menampilkan tujuh wilayah pengembangan pilihan dari
              kajian BKPM dan BRIN tahun 2023. Beberapa titik peta merupakan daftar pemasok Sorgtime.
            </p>
          </div>
          <div className="stories" aria-live="polite">
            {regions
              .filter((r) => !ready || selected === r.kode)
              .map((r) => (
                <article key={r.kode} className="story-panel">
                  <RegionSymbol code={r.kode} />
                  <span className="eyebrow">{r.provinsi}</span>
                  <p>{r.lokasi}</p>
                  <h3>{r.judul}</h3>
                  <p>{r.cerita}</p>
                  <div>
                    {r.sumber.map((s) => (
                      <a href={s.url} key={s.url}>
                        {s.nama}
                      </a>
                    ))}
                  </div>
                  <a
                    className="pill"
                    href={"?tahap=" + r.tahap + "#siklus"}
                    onClick={(e) => {
                      e.preventDefault();
                      openStage(r.tahap);
                    }}
                  >
                    {r.kode === "64"
                      ? "Mengapa pesanan berikutnya penting?"
                      : "Lihat tahap terkait"}{" "}
                    <ArrowDown />
                  </a>
                </article>
              ))}
          </div>
        </div>
      </div>
      <div className="stats">
        <strong>7 wilayah pilihan</strong>
        <a
          href="#sumber"
          onClick={() => {
            (document.getElementById("sumber") as HTMLDetailsElement).open =
              true;
          }}
        >
          Cara membaca data ↗
        </a>
        {ready && (
          <button onClick={() => choose("53")}>Bandingkan panen NTT ↓</button>
        )}
      </div>
      {(!ready || current.statistikProvinsi) && (
        <div className="harvest" aria-live="polite">
          <h3>Panen sorgum di Provinsi Nusa Tenggara Timur</h3>
          <table>
            <thead>
              <tr>
                <th>Tahun</th>
                <th>Luas panen</th>
                <th>Produksi</th>
              </tr>
            </thead>
            <tbody>
              {harvest.map((s) => (
                <tr key={s.tahun}>
                  <th scope="row">{s.tahun}</th>
                  {(["luasPanenHa", "produksiTon"] as const).map((field) => (
                    <td key={field}>
                      {format(s[field])}{" "}
                      {field === "luasPanenHa" ? "ha" : "ton"}
                      <span aria-hidden="true" className="bar">
                        <i
                          style={{
                            width:
                              (s[field] /
                                Math.max(...harvest.map((row) => row[field]))) *
                                100 +
                              "%",
                          }}
                        />
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            Setiap kolom membandingkan dua tahun dengan satuan yang sama. Pada
            2025, hasil per hektare meningkat, sedangkan luas panen dan total
            produksi menurun.
          </p>
          <a href={ntt.sumber[0].url}>
            Satu Data NTT sebagaimana dirangkum Dinas Pertanian dan Ketahanan
            Pangan NTT pada 25 September 2026
          </a>
        </div>
      )}
      {supply.length > 0 && <Origins />}
    </section>
  );
}
