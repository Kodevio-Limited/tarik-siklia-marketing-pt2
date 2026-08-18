import * as React from "react";

const SvgPlayStoreIcon: React.FC<React.SVGProps<SVGSVGElement>> = ({
  className,
  ...props
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="36"
    height="36"
    fill="none"
    viewBox="0 0 36 36"
    className={className}
    {...props}
  >
    <g clipPath="url(#clip0_2771_4403)">
      <path
        fill="#32BBFF"
        d="M26.467 12.157c-4.117-2.303-10.725-6-20.974-11.74A2.47 2.47 0 0 0 3.32.134l17.585 17.585zM3.32.134a2.473 2.473 0 0 0-1.69 2.358v30.454a2.47 2.47 0 0 0 1.69 2.358L20.905 17.72z"
      />
      <path
        fill="#32BBFF"
        d="M20.905 17.719 3.32 35.304a2.45 2.45 0 0 0 2.173-.284c9.94-5.566 16.473-9.22 20.638-11.542l.341-.192z"
      />
      <path
        fill="#2C9FD9"
        d="M1.63 17.719v15.227a2.47 2.47 0 0 0 1.69 2.358L20.905 17.72z"
      />
      <path
        fill="#29CC5E"
        d="M5.493.417A2.48 2.48 0 0 0 2.946.293l17.692 17.692 5.83-5.829C22.35 9.854 15.741 6.156 5.492.417"
      />
      <path
        fill="#D93F21"
        d="M20.638 17.452 2.946 35.144a2.46 2.46 0 0 0 2.547-.124c9.94-5.566 16.473-9.22 20.638-11.542l.342-.192z"
      />
      <path
        fill="#FFD500"
        d="M33.81 17.719c0-.844-.426-1.696-1.27-2.168 0 0-1.578-.88-6.415-3.586l-5.754 5.753 5.76 5.76a2720 2720 0 0 1 6.41-3.592 2.47 2.47 0 0 0 1.269-2.168"
      />
      <path
        fill="#FA0"
        d="M32.54 19.886a2.47 2.47 0 0 0 1.27-2.167H20.371l5.76 5.76a2711 2711 0 0 1 6.41-3.593"
      />
    </g>
    <defs>
      <clipPath id="clip0_2771_4403">
        <path fill="#fff" d="M0 0h35.44v35.44H0z" />
      </clipPath>
    </defs>
  </svg>
);

export default SvgPlayStoreIcon;
