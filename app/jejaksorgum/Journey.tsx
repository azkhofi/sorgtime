"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { assetPath } from "@/lib/asset-path";
import { products, stages } from "./data";
import {
  Sprout,
  Droplets,
  Cuboid,
  Coffee,
  Wheat,
  CookingPot,
  Soup,
  Croissant,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ArrowUp,
} from "lucide-react";
import RegionMap from "./Map";

const processIcons = [
  [Sprout, Droplets, Cuboid, Coffee],
  [Wheat, CookingPot, Soup, Croissant],
];
function Plant({ ready }: { ready: boolean }) {
  const [selected, set] = useState(0);
  const controls = products.map((p, i) => (
    <button key={i} aria-pressed={i === selected} onClick={() => set(i)}>
      {p.name}
    </button>
  ));
  return (
    <section id="olahan">
      <div className="wrap">
        <h2>Satu tanaman. Dua cerita rasa.</h2>
        {ready && (
          <div className="product-pair">
            {products.map((product, i) => (
              <button
                key={product.name}
                onClick={() => {
                  set(i);
                  const target = document.getElementById("proses")!;
                  target.focus({ preventScroll: true });
                  target.scrollIntoView({
                    behavior: matchMedia("(prefers-reduced-motion: reduce)")
                      .matches
                      ? "instant"
                      : "smooth",
                  });
                }}
                aria-pressed={selected === i}
                aria-controls="proses"
              >
                <Image
                  src={assetPath(product.image)}
                  alt={product.alt}
                  width={750}
                  height={450}
                  sizes="(max-width: 740px) 94vw, 47vw"
                />
                <span>
                  <b>{product.name}</b>
                  <small>{product.flow}</small>
                </span>
                <ArrowUpRight />
              </button>
            ))}
          </div>
        )}
        <div id="proses" tabIndex={-1} className="plant-grid">
          <div className="plant" data-part={selected}>
            <svg viewBox="0 0 260 400" aria-hidden="true">
              <g stroke="#bebf7c" strokeWidth="1.6" fill="#819265">
                <path
                  d="M125 380 Q126 254 150 105 L155 104 Q135 258 134 380Z"
                  className="stem"
                />
                <path d="M130 312 Q98 172 6 240 Q74 204 130 338 M136 253 Q200 147 250 232 Q203 179 134 272 M140 197 Q61 170 64 74 Q81 144 140 185 M129 350 Q158 283 244 310 Q161 307 129 370" />
              </g>
              <g
                className="grain"
                stroke="#e8b77f"
                strokeWidth="1"
                fill="#ac542b"
              >
                {Array.from({ length: 130 }, (_, i) => {
                  const t = i / 130,
                    angle = i * 2.4;
                  return (
                    <ellipse
                      key={i}
                      cx={(
                        158 -
                        9 * t +
                        Math.sin(angle) * Math.sin(t * Math.PI) ** 0.55 * 24
                      ).toFixed(3)}
                      cy={(12 + t * 112 + Math.cos(angle) * 5).toFixed(3)}
                      rx={4.3}
                      ry={6}
                      transform="rotate(8 155 57)"
                    />
                  );
                })}
              </g>
            </svg>
            {ready && controls}
          </div>
          {products.map((p, i) => (
            <article key={i} hidden={ready && selected !== i}>
              <Image
                src={assetPath(p.image)}
                alt={p.alt}
                width={410}
                height={410}
                sizes="(max-width: 760px) 46vw, 30vw"
              />
              <div aria-live="polite">
                {ready && selected === i && (
                  <div className="switch">{controls}</div>
                )}
                <h3>{p.title}</h3>
                <ol className="process" aria-label="Proses pengolahan">
                  {p.flow.split(" → ").map((step, j) => {
                    const Icon = processIcons[i][j];
                    return (
                      <li key={step} style={{ animationDelay: j * 110 + "ms" }}>
                        <Icon aria-hidden="true" />
                        {step}
                        {j < 3 && <ArrowRight aria-hidden="true" />}
                      </li>
                    );
                  })}
                </ol>
                <p>{p.body}</p>
                <a className="pill" href={p.href}>
                  {p.cta}
                  <ArrowUpRight />
                </a>
              </div>
            </article>
          ))}
        </div>
        <aside>
          <h3>Kenali isi pesananmu</h3>
          <p>
            Punya alergi atau ingin tahu komposisi menu? Tanyakan bahan tiap
            varian sebelum memesan.
          </p>
          <Link href="/#lini-produk">Lihat menu</Link> ·{" "}
          <a href="mailto:hello@sorgtime.id">Hubungi kami</a>
        </aside>
      </div>
    </section>
  );
}

