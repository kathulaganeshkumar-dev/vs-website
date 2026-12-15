import { Mail, MapPin, Phone, Globe } from "lucide-react";
import EnquiryForm from "../components/EnquiryForm";
import Seo from "../components/Seo";
import AddressMapLink from "../components/AddressMapLink";
import { company } from "../data/company";

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact Varun Systems | Corporate Enquiries"
        description="Contact Varun Systems in Hyderabad about IT products, infrastructure, maintenance and technical service requirements."
      />
      <section className="page-hero page-hero--contact">
        <div className="container contact-page__hero">
          <div className="page-hero__copy">
            <h1>Discuss your technologies and infrastructure requirements.</h1>
          </div>
          <figure className="contact-page__visual">
            <img
              src="/images/team-workspace.webp"
              alt="Varun Systems professionals collaborating on technology infrastructure"
              width="1280"
              height="720"
              fetchPriority="high"
            />
          </figure>
        </div>
      </section>

      <section className="contact-content section-pad">
        <div className="container contact-content__grid">
          <aside className="contact-info">
            <p className="eyebrow">Contact details</p>
            <h2>Speak directly with our team.</h2>
            <p className="contact-info__intro">
              Reach Varun Systems directly using the Hyderabad office, email, or
              phone details below for enquiries and quotations.
            </p>
            <div className="contact-info__items">
              <div className="contact-info__item">
                <span className="icon-frame icon-frame--tint">
                  <MapPin size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3>Office</h3>
                  <address><AddressMapLink>{company.address}</AddressMapLink></address>
                </div>
              </div>
              <div className="contact-info__item">
                <span className="icon-frame icon-frame--tint">
                  <Mail size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3>Email</h3>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </div>
              </div>
              <div className="contact-info__item">
                <span className="icon-frame icon-frame--tint">
                  <Phone size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3>Phone</h3>
                  {company.phones.map((phone) => (
                    <a key={phone} href={`tel:${phone.replace(/[^+\d]/g, "")}`}>
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
              <div className="contact-info__item">
                <span className="icon-frame icon-frame--tint">
                  <Globe size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3>Website</h3>
                  <span className="contact-info__text">{company.website}</span>
                </div>
              </div>
            </div>
            <p className="contact-info__note">
              Serving government, institutional, commercial and industrial
              clients across Hyderabad and Telangana.
            </p>
          </aside>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
