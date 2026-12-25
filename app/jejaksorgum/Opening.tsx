"use client";

import Image from "next/image";
import { useState, useRef } from "react";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { assetPath } from "@/lib/asset-path";
import { products } from "./data";

const slides = [
  {
    image: "/jejak/ladang.webp",
    label: "Dari ladang ke meja",
    title: "Jejak Sorgum",
    text: "Apa yang menghubungkan segelas kopi dan sepotong roti? Di Sorgtime, jawabannya tumbuh di ladang.",
    alt: "Ilustrasi petani memegang malai sorgum merah di ladang",
  },
  {
    image: "/jejak/seduh.webp",
    label: "Dari batang sorgum",
    title: products[0].alt,
    text: products[0].body,
    alt: "Ilustrasi gula sorgum yang dituang ke dalam kopi dingin",
  },
  {
    image: products[1].image,
    label: "Dari biji sorgum",
    title: "Bakery dan Pastry C’rack",
    text: products[1].body,
    alt: products[1].alt,
  },
];

export default function Opening() {
  const [index, setIndex] = useState(0);
  const touch = useRef<number[] | null>(null);
  const slide = slides[index];
  const move = (step: number) =>
    setIndex((i) => (i + step + slides.length) % slides.length);
  return (
    <>
      <section
        id="cerita"
        data-slide={index}
        aria-label="Cerita pembuka"
        onKeyDown={(e) => {
          if (!e.altKey && ["ArrowRight", "ArrowLeft"].includes(e.key)) {
            e.preventDefault();
            const step = e.key === "ArrowRight" ? 1 : -1;
            move(step);
            const frames =
              e.currentTarget.querySelectorAll<HTMLButtonElement>(
                ".frames button",
              );
            if (e.target instanceof Element && e.target.closest(".frames"))
              frames[(index + step + frames.length) % frames.length]?.focus({
                preventScroll: true,
              });
          }
        }}
        onTouchStart={(e) => {
          const t = e.touches[0];
          touch.current =
            e.touches.length === 1 ? [t.clientX, t.clientY] : null;
        }}
        onTouchEnd={(e) => {
          if (!touch.current) return;
          const t = e.changedTouches[0],
            x = t.clientX - touch.current[0],
            y = t.clientY - touch.current[1];
          if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y) * 1.5)
            move(-Math.sign(x));
          touch.current = null;
        }}
      >
        {slides.map((item, i) => (
          <Image
            src={assetPath(item.image)}
            alt={item.alt}
            fill
            key={item.image}
            priority={i === 0}
            aria-hidden={index !== i}
            data-photo={i}
            className="cover-photo"
            sizes="(max-width: 760px) 200vw, 100vw"
          />
        ))}
        <div className="wrap">
          <div className="slide-copy" aria-live="polite">
            <span className="eyebrow">{slide.label}</span>
            <h1 className={index === 0 ? "" : "sr-only"}>Jejak Sorgum</h1>
            {index !== 0 && <h2>{slide.title}</h2>}
            <p key={index}>{slide.text}</p>
          </div>
          <div className="actions">
            <a className="pill" href="#peta">
              Jelajahi peta <ArrowDown />
            </a>
            <a href="#siklus">
              Lihat siklus <ArrowDown />
            </a>
          </div>
          <div className="filmstrip">
            <div className="frames">
              {slides.map((s, i) => (
                <button
                  key={s.title}
                  aria-pressed={index === i}
                  onClick={() => setIndex(i)}
                >
                  <Image
                    src={assetPath(s.image)}
                    width={90}
                    height={62}
                    alt=""
                  />
                  <span>{s.title}</span>
                </button>
              ))}
            </div>
            <div className="stepper">
              <span aria-hidden="true">0{index + 1} / 03</span>
              <button aria-label="Cerita sebelumnya" onClick={() => move(-1)}>
                <ArrowLeft />
              </button>
              <button aria-label="Cerita berikutnya" onClick={() => move(1)}>
                <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="intro">
        <Image
          src={assetPath("/jejak/empower.webp")}
          alt="Ilustrasi petani berdiskusi dengan pengolah sorgum"
          width={506}
          height={506}
        />
        <div className="wrap">
          <span className="eyebrow">Dari ladang ke meja</span>
          <p>
            Nira batang sorgum manis bisa diolah menjadi gula untuk kopi.
            Bijinya bisa digiling menjadi tepung untuk roti. Siapa saja yang
            menanam dan mengolahnya di Indonesia?
          </p>
          <a className="round" href="#peta" aria-label="Ke peta Indonesia">
            <ArrowDown />
          </a>
        </div>
      </section>
    </>
  );
}
