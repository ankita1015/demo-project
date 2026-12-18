import Image from "next/image";
import { site } from "@/lib/site";
import { Actions } from "./Blocks";

const poster = "/images/home-poster.webp";

// Follows the curved edge in the poster, in the poster's own 1024 x 1536 coordinates.
const curve =
  "M856 440C852 560 734 630 730 765C727 890 850 935 935 1010C1000 1068 1022 1130 1008 1200C985 1300 760 1415 545 1424C330 1420 230 1262 -60 1250V1600H2100V440Z";

const bands = [
  { x: 0, y: 0, fill: "#fff" },
  { x: 5, y: 3, fill: "#7cc61a" },
  { x: 25, y: 11, fill: "#fff" },
  { x: 28, y: 13, fill: "#f3e61b" },
  { x: 40, y: 20, fill: "url(#panel)" },
];

/** Wide screens: the poster's garden on the left, its green panel extended to the right. */
function WideArt() {
  return (
    <svg className="hero-art" viewBox="0 470 1850 970" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="panel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0.3" stopColor="#0b5a22" />
          <stop offset="0.7" stopColor="#043317" />
        </linearGradient>
      </defs>
      <image href={poster} width="1024" height="1536" />
      {bands.map((b) => <path key={b.x} d={curve} transform={`translate(${b.x} ${b.y})`} fill={b.fill} />)}
      <g fill="#4da71f" opacity=".55">
        <path d="M1840 1440C1700 1400 1660 1310 1680 1200C1790 1240 1850 1320 1840 1440Z" />
        <path d="M1790 1450C1690 1470 1600 1440 1560 1360C1660 1340 1750 1370 1790 1450Z" />
      </g>
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="hero">
      <WideArt />
      <Image className="hero-poster" src={poster} alt={`${site.name}. ${site.tagline}. Garden with a lawn, stepping stones and flower beds.`} width={1024} height={1536} loading="eager" fetchPriority="high" />
      <Image className="hero-logo" src="/logo.webp" alt="" width={1015} height={399} loading="eager" />
      <div className="hero-text">
        <h1>Greener today… <span>Healthier</span> tomorrow…</h1>
        <p>Garden design, planting, lawns and maintenance for homes and businesses in {site.place}.</p>
        <Actions />
      </div>
    </section>
  );
}
