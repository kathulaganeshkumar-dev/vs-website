const logoFiles = import.meta.glob("../../media/vs brands logos/*", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

const logos = Object.entries(logoFiles)
  .sort(([left], [right]) => left.localeCompare(right))
  .map(([path, src]) => ({
    src,
    name: path.split("/").pop()?.replace(/\.[^.]+$/, "") ?? "Brand",
  }));

function LogoSet({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="brand-marquee__set" aria-hidden={hidden || undefined}>
      {logos.map((logo) => (
        <div className="brand-marquee__item" key={logo.src}>
          <img src={logo.src} alt={hidden ? "" : logo.name} loading="lazy" />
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

