import { Helmet } from "react-helmet-async";

interface SeoMetaProps {
  title: string;
  description: string;
  url?: string;
}

export function SeoMeta({ title, description, url = "https://aismallbiz.example.com" }: SeoMetaProps) {
  const siteName = "AISmallBiz";
  const fullTitle = `${title} | ${siteName}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      
      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
}
