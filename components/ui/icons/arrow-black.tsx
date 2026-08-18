import * as React from "react";

const SvgArrowBlack: React.FC<React.SVGProps<SVGSVGElement>> = ({
  width = 16,
  height = 16,
  className,
  ...props
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill="none"
    viewBox="0 0 34 34"
    className={className}
    {...props}
  >
    <path
      stroke="#000000"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.5"
      d="m11.99 23.195 9.63-12.779m-8.403 1.181 8.403-1.18 1.18 8.402"
    />
  </svg>
);

export default SvgArrowBlack;
