"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function Contact() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);
  if (!ready) return null;
  return (
    <div className="inquiry">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const values = new FormData(event.currentTarget);
          const body = Array.from(
            values,
            ([label, value]) => label + " — " + value,
          ).join("\n");
          window.location.href =
            "mailto:hello@sorgtime.id?subject=Kolaborasi%20Sorgum&body=" +
            encodeURIComponent(body);
        }}
      >
        {["Nama kelompok", "Kabupaten", "Jenis bahan", "Musim panen"].map(
          (label) => (
            <label key={label}>
              {label}
              <input name={label} maxLength={90} required />
            </label>
          ),
        )}
        <label>
          Pesan tambahan
          <textarea name="Pesan" maxLength={500} rows={3} />
        </label>
        <p>Periksa dan kirim draf melalui aplikasi email kamu.</p>
        <button type="submit" className="pill">
          Buka draf email <ArrowUpRight />
        </button>
      </form>
    </div>
  );
}
