import { Helmet } from "react-helmet";
import { site } from "@/content/site";

type SeoProps = {
  /** Page title, composed against the site name. Omit on the homepage. */
  title?: string;
  description?: string;
  path?: string;
};

const Seo = ({ title, description = site.description, path }: SeoProps) => {
  const fullTitle = title
    ? `${title} | ${site.name}`
    : `${site.name} | ${site.person}`;
  const url = path ? `${site.url}${path}` : site.url;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={site.logo} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
};

export default Seo;
