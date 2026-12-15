import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Link, Navigate, useParams } from "react-router";
import Carousel from "../components/Carousel";
import Seo from "../components/Seo";
import { serviceCapabilityImage, serviceImage } from "../data/media";
import { getService, services } from "../data/services";

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = getService(slug);

  if (!service) return <Navigate to="/not-found" replace />;

  const imageAlt = service.slug === "annual-maintenance-contracts"
    ? "Technicians inspecting and repairing computer hardware in a workshop"
    : service.slug === "networking-solutions"
      ? "Technicians testing wireless access point and network equipment"
      : service.slug === "cctv-and-surveillance"
        ? "Technicians installing and configuring CCTV surveillance cameras"
        : service.slug === "biometric-attendance-and-access-control"
          ? "Technicians installing biometric attendance and access control equipment"
          : service.slug === "cloud-managed-services"
            ? "Cloud managed services diagram showing benefits and capabilities"
          : service.slug === "enterprise-av-and-collaboration"
            ? "Technicians setting up an enterprise meeting room and video collaboration display"
    : `${service.title} service`;

  return (
    <>
      <Seo
        title={`${service.title} | Varun Systems`}
        description={service.description}
      />
      <section className="service-detail-hero">
        <div className="container service-detail-hero__inner">
          <div className="service-detail-hero__copy">
            <Link className="back-link" to="/services">
              <ArrowLeft size={16} aria-hidden="true" />
              All expertise
            </Link>
            <h1>{service.title}</h1>
            <p>{service.introduction}</p>
            <Link
              className="button"
              to={`/contact?type=Service%20Enquiry&category=${encodeURIComponent(service.title)}&subject=${encodeURIComponent(`Service enquiry: ${service.title}`)}`}
            >
              Enquire about this service <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <figure
            className={`service-detail-hero__image${service.slug === "cloud-managed-services" ? " service-detail-hero__image--contain" : ""}`}
          >
            <img
              src={serviceImage(service)}
              alt={imageAlt}
              fetchPriority="high"
            />
          </figure>
        </div>
      </section>

      <section className="service-detail-body section-pad">
        <div className="container service-detail-body__grid">
          <div className="service-detail-body__main">
            <h2>Service scope aligned to your operating environment.</h2>
            <p className="service-detail-body__intro">
              This capability overview outlines the areas covered by the service.
              Equipment selection, coverage and delivery requirements can be
              defined with Varun Systems for your organization.
            </p>
            {(() => {
              const scopeCards = service.capabilities.map((capability) => (
                <Link
                  className="scope-slide scope-slide--link"
                  key={capability}
                  to={`/contact?type=Service%20Enquiry&category=${encodeURIComponent(service.title)}&subject=${encodeURIComponent(`${service.title} — ${capability}`)}`}
                  aria-label={`Enquire about ${capability}`}
                >
                  <img src={serviceCapabilityImage(service, capability)} alt="" loading="lazy" />
                  <div className="scope-slide__content">
                    <h3>{capability}</h3>
                    <span className="scope-slide__cta">
                      Enquire <ArrowUpRight size={15} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ));

              return service.capabilities.length <= 2 ? (
                <div className="scope-grid">{scopeCards}</div>
              ) : (
                <Carousel label={`Scope and capabilities for ${service.title}`} autoPlayMs={4000}>
                  {scopeCards}
                </Carousel>
              );
            })()}
          </div>
        </div>
      </section>

      <section className="related-services section-pad">
        <div className="container">
          <div className="section-row">
            <div>
              <h2>Explore complementary capabilities.</h2>
            </div>
            <Link className="text-link" to="/services">
              View all expertise <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <Carousel label="Related expertise" autoPlayMs={4000}>
            {services.filter((item) => item.slug !== service.slug).slice(0, 6).map((item) => (
              <Link className="related-service-card" key={item.slug} to={`/services/${item.slug}`}>
                <div className="related-service-card__visual">
                  <img src={serviceImage(item)} alt="" loading="lazy" />
                </div>
                <div className="related-service-card__content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </Link>
            ))}
          </Carousel>
        </div>
      </section>
    </>
  );
}
