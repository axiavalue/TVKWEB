import React, { useEffect } from 'react';

interface SEOProps {
  title: string;
  description?: string;
  keywords?: string;
  url?: string;
  image?: string;
  schema?: Record<string, any>;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description = "Official website of S.M.P Suresh TVK, politician, TVK member, and founder of Autobourn Cars.",
  keywords = "S.M.P Suresh TVK, TVK, Thamizhaga Vettri Kazhagam, Autobourn, Autobourn Chennai, Velachery candidate, Chennai politician",
  url = "https://www.prasannatvk.com",
  image = "https://www.prasannatvk.com/assets/prasannatvk-bio.jpeg",
  schema
}) => {
  useEffect(() => {
    // 1. Update Title
    const fullTitle = title ? `${title} | S.M.P Suresh TVK` : "S.M.P Suresh TVK | Politician & Entrepreneur";
    document.title = fullTitle;

    // 2. Update Meta Tags
    const updateMetaTag = (attribute: string, attrName: string, value: string) => {
      let element = document.querySelector(`meta[${attribute}="${attrName}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, attrName);
        document.head.appendChild(element);
      }
      element.setAttribute('content', value);
    };

    updateMetaTag('name', 'description', description);
    updateMetaTag('name', 'keywords', keywords);
    
    // Open Graph
    updateMetaTag('property', 'og:title', fullTitle);
    updateMetaTag('property', 'og:description', description);
    updateMetaTag('property', 'og:image', image);
    updateMetaTag('property', 'og:url', url ? `https://www.prasannatvk.com${url}` : "https://www.prasannatvk.com");
    updateMetaTag('property', 'og:type', 'website');

    // Twitter
    updateMetaTag('name', 'twitter:title', fullTitle);
    updateMetaTag('name', 'twitter:description', description);
    updateMetaTag('name', 'twitter:image', image);
    updateMetaTag('name', 'twitter:card', 'summary_large_image');

    // 3. Update Canonical Link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url ? `https://www.prasannatvk.com${url}` : "https://www.prasannatvk.com");

    // 4. Update Schema JSON-LD Script
    const existingScript = document.getElementById('seo-jsonld-schema');
    if (existingScript) {
      existingScript.remove();
    }

    if (schema) {
      const script = document.createElement('script');
      script.id = 'seo-jsonld-schema';
      script.type = 'application/ld+json';
      script.innerHTML = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    return () => {
      const scriptToRemove = document.getElementById('seo-jsonld-schema');
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [title, description, keywords, url, image, schema]);

  return null;
};
