import * as React from "react";

interface DoubleQuotesProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

export const DoubleQuotes: React.FC<DoubleQuotesProps> = ({
  width = 36,
  height = 24,
  className,
  ...props
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={width}
    height={height}
    fill="none"
    viewBox="0 0 82 48"
    className={className}
    {...props}
  >
    <path
      fill="url(#paint0_linear_2762_3310)"
      d="M34 42H14.1V22.08l7.98-15.96H32l-7.94 15.96H34z"
    />
    <path
      fill="url(#paint1_linear_2762_3310)"
      d="M68 42H48.1V22.08l7.98-15.96H66l-7.94 15.96H68z"
    />
    <defs>
      <linearGradient
        id="paint0_linear_2762_3310"
        x1="24.05"
        x2="24.05"
        y1="39.815"
        y2="10.49"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#FF8C00" />
        <stop offset="1" stopColor="#FF6702" />
      </linearGradient>
      <linearGradient
        id="paint1_linear_2762_3310"
        x1="58.05"
        x2="58.05"
        y1="39.815"
        y2="10.49"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#FF8C00" />
        <stop offset="1" stopColor="#FF6702" />
      </linearGradient>
    </defs>
  </svg>
);

export default DoubleQuotes;
