import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router";
import { services } from "../data/services";

function activeLinkClass({ isActive }: { isActive: boolean }) {
  return isActive ? "site-nav__link is-active" : "site-nav__link";
}

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const servicesMenuRef = useRef<HTMLDetailsElement>(null);
  const servicesSummaryRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    if (servicesMenuRef.current) servicesMenuRef.current.open = false;
  }, [location.pathname]);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node | null;
      if (!target) return;
      if (servicesMenuRef.current?.open && !servicesMenuRef.current.contains(target)) {
        servicesMenuRef.current.open = false;
      }
      if (mobileOpen && headerRef.current && !headerRef.current.contains(target)) {
        setMobileOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (servicesMenuRef.current?.open) {
        servicesMenuRef.current.open = false;
        servicesSummaryRef.current?.focus();
        return;
      }
      if (mobileOpen) {
        setMobileOpen(false);
        toggleButtonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  function closeMenus() {
    setMobileOpen(false);
    if (servicesMenuRef.current) servicesMenuRef.current.open = false;
  }

  return (
    <>
      <header className="site-header" ref={headerRef}>
        <div className="container site-header__main">
          <Link className="brand" to="/" aria-label="Varun Systems home" onClick={closeMenus}>
            <img src="/images/varun-systems-mark.png" alt="" width="110" height="145" />
            <span className="brand__wordmark"><strong>VARUN</strong><span>SYSTEMS</span></span>
          </Link>
          <button
            ref={toggleButtonRef}
            className="mobile-menu-toggle"
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="primary-navigation"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          <nav
            id="primary-navigation"
            className={mobileOpen ? "site-nav is-open" : "site-nav"}
            aria-label="Main navigation"
          >
            <NavLink to="/" end className={activeLinkClass} onClick={closeMenus}>
              Home
            </NavLink>
            <NavLink to="/about" className={activeLinkClass} onClick={closeMenus}>
              About Us
            </NavLink>
            <details className="services-menu" ref={servicesMenuRef}>
              <summary
                ref={servicesSummaryRef}
                className={
                  location.pathname.startsWith("/services")
                    ? "site-nav__link is-active"
                    : "site-nav__link"
                }
              >
                Our Expertise <ChevronDown size={15} aria-hidden="true" />
              </summary>
              <div className="services-menu__panel">
                <Link className="services-menu__overview" to="/services" onClick={closeMenus}>
                  Explore all expertise
                </Link>
                <div className="services-menu__grid">
                  {services.map((service) => (
                    <Link key={service.slug} to={`/services/${service.slug}`} onClick={closeMenus}>
                      {service.shortTitle}
                    </Link>
                  ))}
                </div>
              </div>
            </details>
            <NavLink to="/products" className={activeLinkClass} onClick={closeMenus}>
              Products
            </NavLink>
            <NavLink to="/industries" className={activeLinkClass} onClick={closeMenus}>
              Industries
            </NavLink>
            <NavLink to="/contact" className={activeLinkClass} onClick={closeMenus}>
              Contact
            </NavLink>
          </nav>
        </div>
      </header>
    </>
  );
}
