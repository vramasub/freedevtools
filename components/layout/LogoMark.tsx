// A square with one corner reshaped into a curve — the product's idea in one flat shape.
// The same path is used for app/icon.svg (the favicon), so keep the two in step.
export default function LogoMark({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={className}
      fill="currentColor"
    >
      <path d="M2 2h8a8 8 0 0 1 8 8v8H2z" />
    </svg>
  );
}
