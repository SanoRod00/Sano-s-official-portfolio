import { Helmet } from "react-helmet-async";
import { getPageMeta } from "@/data/pageMeta";

export const SEO = ({ path }) => {
  const { title, tags } = getPageMeta(path);

  return (
    <Helmet>
      <title>{title}</title>
      {tags.map((tag) => (
        <meta key={tag.name ?? tag.property} {...tag} />
      ))}
    </Helmet>
  );
};
