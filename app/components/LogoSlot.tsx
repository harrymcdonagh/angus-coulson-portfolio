/* eslint-disable @next/next/no-img-element -- logos are small static SVG/PNG files */

/**
 * A brand logo, or a labelled dashed placeholder until the file exists
 * in public/logos/. Logos use the brand name as alt text.
 */
export default function LogoSlot({
  name,
  logo,
  placeholderLabel,
  className = "",
}: {
  name: string;
  logo: string | null;
  /** Visible text in the placeholder. Defaults to the brand name. */
  placeholderLabel?: string;
  className?: string;
}) {
  if (logo) {
    return (
      <img
        src={logo}
        alt={name}
        className={`h-full w-full object-contain ${className}`}
        loading="lazy"
      />
    );
  }
  const label = placeholderLabel ?? name;
  return (
    <span
      role="img"
      aria-label={name}
      className={`flex h-full w-full items-center justify-center text-center ${className}`}
    >
      <span aria-hidden="true">{label}</span>
    </span>
  );
}
