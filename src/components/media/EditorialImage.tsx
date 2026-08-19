export function EditorialImage({
  src,
  alt,
  label,
  className = "",
}: {
  src: string;
  alt: string;
  label?: string;
  className?: string;
}) {
  return (
    <figure className={`editorial-image ${className}`}>
      <img src={src} alt={alt} loading="lazy" />
      {label && <figcaption>{label}</figcaption>}
    </figure>
  );
}