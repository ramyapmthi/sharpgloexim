/**
 * SEO Manager for Sharp Global Exim
 * Dynamically updates Meta Tags, Open Graph, Twitter Cards, and Schema.org JSON-LD scripts.
 */
export function updateSEO({
  title = "Sharp Global Exim | Connecting India's Finest Products with Global Markets",
  description = "Billion-dollar enterprise B2B exporter of premium Indian fresh produce, green chillies, basmati rice, Araku coffee, seafood & spices to USA, Europe, UAE, Australia & Asia.",
  url = window.location.href,
  image = "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=80",
  schema = null
}) {
  // Update Document Title
  document.title = title;

  // Helper to set or create meta tag
  const setMeta = (selector, attribute, value) => {
    let element = document.querySelector(selector);
    if (!element) {
      element = document.createElement('meta');
      if (selector.startsWith('meta[name=')) {
        const nameMatch = selector.match(/name="([^"]+)"/);
        if (nameMatch) element.setAttribute('name', nameMatch[1]);
      } else if (selector.startsWith('meta[property=')) {
        const propMatch = selector.match(/property="([^"]+)"/);
        if (propMatch) element.setAttribute('property', propMatch[1]);
      }
      document.head.appendChild(element);
    }
    element.setAttribute(attribute, value);
  };

  // Standard Meta Tags
  setMeta('meta[name="description"]', 'content', description);
  setMeta('meta[name="robots"]', 'content', 'index, follow');

  // Open Graph
  setMeta('meta[property="og:title"]', 'content', title);
  setMeta('meta[property="og:description"]', 'content', description);
  setMeta('meta[property="og:image"]', 'content', image);
  setMeta('meta[property="og:url"]', 'content', url);
  setMeta('meta[property="og:type"]', 'content', 'website');
  setMeta('meta[property="og:site_name"]', 'content', 'Sharp Global Exim');

  // Twitter Cards
  setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image');
  setMeta('meta[name="twitter:title"]', 'content', title);
  setMeta('meta[name="twitter:description"]', 'content', description);
  setMeta('meta[name="twitter:image"]', 'content', image);

  // Canonical Link
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', url);

  // Schema.org JSON-LD
  let jsonLdScript = document.getElementById('schema-jsonld');
  if (!jsonLdScript) {
    jsonLdScript = document.createElement('script');
    jsonLdScript.id = 'schema-jsonld';
    jsonLdScript.type = 'application/ld+json';
    document.head.appendChild(jsonLdScript);
  }

  const defaultOrganizationSchema = {
    "@context": "https://schema.org",
    "@type": "ExportBusiness",
    "name": "Sharp Global Exim",
    "url": "https://sharpglobalexim.com",
    "logo": "https://sharpglobalexim.com/logo.png",
    "description": description,
    "telephone": "+91-6302846370",
    "email": "trade@sharpglobalexim.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "World Trade Center Complex, Tower B",
      "addressLocality": "Mumbai",
      "addressRegion": "Maharashtra",
      "postalCode": "400005",
      "addressCountry": "IN"
    },
    "sameAs": [
      "https://linkedin.com/company/sharpglobalexim",
      "https://twitter.com/sharpglobalexim"
    ]
  };

  const finalSchema = schema ? schema : defaultOrganizationSchema;
  jsonLdScript.textContent = JSON.stringify(finalSchema, null, 2);
}
