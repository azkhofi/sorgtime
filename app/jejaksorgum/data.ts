export const stages = [
  {
    id: "cultivate",
    label: "Cultivate",
    meaning: "Menanam",
    alt: "Petani memegang malai",
    title: "Dimulai dari tangan petani",
    body: "Sebelum kopi diseduh dan roti dipanggang, petani memilih benih, merawat tanaman sorgum, lalu menentukan waktu panen.",
  },
  {
    id: "empower",
    label: "Empower",
    meaning: "Memberdayakan",
    alt: "Petani berdiskusi dengan pengolah",
    title: "Sorgtime berdaya terhadap petani",
    body: "Kami bekerja bersama pengolah dan petani untuk membicarakan kebutuhan bahan, mutu, harga, dan waktu pembayaran sebelum musim tanam.",
  },
  {
    id: "innovate",
    label: "Innovate",
    meaning: "Mengolah dan berinovasi",
    alt: "Gula sorgum dituang ke kopi",
    title: "Dari batang dan biji ke dapur",
    body: "Di Sorgtime, gula sorgum memberi rasa manis pada kopi. Di dapur C’rack, tepung sorgum menjadi bagian dari adonan roti.",
  },
  {
    id: "nourish",
    label: "Nourish",
    meaning: "Menikmati",
    alt: "Konsumen menikmati roti dan kopi",
    title: "Sorgum menjadi produk FnB Pilihan",
    body: "Kamu bisa mengenal pangan lokal lewat menu yang sedang tren. Mulai dari kopi sampai roti yang memiliki kandungan gluten-free.",
  },
  {
    id: "sustain",
    label: "Sustain",
    meaning: "Menjaga keberlanjutan",
    alt: "Tangan menanam bibit",
    title: "Apa yang kembali ke petani?",
    body: "Kami memakai data penjualan untuk memperkirakan kebutuhan gula dan tepung. Perkiraan ini bisa menjadi dasar pembicaraan dengan pengolah dan petani tentang pesanan berikutnya.",
  },
] as const;

export type Stage = (typeof stages)[number]["id"];
export const products = [
  {
    name: "Batang",
    title: "Manisnya kopi Sorgtime",
    image: "/sorgtime/menu/soft.webp",
    alt: "Kopi gula sorgum Sorgtime",
    flow: "Batang sorgum manis → nira → gula sorgum → kopi seduh dingin",
    body: "Rasa manis di kopi gula sorgum kami berawal dari nira dalam batang sorgum manis. Setelah diolah menjadi gula, bahan ini berpadu dengan kopi seduh dingin.",
    href: "/#lini-produk",
    cta: "Lihat menu kopi",
  },
  {
    name: "Biji",
    title: "Sorgum dalam roti C’rack",
    image: "/jejak/crack.webp",
    alt: "Aneka roti dan cookie cup C’rack",
    flow: "Biji → tepung → adonan → roti",
    body: "Biji sorgum digiling menjadi tepung. Di dapur C’rack, tepung ini menjadi bagian dari adonan roti, termasuk Salt Bread Original.",
    href: "/crack/",
    cta: "Lihat roti C’rack",
  },
];
export const verifiedSupply: {
  ingredient: "Gula sorgum" | "Tepung sorgum";
  farm: string;
  processor: string;
  store: string;
  publicEvidence: string;
  approved: boolean;
}[] = [];
export const impactMetrics: {
  id: string;
  value: number;
  unit: string;
  period: string;
  scope: string;
  definition: string;
  source: string;
  checked: string;
  approved: boolean;
}[] = [];
