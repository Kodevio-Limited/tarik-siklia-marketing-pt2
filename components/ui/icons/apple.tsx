import * as React from "react";

const SvgAppleIcon: React.FC<React.SVGProps<SVGSVGElement>> = ({
  className,
  ...props
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="23"
    height="27"
    fill="none"
    viewBox="0 0 23 27"
    className={className}
    {...props}
  >
    <path
      fill="#000"
      d="M18.663 25.52c-1.447 1.403-3.027 1.182-4.549.517-1.61-.68-3.086-.709-4.785 0-2.126.916-3.249.65-4.519-.517C-2.397 18.092-1.333 6.78 6.848 6.365c1.994.104 3.382 1.093 4.55 1.182 1.742-.355 3.41-1.374 5.272-1.24 2.23.176 3.913 1.063 5.02 2.658-4.607 2.761-3.514 8.831.71 10.53-.842 2.215-1.935 4.415-3.751 6.04zM11.25 6.277C11.028 2.983 13.701.266 16.773 0c.428 3.81-3.456 6.646-5.524 6.277"
    />
  </svg>
);

export default SvgAppleIcon;
