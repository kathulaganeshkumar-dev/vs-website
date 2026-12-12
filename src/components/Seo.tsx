type SeoProps = {
  title: string;
  description: string;
};

export default function Seo(_props: SeoProps) {
  // Document title, description, canonical, and Open Graph tags are synchronized
  // by RouteEffects in App.tsx so only one description meta tag exists in <head>.
  return null;
}
