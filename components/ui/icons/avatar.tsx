import * as React from "react";

interface AvatarProps extends React.SVGProps<SVGSVGElement> {
  index?: 1 | 2 | 3 | 4;
  size?: number;
  className?: string;
}

export const AvatarIcon: React.FC<AvatarProps> = ({
  index = 1,
  size = 56,
  className,
  ...props
}) => {
  if (index === 1) {
    // Avatar 1: Woman with blue jacket & natural background
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        {...props}
      >
        <circle cx="50" cy="50" r="50" fill="#E2E8F0" />
        {/* Background Trees / Outdoor tint */}
        <path d="M0 70C20 60 40 65 60 55C80 45 100 50 100 50V100H0V70Z" fill="#CBD5E1" />
        <path d="M10 50C25 40 45 45 65 35C85 25 100 30 100 30V100H0V50Z" fill="#94A3B8" opacity="0.5" />
        {/* Face */}
        <circle cx="50" cy="45" r="22" fill="#F87171" opacity="0.85" />
        <path d="M32 45C32 30 42 20 50 20C58 20 68 30 68 45C68 55 60 65 50 65C40 65 32 55 32 45Z" fill="#FCA5A5" />
        {/* Dark Hair */}
        <path d="M30 40C28 28 36 15 50 15C64 15 72 28 70 40C68 32 60 25 50 25C40 25 32 32 30 40Z" fill="#1E293B" />
        <path d="M28 42C26 55 32 68 36 75C34 62 32 48 34 40Z" fill="#0F172A" />
        <path d="M72 42C74 55 68 68 64 75C66 62 68 48 66 40Z" fill="#0F172A" />
        {/* Jacket */}
        <path d="M22 100C22 78 35 70 50 70C65 70 78 78 78 100H22Z" fill="#2563EB" />
        <path d="M38 70L50 85L62 70" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  if (index === 2) {
    // Avatar 2: Man wearing VR headset with yellow/orange shirt & blue bg
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        {...props}
      >
        <circle cx="50" cy="50" r="50" fill="#60A5FA" />
        {/* Face */}
        <path d="M33 50C33 34 40 25 50 25C60 25 67 34 67 50C67 62 60 70 50 70C40 70 33 62 33 50Z" fill="#B45309" />
        {/* VR Headset */}
        <rect x="25" y="38" width="50" height="18" rx="7" fill="#15803D" />
        <rect x="30" y="42" width="40" height="10" rx="4" fill="#22C55E" />
        <path d="M25 45H18" stroke="#15803D" strokeWidth="4" />
        <path d="M75 45H82" stroke="#15803D" strokeWidth="4" />
        {/* Hair */}
        <path d="M32 30C35 22 42 18 50 18C58 18 65 22 68 30Z" fill="#1E293B" />
        {/* Shirt */}
        <path d="M20 100C20 78 33 70 50 70C67 70 80 78 80 100H20Z" fill="#F59E0B" />
        <path d="M45 70V82" stroke="#D97706" strokeWidth="3" />
      </svg>
    );
  }

  if (index === 3) {
    // Avatar 3: Woman drinking boba with green shirt & pink bg
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        {...props}
      >
        <circle cx="50" cy="50" r="50" fill="#F472B6" />
        {/* Hair Back */}
        <path d="M25 45C22 65 28 85 35 95H65C72 85 78 65 75 45C75 25 65 15 50 15C35 15 25 25 25 45Z" fill="#1E1B4B" />
        {/* Face */}
        <circle cx="50" cy="48" r="20" fill="#D97706" />
        {/* Green Shirt */}
        <path d="M22 100C22 78 35 70 50 70C65 70 78 78 78 100H22Z" fill="#16A34A" />
        {/* Drink Cup */}
        <rect x="42" y="62" width="16" height="24" rx="4" fill="#FDE047" stroke="#CA8A04" strokeWidth="2" />
        <path d="M50 52V62" stroke="#EAB308" strokeWidth="3" />
      </svg>
    );
  }

  // Avatar 4: 3D character holding flowers with blue bg
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <circle cx="50" cy="50" r="50" fill="#93C5FD" />
      {/* Head */}
      <circle cx="50" cy="42" r="22" fill="#FED7AA" />
      {/* Blue Cap/Hair */}
      <path d="M30 38C30 25 38 18 50 18C62 18 70 25 70 38Z" fill="#1D4ED8" />
      {/* Pink Shirt */}
      <path d="M22 100C22 78 35 70 50 70C65 70 78 78 78 100H22Z" fill="#F43F5E" />
      {/* Bouquet */}
      <circle cx="35" cy="75" r="10" fill="#FACC15" />
      <circle cx="30" cy="70" r="6" fill="#FB7185" />
      <circle cx="40" cy="70" r="6" fill="#38BDF8" />
    </svg>
  );
};

export default AvatarIcon;
