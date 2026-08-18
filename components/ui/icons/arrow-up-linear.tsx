import * as React from "react";

interface SvgArrowUpProps extends React.SVGProps<SVGSVGElement> {
  strokeColor?: string;
}

const SvgArrowUp: React.FC<SvgArrowUpProps> = ({
  strokeColor = "currentColor",
  width = 20,
  height = 20,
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
      stroke={strokeColor}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="m11.99 23.195 9.63-12.779m-8.403 1.181 8.403-1.18 1.18 8.402"
    />
  </svg>
);

export default SvgArrowUp;
