import type { Metadata } from "next";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/marketing/Navbar";
import { FooterTuku } from "@/components/marketing/FooterTuku";
import { assetPath } from "@/lib/asset-path";
import { impactMetrics } from "./data";
import regions from "./regions.json";
import Contact from "./Contact";
import Opening from "./Opening";
import Journey from "./Journey";
import "./jejak.css";
import "./editorial.css";

const title = "Jejak Sorgum Indonesia | Sorgtime";
const description =
  "Jelajahi tujuh cerita sorgum Indonesia, dari petani dan pengolah hingga kopi gula sorgum Sorgtime dan roti C’rack.";
const url = "https://sorgtime.com/jejaksorgum";
export const metadata: Metadata = {
  title,
  description,
  keywords: ["sorgum", "Sorgtime", "C’rack", "Indonesia Sorghum Map"],

  openGraph: {
    title,
    description,
    url,
    locale: "id_ID",
    siteName: "Sorgtime",
    type: "website",
    images: ["/sorgtime/coverweb.png"],
  },
};
const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Sorgtime",
      item: "https://sorgtime.com/",
    },
    { "@type": "ListItem", position: 2, name: "Jejak Sorgum", item: url },
  ],
};

function Sources() {
  return (
    <details id="sumber" className="wrap">
      <summary>Sumber dan cara membaca data</summary>
      <h3>Cara membaca data</h3>
      <p>
        Riset 23 Desember 2026. Tujuh wilayah pilihan mengikuti{" "}
        <a href="https://ppid.bkpm.go.id/wp-content/uploads/2024/10/2.-Eksum-Kajian-Sorgum-2023-1.pdf#page=2">
          kajian BKPM dan BRIN tahun 2023, hlm. 1
        </a>
        . Cakupan ini tidak mewakili seluruh daerah penanam atau peringkat
        produksi. Tahun pada tautan cerita menunjukkan tahun publikasi
        masing-masing sumber.
      </p>
      <p>
        Luas tanam menghitung lahan yang ditanami. Luas panen menghitung lahan
        yang dipanen dalam periode pelaporan. Data panen NTT mencakup seluruh
        provinsi.
      </p>
      <ul>
        {regions.map((r) => (
          <li key={r.kode}>
            {r.lokasi} ·{" "}
            {r.sumber.map((s) => (
              <a key={s.url} href={s.url}>
                {s.nama}{" "}
              </a>
            ))}
          </li>
        ))}
      </ul>
      <h3>Pengolahan dan rantai pangan</h3>
      <a href="https://repository.pertanian.go.id/handle/123456789/20035">
        Kementerian Pertanian, Sorgum, Inovasi Teknologi dan Pengembangan, hlm.
        8
      </a>{" "}
      ·{" "}
      <a href="https://pascapanen.brmp.pertanian.go.id/index.php/berita/gula-sorgum-manis-alami-dari-sorgum-nusantara">
        BRMP Pascapanen, gula sorgum
      </a>{" "}
      ·{" "}
      <a href="https://www.fao.org/sustainable-food-value-chains/framework/en">
        FAO, rantai nilai pangan berkelanjutan
      </a>
      <h3>Peta dan visual</h3>
      <p>
        Siluet Indonesia diadaptasi dari{" "}
        <a href="https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-countries/">
          Natural Earth 1:10m, Admin 0 Countries
        </a>{" "}
        (domain publik). Titik mewakili kabupaten, bukan kebun. Acuan batas 2020
        dari BPS, World Food Programme dan OCHA ROAP melalui{" "}
        <a href="https://www.geoboundaries.org/api/current/gbOpen/IDN/ADM2/">
          geoBoundaries
        </a>{" "}
        (
        <a href="https://creativecommons.org/licenses/by/3.0/igo/">
          CC BY 3.0 IGO
        </a>
        ).
      </p>
      <p>
        Sorotan provinsi mengikuti batas 2017 ©{" "}
        <a href="https://www.openstreetmap.org/copyright">
          kontributor OpenStreetMap
        </a>{" "}
        dan Wambacher, disederhanakan dari{" "}
        <a href="https://www.geoboundaries.org/api/current/gbOpen/IDN/ADM1/">
          geoBoundaries
        </a>{" "}
        dengan lisensi{" "}
        <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL 1.0</a>.
        Warna membedakan wilayah dan tidak menunjukkan produksi.
      </p>
      <p>
        Foto produk dan logo © Sorgtime. Panorama ladang dan adegan meracik kopi
        pada pembuka merupakan ilustrasi AI. Ilustrasi suasana pertanian dan
        pengolahan sorgum dibuat dengan AI dari seri East Java Sorghum, From
        Field to Table. Tokoh dalam ilustrasi tidak mewakili pemasok kami.
      </p>
    </details>
  );
}

export default function Page() {
  const metrics = impactMetrics.filter((m) => m.approved && m.source);
  return (
    <>
      {/* Keep canonical slashless even when static export normalizes metadata URLs. */}
      <link rel="canonical" href={url} />
      <Navbar journey />
      <main className="jejak">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
        />
        <Opening />
        <Journey />
        {metrics.length > 0 && (
          <section className="wrap">
            <h2>Jejak Sorgtime dalam angka</h2>
            {metrics.map((m) => (
              <p key={m.id}>
                {m.definition} · {m.value.toLocaleString("id-ID")} {m.unit} ·{" "}
                {m.period} · {m.scope} ·{" "}
                <a href={m.source}>Diperiksa {m.checked}</a>
              </p>
            ))}
          </section>
        )}
        <section id="kolaborasi">
          <div className="pathways">
            <div className="wrap">
              <h2>Ambil bagian dalam perjalanan sorgum.</h2>
              <div className="path-grid">
                {[
                  [
                    "Untuk kamu",
                    "Pilih kopi atau roti",
                    "#olahan",
                    "/jejak/nourish.webp",
                  ],
                  [
                    "Petani dan pengolah",
                    "Perkenalkan hasil panen",
                    "#panen",
                    "/jejak/malai.webp",
                  ],
                  [
                    "Mitra gerai",
                    "Pelajari kemitraan",
                    "/kemitraan/",
                    "/sorgtime/infofranchise/assets/kemitraan-hero-v2.webp",
                  ],
                ].map(([title, cta, href, image]) => (
                  <a href={href} key={href}>
                    <Image
                      src={assetPath(image)}
                      alt=""
                      fill
                      sizes="(max-width: 760px) 92vw, 31vw"
                    />
                    <span>
                      <b>{title}</b>
                      <small>{cta}</small>
                    </span>
                    <ArrowUpRight />
                  </a>
                ))}
              </div>
              <Link href="/#lokasi" className="stores-link">
                Cari gerai <ArrowUpRight />
              </Link>
            </div>
          </div>
          <div className="wrap" id="panen">
            <div>
              <h3>Perkenalkan hasil panen</h3>
              <p>
                Ceritakan bahan yang kamu olah atau tanam dan kapan musim
                panennya.
              </p>
              <a href="mailto:hello@sorgtime.id?subject=Kolaborasi%20Sorgum">
                hello@sorgtime.id
              </a>
            </div>
            <Contact />
          </div>
        </section>
        <Sources />
      </main>
      <FooterTuku />
    </>
  );
}
