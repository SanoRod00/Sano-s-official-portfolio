import { Helmet } from 'react-helmet-async';

export const SEO = ({ title, description, image, url }) => {
    const siteTitle = 'Sano Rodrigue, full-stack developer';
    const defaultDescription = 'Full-stack developer in Rwanda for systems where the records have to be right: queues, APIs and ERP data, with React, Node.js, PostgreSQL and Python.';
    const siteUrl = 'https://sano-rodrigue-official-portfolio.vercel.app';

    return (
        <Helmet>
            <title>{title ? `${title} | ${siteTitle}` : siteTitle}</title>
            <meta name="description" content={description || defaultDescription} />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content="website" />
            <meta property="og:url" content={url || siteUrl} />
            <meta property="og:title" content={title || siteTitle} />
            <meta property="og:description" content={description || defaultDescription} />
            {image && <meta property="og:image" content={image} />}

            {/* Twitter */}
            <meta property="twitter:card" content="summary_large_image" />
            <meta property="twitter:url" content={url || siteUrl} />
            <meta property="twitter:title" content={title || siteTitle} />
            <meta property="twitter:description" content={description || defaultDescription} />
            {image && <meta property="twitter:image" content={image} />}
        </Helmet>
    );
};
