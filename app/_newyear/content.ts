// Semua teks, target 2027, dan daftar foto dikumpulkan di satu file ini.
// Cukup ubah nilai di bawah untuk mengganti isi dengan cerita pribadimu.

export type PaperTone = "cream" | "kraft" | "white" | "blush";
export type AttachKind = "tape" | "pin";

export interface GoalItem {
  id: string;
  tag: string;
  text: string;
  rotate: number;
  tone: PaperTone;
  attach: AttachKind;
  tapeVariant?: "warm" | "cool";
}

export interface PhotoItem {
  id: string;
  // Untuk foto pribadi: taruh file di public/photos/ lalu ganti menjadi "/photos/nama-file.jpg"
  src: string;
  alt: string;
  caption: string;
  date: string;
  rotate: number;
  offsetX: number;
  offsetY: number;
}

export const SPLASH = {
  eyebrow: "31 · 12 · 2026",
  sublabel: "spesial untuk kamuu bb!",
  openLabel: "Buka suratnya",
};

export const LETTER = {
  eyebrow: "EDISI SPESIAL BUAT KAMUU · 01 01 '27",
  titlePrefix: "Happy New Year",
  titleYear: "2027",
  dateStamp: "01 Jan 2027",
  greeting: "Untuk pacarku yang paling manis,",
  paragraphs: [
    "2026 bakal berlalu, dan rasanya lucu sekali kalau diingat-ingat—hampir semua momen favoritku di 2026 ada kamu semua hehehehe. Dari obrolan gajelas yang endingnya bisa bikin kamu ngambek sampai ketawa ngik ngik ngik yang jujur bikin capek aku ilangg hahahahaha.",
    "Terima kasih ya sudah bertahan dan jadi versi dirimu yang hangat, sabar, dan super menggemaskan sepanjang tahun ini. Kamu mungkin nggak sadar, tapi hal-hal kecil yang kamu lakukan selalu berhasil bikin hariku jauh lebih lembut dan berwarna bb.",
    "Di tahun 2027 nanti, aku berharap kita nggak perlu buru-buru mengejar segalanya. Semoga makin banyak ketemu, makan enak, kopi manis, jalan sore sambil ngeliatin macetnya jakarta, dan photobooth sampe tinta cetak photomatics kering.",
    "Maaf yah sayang kalau air di danau madiun abis, soalnya aku buat ini pake AI.",
  ],
  signOff: "Pacar kamu yang paling lucu dan pernah di dm Windah,",
  signature: "— Kevin",
};

export const GOALS_META = {
  eyebrow: "JANJI GAK GAGAL TEMEN TEMEN",
  title: "2027 Goals Bareng Kamu",
  subtitle:
    "Semoga bisa berhasil mencapai Goals kita ini yaa sayangku cintaku manisku duniaku.",
};

export const GOALS: GoalItem[] = [
  {
    id: "g1",
    tag: "01",
    text: "Kita makin sering ketemu, alias sudah tidak terlalu jauh LDRnya :D .",
    rotate: -4,
    tone: "cream",
    attach: "tape",
    tapeVariant: "warm",
  },
  {
    id: "g2",
    tag: "02",
    text: "Photobooth lebih banyak lagi, supaya casing pc aku penuh hehehehehehe <3.",
    rotate: 3,
    tone: "kraft",
    attach: "pin",
  },
  {
    id: "g3",
    tag: "03",
    text: "Jalan tiap hari seolah olah aku adalah bos tambang :D .",
    rotate: -2.5,
    tone: "white",
    attach: "tape",
    tapeVariant: "cool",
  },
  {
    id: "g4",
    tag: "04",
    text: "Tidak begadang lagi dan kita belajar untuk hidup SEHAT.",
    rotate: 4.5,
    tone: "blush",
    attach: "pin",
  },
  {
    id: "g5",
    tag: "05",
    text: "Jadi best capstone untuk program Asah angkatan 2026 supaya bisa spam photobooth muehehehe.",
    rotate: -3.5,
    tone: "kraft",
    attach: "tape",
    tapeVariant: "warm",
  },
  {
    id: "g6",
    tag: "06",
    text: "Bisa sering ke blok-m lagi [ Janji gak makan di pujasera malem malem hiks :( ].",
    rotate: 2.5,
    tone: "cream",
    attach: "tape",
    tapeVariant: "cool",
  },
  {
    id: "g7",
    tag: "07",
    text: "Tidak berantem lagiiiii huaaaaa, maafin aku ya kalau sering berantemm.",
    rotate: -4.5,
    tone: "blush",
    attach: "pin",
  },
  {
    id: "g8",
    tag: "08",
    text: "Tiap hari ketemu, boycott LDR karena LDR itu L nya teL aviv.",
    rotate: 3.5,
    tone: "white",
    attach: "tape",
    tapeVariant: "warm",
  },
];

