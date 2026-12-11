import { Link } from "react-router";
import type { IndustryGroup } from "../data/industries";
import { industryImage } from "../data/media";

export default function IndustryCard({ group }: { group: IndustryGroup }) {
  const anchor = group.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  return (
    <Link className="industry-card" to={`/industries#${anchor}`}>
      <div className="industry-card__visual">
        <img src={industryImage(group)} alt={`${group.title} sector`} loading="lazy" />
      </div>
      <h3>{group.title}</h3>
      <p>{group.description}</p>
      <ul>
        {group.sectors.slice(0, 3).map((sector) => (
          <li key={sector}>{sector}</li>
        ))}
      </ul>
      <span className="text-link">Explore sectors</span>
    </Link>
  );
}
