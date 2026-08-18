import * as React from "react";

const SvgTwitterIcon: React.FC<React.SVGProps<SVGSVGElement>> = ({
  className,
  ...props
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="48"
    height="48"
    fill="none"
    viewBox="0 0 48 48"
    className={className}
    {...props}
  >
    <path
      fill="#B9B9B9"
      d="M44.92 12c-1.54.7-3.2 1.16-4.92 1.38a8.6 8.6 0 0 0 3.76-4.76c-1.66 1-3.5 1.7-5.44 2.1C36.74 9 34.52 8 32 8c-4.7 0-8.54 3.84-8.54 8.58 0 .68.08 1.34.22 1.96A24.39 24.39 0 0 1 6 9.58a8.5 8.5 0 0 0-1.16 4.3c0 2.98 1.5 5.62 3.82 7.12-1.42 0-2.74-.4-3.9-1v.06c0 4.16 2.96 7.64 6.88 8.42a8.4 8.4 0 0 1-3.86.14 8.56 8.56 0 0 0 8 5.96 17.04 17.04 0 0 1-10.66 3.68q-1.02 0-2.04-.12C6.88 40.58 11.4 42 16.24 42 32 42 40.66 28.92 40.66 17.58c0-.38 0-.74-.02-1.12 1.68-1.2 3.12-2.72 4.28-4.46"
    />
  </svg>
);

export default SvgTwitterIcon;