export const PHOTOS_META = {
  eyebrow: "Foto Foto kita",
  title: "Our Cute Photo Dump",
  subtitle:
    "Foto kita lagi lucu lucunya, atau kamu lagi tidur ada semua disini sebenernya tapi aku takut dimarahin jadi masukkin yang lucu lucu aja hehehehe.",
};

export const PHOTOS: PhotoItem[] = [
  {
    id: "p1",
    src: "/images/foto1.jpg",
    alt: "Potret malam pergantian tahun yang hangat",
    caption: "OTW ke FM Trinity Tower",
    date: "31 12 '26",
    rotate: -6,
    offsetX: -4,
    offsetY: 14,
  },
  {
    id: "p2",
    src: "/images/foto2.jpg",
    alt: "Cahaya sore di sudut kota",
    caption: "Maemmmm mieeeee",
    date: "01 01 '27",
    rotate: 4,
    offsetX: 6,
    offsetY: -10,
  },
  {
    id: "p3",
    src: "/images/foto3.jpeg",
    alt: "Kopi pagi pertama di tahun baru",
    caption: "gaboleh jongkok mbak",
    date: "01 01 '27",
    rotate: -3,
    offsetX: -6,
    offsetY: 18,
  },
  {
    id: "p4",
    src: "/images/foto4.jpeg",
    alt: "Langit biru dan awan tipis",
    caption: "cantikku",
    date: "02 01 '27",
    rotate: 7,
    offsetX: 4,
    offsetY: -6,
  },
  {
    id: "p5",
    src: "/images/foto5.jpeg",
    alt: "Jalan kecil setelah hujan",
    caption: "photomaticsss",
    date: "04 01 '27",
    rotate: 5,
    offsetX: 8,
    offsetY: -14,
  },
  {
    id: "p6",
    src: "/images/foto6.jpeg",
    alt: "Meja kerja berantakan penuh catatan",
    caption: "cintakuuu",
    date: "05 01 '27",
    rotate: -5,
    offsetX: -4,
    offsetY: 12,
  },
  {
    id: "p7",
    src: "/images/foto7.jpeg",
    alt: "Bayangan jendela di sore hari",
    caption: "sayangkuu",
    date: "07 01 '27",
    rotate: 3.5,
    offsetX: 6,
    offsetY: -8,
  },
  {
    id: "p8",
    src: "/images/foto8.jpg",
    alt: "Langkah santai di akhir pekan",
    caption: "selamat datang di stasiun LRT -Rasuna Said",
    date: "09 01 '27",
    rotate: -7.5,
    offsetX: -6,
    offsetY: 16,
  },
];

export const FOOTER = {
  eyebrow: "PENUTUP KAYAKNYA",
  message:
    "Terima kasih ya sayangku cintaku manisku duniaku sudah menjadi bagian paling manis di 2026. Ayo kita boykot LDR itu dari sekarang hehehehehehe.",
  from: "Dengan sayang, Kevin",
  stamp: "END OF ROLL · FOR SAYANGKU · 01/27",
  backToTopLabel: "Kembali ke atas",
};