function orbit(i: number) {
  const a = (2 * Math.PI * i) / 5;
  return [500 + 356 * Math.sin(a), 510 - 356 * Math.cos(a)].map((n) =>
    Number(n.toFixed(3)),
  );
}
function Diagram({
  zoom,
  active,
  select,
  ready,
}: {
  zoom: boolean;
  active: number;
  select: (n: number) => void;
  ready: boolean;
}) {
  const [fx, fy] = orbit(active);
  const start = useRef<number[] | null>(null);
  const swiped = useRef(false);
  return (
    <div
      className="diagram"
      data-zoom={zoom}
      onTouchStart={(e) => {
        const t = e.touches[0];
        start.current = e.touches.length === 1 ? [t.clientX, t.clientY] : null;
        swiped.current = false;
      }}
      onTouchEnd={(e) => {
        if (!start.current) return;
        const t = e.changedTouches[0],
          dx = t.clientX - start.current[0],
          dy = t.clientY - start.current[1];
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) {
          swiped.current = true;
          select(active - Math.sign(dx));
        }
        start.current = null;
      }}
    >
      <div
        className="wheel"
        style={{
          transform: zoom
            ? "scale(2.12) translate(" +
              (50 - fx / 10) +
              "%, " +
              (50 - fy / 9.6) +
              "%)"
            : "none",
        }}
      >
        <svg viewBox="0 0 1000 960" aria-hidden="true">
          {stages.map((s, i) => (
            <path
              key={s.id}
              d={
                "M" +
                orbit(i + 0.38).join(" ") +
                " A356 356 0 0 1 " +
                orbit(i + 0.62).join(" ")
              }
              fill="none"
              stroke={i === active ? "#d48b17" : "#819265"}
              pathLength="1"
              className={i === active ? "drawing" : undefined}
              strokeWidth="12"
              strokeLinecap="round"
              markerEnd={i === active ? "url(#gold-tip)" : "url(#tip)"}
            />
          ))}
          <defs>
            {["tip", "gold-tip"].map((id, i) => (
              <marker
                key={id}
                id={id}
                orient="auto"
                markerUnits="userSpaceOnUse"
                markerWidth="33"
                markerHeight="38"
                refX="26"
                refY="19"
              >
                <path
                  d="M3 4 L30 19 L3 34Z"
                  fill={i ? "#d48b17" : "#819265"}
                  stroke={i ? "#d48b17" : "#819265"}
                  strokeWidth="3"
                />
              </marker>
            ))}
          </defs>
        </svg>
        <div className="center">
          <Image
            src={assetPath("/logo.png")}
            alt="Sorgtime"
            width={82}
            height={104}
          />
          <b>SORGTIME</b>
        </div>
        {stages.map((s, i) => {
          const [x, y] = orbit(i);
          return (
            <button
              key={s.id}
              disabled={!ready}
              tabIndex={zoom && i !== active ? -1 : 0}
              aria-pressed={active === i}
              style={{ left: x / 10 + "%", top: y / 9.6 + "%" }}
              onClick={(e) => {
                if (!swiped.current || !e.detail) select(i);
                swiped.current = false;
              }}
              onPointerDown={(e) => {
                if (e.pointerType === "mouse") swiped.current = false;
              }}
            >
              <Image
                src={assetPath("/jejak/" + s.id + ".webp")}
                alt={s.alt}
                fill
                sizes={
                  zoom
                    ? "(max-width: 760px) 64vw, 480px"
                    : "(max-width: 760px) 28vw, 220px"
                }
              />
              <span>{s.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
function indexFor(id: string | null) {
  return Math.max(
    0,
    stages.findIndex((s) => s.id === id),
  );
}
function syncScroll(n: number) {
  const section = document.getElementById("siklus")!;
  const panel = section.firstElementChild as HTMLElement;
  const offset = parseFloat(getComputedStyle(section).scrollMarginTop);
  const distance = section.offsetHeight - panel.offsetHeight;
  window.scrollTo({
    top:
      window.scrollY +
      section.getBoundingClientRect().top -
      offset +
      (distance * n) / 4,
    behavior: "instant",
  });
}
function updateUrl(n: number, push = false) {
  const url = "?tahap=" + stages[n].id + "#siklus";
  if (push) history.pushState(null, "", url);
  else history.replaceState(history.state, "", url);
}

export default function Journey() {
  const [ready, setReady] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [region, choose] = useState("35");
  const [active, setActive] = useState(0);
  const [announcement, announce] = useState("");
  const cycle = useRef<HTMLElement>(null);
  const last = useRef(-1);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => {
    if (!ready) return;
    const header = document.getElementById("header")!;
    const section = cycle.current!,
      panel = section.firstElementChild as HTMLElement;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    function measure() {
      section
        .closest("main")!
        .style.setProperty("--header", header.offsetHeight + "px");
      const available = window.innerHeight - header.offsetHeight;
      section.classList.toggle(
        "pinned",
        !motion.matches &&
          available >= 760 &&
          window.innerWidth >= 1000 &&
          panel.scrollHeight <= available + 2,
      );
    }
    function restore() {
      if (location.hash === "#siklus") {
        const n = indexFor(new URLSearchParams(location.search).get("tahap"));
        last.current = n;
        setActive(n);
        syncScroll(n);
      } else if (location.hash)
        document
          .getElementById(location.hash.slice(1))
          ?.scrollIntoView({ behavior: "instant" });
    }
    let restoring = true;
    const initialHash = location.hash;
    measure();
    restore();
    // Wait for the initial fragment jump and the final font metrics.
    let cancelled = false;
    document.fonts.ready.then(() =>
      requestAnimationFrame(() => {
        if (cancelled) return;
        measure();
        if (initialHash === location.hash) restore();
        restoring = false;
      }),
    );
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    observer.observe(panel);
    function scroll() {
      if (restoring || !section.classList.contains("pinned")) return;
      const top = section.getBoundingClientRect().top;
      const distance = section.offsetHeight - panel.offsetHeight;
      const progress =
        (parseFloat(getComputedStyle(section).scrollMarginTop) - top) /
        distance;
      if (progress < -0.05 || progress > 1.05) return;
      const n = Math.round(Math.max(0, Math.min(1, progress)) * 4);
      if (n !== last.current) {
        last.current = n;
        setActive(n);
        if (location.hash === "#siklus") updateUrl(n);
      }
    }
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("hashchange", restore);
    window.addEventListener("popstate", restore);
    motion.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      cancelled = true;
      observer.disconnect();
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("hashchange", restore);
      window.removeEventListener("popstate", restore);
      motion.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, [ready]);
  function select(index: number, push = false) {
    const n = (index + 5) % 5;
    setActive(n);
    last.current = n;
    announce(
      stages[n].meaning + ". " + stages[n].title + ". " + stages[n].body,
    );
    updateUrl(n, push);
    if (push || cycle.current?.classList.contains("pinned")) syncScroll(n);
    if (push) cycle.current?.focus({ preventScroll: true });
  }
  function back() {
    history.pushState(null, "", location.pathname + "#peta");
    document.getElementById("peta")!.scrollIntoView({ behavior: "instant" });
    document
      .querySelector<HTMLElement>("#peta [aria-pressed=true]")
      ?.focus({ preventScroll: true });
  }
  return (
    <>
      <RegionMap
        selected={region}
        choose={choose}
        ready={ready}
        openStage={(id) => select(indexFor(id), true)}
      />
      <Plant ready={ready} />
      <div className="mission">
        <p>Dari ladang ke mejamu, lalu kembali ke musim tanam berikutnya.</p>
        <a href="#siklus" className="round" aria-label="Buka siklus">
          ↓
        </a>
      </div>
      <section
        id="siklus"
        ref={cycle}
        tabIndex={-1}
        aria-labelledby="cycle-title"
        onKeyDown={(e) => {
          if (e.key === "Escape") setZoom(false);
          if (
            !e.altKey &&
            !e.metaKey &&
            ["ArrowLeft", "ArrowRight"].includes(e.key)
          ) {
            e.preventDefault();
            select(active + (e.key === "ArrowRight" ? 1 : -1));
          }
        }}
      >
        <div className="wrap cycle">
          <div className="cycle-copy">
            <div className="lead">
              <h2 id="cycle-title">Sorgtime Impact Cycle</h2>
              <p>Pilih foto untuk mengikuti siklusnya.</p>
              {ready && (
                <button
                  className="focus-mode"
                  aria-pressed={zoom}
                  onClick={() => setZoom(!zoom)}
                >
                  {zoom ? "Lihat seluruh siklus" : "Perbesar tahap"}
                </button>
              )}
            </div>

            <div className="narrative">
              {stages.map((s, i) => (
                <article key={s.id} hidden={ready && active !== i}>
                  <span className="phase">{s.meaning}</span>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </article>
              ))}
              <span className="sr-only" aria-live="polite">
                {announcement}
              </span>
            </div>
            {ready && (
              <div className="controls">
                <button
                  aria-label="Tahap sebelumnya"
                  onClick={() => select(active - 1)}
                >
                  <ArrowLeft />
                </button>
                {stages.map((s, i) => (
                  <button
                    key={s.id}
                    aria-label={s.label}
                    aria-pressed={active === i}
                    onClick={() => select(i)}
                  />
                ))}
                <button
                  aria-label="Tahap berikutnya"
                  onClick={() => select(active + 1)}
                >
                  <ArrowRight />
                </button>
              </div>
            )}
            <a
              className="return"
              href="#peta"
              onClick={(e) => {
                e.preventDefault();
                back();
              }}
            >
              Kembali ke peta <ArrowUp />
            </a>
          </div>
          <Diagram zoom={zoom} active={active} select={select} ready={ready} />
        </div>
      </section>
      <p className="credit">
        Ilustrasi suasana pertanian dan pengolahan sorgum
      </p>
      <section className="season">
        <div className="wrap">
          <span className="eyebrow">Musim tanam berikutnya</span>
          <h2>Sorgtime Sustainability</h2>
          <p>
            Sebelum menanam, petani perlu memperkirakan berapa banyak yang bisa
            dijual. Siapa yang akan membeli hasil panen mereka?
          </p>
          <p>
            Kami ingin memakai pola pesanan di gerai untuk membicarakan
            kebutuhan bahan bersama pengolah dan petani sebelum musim tanam
            berikutnya.
          </p>
        </div>
      </section>
      <section id="dampak" className="wrap">
        <h2>Apa yang terjadi setelah kamu memesan?</h2>
        <svg viewBox="0 0 200 74" aria-hidden="true">
          <path
            d="M2 14 Q196 -8 186 35 T36 53 M55 37 L34 53 L51 70"
            stroke="#819265"
            strokeWidth="3"
            fill="none"
          />
        </svg>
        <article>
          <h3>Di menu hari ini</h3>
          <p>
            Kami menggunakan gula sorgum lokal pada kopi gula sorgum dan tepung
            sorgum dalam adonan roti C’rack. Dua olahan ini memperkenalkan
            sorgum lewat kebiasaan sehari-hari.
          </p>
        </article>
        <article>
          <h3>Rencana kami untuk musim berikutnya</h3>
          <p>
            Jika pesanan berulang, kami bisa membandingkan kebutuhan gula dan
            tepung dengan stok yang ada. Perkiraan itu membantu kami membahas
            jumlah dan waktu pembelian. Pesanan bahan baru pasti setelah
            disepakati bersama.
          </p>
          <a
            href="#peta"
            onClick={(e) => {
              e.preventDefault();
              choose("64");
              back();
            }}
          >
            Mengapa pembeli tetap penting? <ArrowUp />
          </a>
        </article>
      </section>
    </>
  );
}
