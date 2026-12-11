import type { IndustryGroup } from "../data/industries";
import { industryImage } from "../data/media";
import { Link } from "react-router";

export default function IndustryCard({ group }: { group: IndustryGroup }) {
  const anchor = group.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  return (
    <Link className="industry-card" to={`/industries#${anchor}`}>
      <div className="industry-card__visual">
        <img src={industryImage(group)} alt="" loading="lazy" />
      </div>
      <h3>{group.title}</h3>
      <p>{group.description}</p>
      <ul>
        {group.sectors.slice(0, 3).map((sector) => (
          <li key={sector}>{sector}</li>
        ))}
        {group.sectors.length > 3 && (
          <li className="industry-card__more">
            + {group.sectors.length - 3} more areas
          </li>
        )}
      </ul>
    </Link>
  );
}
