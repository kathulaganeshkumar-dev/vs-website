const logoFiles = import.meta.glob("../../media/vs brands logos/*", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const brandNameOverrides: Record<string, string> = {
  "Alcatel Lucent Enterprise Logo": "Alcatel-Lucent Enterprise",
  "DELTA Electronics": "Delta Electronics",
  "IMPACT-by-honeywell": "Impact by Honeywell",
  "Inspur Logo": "Inspur",
  "Mitsubishi Electric Logo": "Mitsubishi Electric",
  "Schneider Electric Logo": "Schneider Electric",
  acer: "Acer",
  ahnlab: "AhnLab",
  arista: "Arista Networks",
  asus: "ASUS",
  barracuda: "Barracuda",
  benq: "BenQ",
  "big leaf": "Bigleaf Networks",
  biomax: "Biomax",
  bosch: "Bosch",
  broadcom: "Broadcom",
  cisco: "Cisco",
  "cp plus": "CP Plus",
  dahua: "Dahua",
  dell: "Dell",
  digisol: "Digisol",
  "edge core": "Edgecore",
  essl: "eSSL",
  "extreme networks logo": "Extreme Networks",
  "firewall firm": "Firewall Firm",
  forcepoint: "Forcepoint",
  fortinet: "Fortinet",
  godrej: "Godrej",
  h3c: "H3C",
  "hewlwtt packard": "Hewlett Packard Enterprise",
  hid: "HID",
  hikvision: "Hikvision",
  hillstone: "Hillstone Networks",
  hp: "HP",
  huawei: "Huawei",
  images: "Apple",
  juniper: "Juniper Networks",
  kehua: "Kehua",
  lenovo: "Lenovo",
  lg: "LG",
  lumentum: "Lumentum",
  marvell: "Marvell",
  matrix: "Matrix",
  mellanox: "Mellanox",
  microsoft: "Microsoft",
  nvidia: "NVIDIA",
  paloalto: "Palo Alto Networks",
  panasonic: "Panasonic",
  pengiun: "Penguin Solutions",
  prama: "Prama",
  qct: "QCT",
  realtime: "Realtime",
  riello: "Riello UPS",
  ruijie: "Ruijie Networks",
  samsung: "Samsung",
  sangfor: "Sangfor",
  secureeye: "Secureye",
  siemens: "Siemens",
  sonicwall: "SonicWall",
  systimax: "SYSTIMAX",
  versa: "Versa Networks",
  vertiv: "Vertiv",
  viewsonic: "ViewSonic",
  vintron: "Vintron",
  "watch guard": "WatchGuard",
  zicom: "Zicom",
};

const logos = Object.entries(logoFiles)
  .sort(([left], [right]) => left.localeCompare(right))
  .map(([path, src]) => {
    const rawName = path.split("/").pop()?.replace(/\.[^.]+$/, "") ?? "Brand";
    return {
      src,
      name: brandNameOverrides[rawName] ?? rawName,
    };
  });

function applyOpticalSize(img: HTMLImageElement | null) {
  if (!img || !img.naturalWidth || !img.naturalHeight) return;
  const ratio = img.naturalWidth / img.naturalHeight;
  const rawHeight = Math.pow(3.3 / ratio, 0.44) * 42;
  const height = Math.max(28, Math.min(52, Math.round(rawHeight)));
  img.style.setProperty("--logo-h", `${height}px`);
}

function LogoSet({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="brand-marquee__set" aria-hidden={hidden || undefined}>
      {logos.map((logo) => (
        <div className="brand-marquee__item" key={logo.src}>
          <img
            src={logo.src}
            alt={hidden ? "" : logo.name}
            loading="eager"
            decoding="async"
            fetchPriority="low"
            ref={applyOpticalSize}
            onLoad={(event) => applyOpticalSize(event.currentTarget)}
          />
        </div>
      ))}
    </div>
  );
}

export default function BrandLogoMarquee() {
  if (!logos.length) return null;

  return (
    <section className="brand-marquee" aria-label="Technology brands">
      <div className="brand-marquee__viewport">
        <div className="brand-marquee__track">
          <LogoSet />
          <LogoSet hidden />
        </div>
      </div>
    </section>
  );
}
