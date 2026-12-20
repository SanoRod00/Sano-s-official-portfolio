/* WebP in two widths, with a JPG for browsers that cannot read it */
export const EventPhoto = ({ photo, sizes, ...rest }) => {
  const path = `/events/${photo.file}`;

  return (
    <picture>
      <source
        type="image/webp"
        srcSet={`${path}-800.webp 800w, ${path}-${photo.width}.webp ${photo.width}w`}
        sizes={sizes}
      />
      <img
        {...rest}
        src={`${path}.jpg`}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        decoding="async"
      />
    </picture>
  );
};
