import type { Service } from "../data/services";
import { serviceImage } from "../data/media";
import { Link } from "react-router";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <Link className="service-card" to={`/services/${service.slug}`}>
      <div className={`service-card__visual${service.slug === "cloud-managed-services" ? " service-card__visual--contain" : ""}`}>
        <img src={serviceImage(service)} alt="" loading="lazy" />
      </div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
    </Link>
  );
}
