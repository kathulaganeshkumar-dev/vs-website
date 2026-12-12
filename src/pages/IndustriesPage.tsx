import Carousel from "../components/Carousel";
import Seo from "../components/Seo";
import { industries } from "../data/industries";
import { industryImage } from "../data/media";

export default function IndustriesPage() {
  return (
    <>
      <Seo
        title="Industries We Serve | Varun Systems"
        description="Explore the public, corporate, healthcare, education, manufacturing, infrastructure and service sectors listed in the Varun Systems company profile."
      />
      <section className="page-hero page-hero--simple page-hero--industries">
        <div className="container page-hero__inner">
          <div className="page-hero__copy">
            <h1>Technology support across varied sectors.</h1>
            <p>
              The Varun Systems company profile lists public, private,
              manufacturing, infrastructure and service-sector environments.
            </p>
          </div>
          <div className="industry-hero-graphic" aria-hidden="true">
            <div className="industry-hero-graphic__center">VS</div>
            <span className="industry-hero-graphic__orbit industry-hero-graphic__orbit--one" />
            <span className="industry-hero-graphic__orbit industry-hero-graphic__orbit--two" />
            {["one", "two", "three", "four"].map((pos) => (
              <span className={`industry-hero-graphic__node industry-hero-graphic__node--${pos}`} key={pos}>
                <svg viewBox="0 0 32 32" fill="none">
                  <polygon
                    points="9,2 23,2 30,16 23,30 9,30 2,16"
                    fill="#ffffff"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  />
                </svg>
              </span>
            ))}
          </div>
        </div>
        <span className="page-hero__shape page-hero__shape--two" aria-hidden="true" />
      </section>

      <section className="industry-page-section section-pad">
        <div className="container">
          <div className="industry-page-intro">
            <h2>Technology requirements vary by environment.</h2>
            <p>
              Varun Systems addresses technology and infrastructure needs across
              public administration, education, healthcare, corporate services,
              manufacturing, logistics and other service environments.
            </p>
          </div>
          <Carousel label="Industry sectors" autoPlayMs={4000}>
            {industries.map((group) => {
              const anchor = group.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
              return (
                <article className="industry-detail-card" id={anchor} key={group.title}>
                  <div className="industry-detail-card__visual">
                    <img src={industryImage(group)} alt="" loading="lazy" />
                  </div>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                  <ul>
                    {group.sectors.map((sector) => (
                      <li key={sector}>{sector}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </Carousel>
        </div>
      </section>
    </>
  );
}
