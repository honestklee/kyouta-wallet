import React from 'react';

interface PixelIconProps {
  className?: string;
}

/**
 * Semua ikon menggunakan grid pixel art crisp (shapeRendering="crispEdges")
 */

export function PixelSnowflakeIcon({ className = 'w-6 h-6' }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      {/* Center vertical & horizontal */}
      <rect x="7" y="1" width="2" height="14" />
      <rect x="1" y="7" width="14" height="2" />
      {/* Diagonals */}
      <rect x="3" y="3" width="2" height="2" />
      <rect x="11" y="3" width="2" height="2" />
      <rect x="3" y="11" width="2" height="2" />
      <rect x="11" y="11" width="2" height="2" />
      {/* Tips */}
      <rect x="5" y="2" width="1" height="2" />
      <rect x="10" y="2" width="1" height="2" />
      <rect x="5" y="12" width="1" height="2" />
      <rect x="10" y="12" width="1" height="2" />
      <rect x="2" y="5" width="2" height="1" />
      <rect x="2" y="10" width="2" height="1" />
      <rect x="12" y="5" width="2" height="1" />
      <rect x="12" y="10" width="2" height="1" />
      {/* Center bright dot */}
      <rect x="7" y="7" width="2" height="2" fill="#BAE6FD" />
    </svg>
  );
}

export function PixelDashboardIcon({ className = 'w-5 h-5' }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="2" y="2" width="5" height="5" />
      <rect x="9" y="2" width="5" height="5" />
      <rect x="2" y="9" width="5" height="5" />
      <rect x="9" y="9" width="5" height="5" />
    </svg>
  );
}

export function PixelWalletIcon({ className = 'w-5 h-5' }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="2" y="3" width="11" height="2" />
      <rect x="1" y="5" width="14" height="8" />
      <rect x="2" y="13" width="12" height="1" />
      <rect x="10" y="8" width="5" height="3" fill="#FEF08A" />
      <rect x="11" y="9" width="1" height="1" fill="#0F2942" />
    </svg>
  );
}

export function PixelBankIcon({ className = 'w-5 h-5' }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="7" y="1" width="2" height="1" />
      <rect x="5" y="2" width="6" height="1" />
      <rect x="3" y="3" width="10" height="1" />
      <rect x="1" y="4" width="14" height="2" />
      <rect x="3" y="6" width="2" height="6" />
      <rect x="7" y="6" width="2" height="6" />
      <rect x="11" y="6" width="2" height="6" />
      <rect x="1" y="12" width="14" height="2" />
    </svg>
  );
}

export function PixelPhoneIcon({ className = 'w-5 h-5' }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="4" y="1" width="8" height="14" />
      <rect x="5" y="3" width="6" height="9" fill="#FFFFFF" fillOpacity="0.85" />
      <rect x="7" y="13" width="2" height="1" fill="#FFFFFF" />
    </svg>
  );
}

export function PixelCoinIcon({ className = 'w-5 h-5' }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="5" y="2" width="6" height="12" />
      <rect x="3" y="4" width="10" height="8" />
      <rect x="7" y="5" width="2" height="6" fill="#FEF08A" />
    </svg>
  );
}

export function PixelSwapIcon({ className = 'w-5 h-5' }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="2" y="4" width="9" height="2" />
      <rect x="9" y="2" width="2" height="2" />
      <rect x="11" y="4" width="2" height="2" />
      <rect x="9" y="6" width="2" height="2" />
      <rect x="5" y="10" width="9" height="2" />
      <rect x="5" y="8" width="2" height="2" />
      <rect x="3" y="10" width="2" height="2" />
      <rect x="5" y="12" width="2" height="2" />
    </svg>
  );
}

export function PixelArrowUpIcon({ className = 'w-5 h-5' }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="7" y="2" width="2" height="12" />
      <rect x="5" y="4" width="2" height="2" />
      <rect x="9" y="4" width="2" height="2" />
      <rect x="3" y="6" width="2" height="2" />
      <rect x="11" y="6" width="2" height="2" />
    </svg>
  );
}

export function PixelArrowDownIcon({ className = 'w-5 h-5' }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="7" y="2" width="2" height="12" />
      <rect x="5" y="10" width="2" height="2" />
      <rect x="9" y="10" width="2" height="2" />
      <rect x="3" y="8" width="2" height="2" />
      <rect x="11" y="8" width="2" height="2" />
    </svg>
  );
}

export function PixelBoltIcon({ className = 'w-4 h-4' }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="8" y="1" width="3" height="2" />
      <rect x="6" y="3" width="3" height="2" />
      <rect x="4" y="5" width="4" height="2" />
      <rect x="3" y="7" width="10" height="2" />
      <rect x="8" y="9" width="4" height="2" />
      <rect x="6" y="11" width="3" height="2" />
      <rect x="5" y="13" width="2" height="2" />
    </svg>
  );
}

export function PixelPencilIcon({ className = 'w-4 h-4' }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="11" y="2" width="3" height="3" />
      <rect x="9" y="4" width="3" height="3" />
      <rect x="7" y="6" width="3" height="3" />
      <rect x="5" y="8" width="3" height="3" />
      <rect x="3" y="10" width="3" height="3" />
      <rect x="2" y="12" width="2" height="2" />
    </svg>
  );
}

export function PixelWrenchIcon({ className = 'w-4 h-4' }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="9" y="2" width="4" height="2" />
      <rect x="8" y="4" width="2" height="3" />
      <rect x="12" y="4" width="2" height="3" />
      <rect x="6" y="7" width="4" height="2" />
      <rect x="4" y="9" width="4" height="2" />
      <rect x="2" y="11" width="4" height="3" />
    </svg>
  );
}

export function PixelPlusIcon({ className = 'w-4 h-4' }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="7" y="2" width="2" height="12" />
      <rect x="2" y="7" width="12" height="2" />
    </svg>
  );
}

export function PixelCloseIcon({ className = 'w-4 h-4' }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="3" y="3" width="2" height="2" />
      <rect x="11" y="3" width="2" height="2" />
      <rect x="5" y="5" width="2" height="2" />
      <rect x="9" y="5" width="2" height="2" />
      <rect x="7" y="7" width="2" height="2" />
      <rect x="5" y="9" width="2" height="2" />
      <rect x="9" y="9" width="2" height="2" />
      <rect x="3" y="11" width="2" height="2" />
      <rect x="11" y="11" width="2" height="2" />
    </svg>
  );
}

export function PixelCheckIcon({ className = 'w-4 h-4' }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="12" y="4" width="2" height="2" />
      <rect x="10" y="6" width="2" height="2" />
      <rect x="8" y="8" width="2" height="2" />
      <rect x="6" y="10" width="2" height="2" />
      <rect x="4" y="8" width="2" height="2" />
      <rect x="2" y="6" width="2" height="2" />
    </svg>
  );
}

export function PixelSearchIcon({ className = 'w-4 h-4' }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="4" y="2" width="5" height="2" />
      <rect x="2" y="4" width="2" height="5" />
      <rect x="9" y="4" width="2" height="5" />
      <rect x="4" y="9" width="5" height="2" />
      <rect x="10" y="10" width="2" height="2" />
      <rect x="12" y="12" width="2" height="2" />
    </svg>
  );
}

export function PixelLogoutIcon({ className = 'w-4 h-4' }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="2" y="2" width="6" height="2" />
      <rect x="2" y="4" width="2" height="8" />
      <rect x="2" y="12" width="6" height="2" />
      <rect x="7" y="7" width="7" height="2" />
      <rect x="11" y="5" width="2" height="2" />
      <rect x="11" y="9" width="2" height="2" />
    </svg>
  );
}

export function PixelChartIcon({ className = 'w-5 h-5' }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="2" y="9" width="3" height="5" />
      <rect x="6" y="5" width="3" height="9" />
      <rect x="10" y="2" width="3" height="12" />
      <rect x="1" y="14" width="14" height="1" />
    </svg>
  );
}

export function PixelLockIcon({ className = 'w-4 h-4' }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="5" y="2" width="6" height="2" />
      <rect x="4" y="4" width="2" height="3" />
      <rect x="10" y="4" width="2" height="3" />
      <rect x="3" y="7" width="10" height="7" />
      <rect x="7" y="9" width="2" height="3" fill="#FFFFFF" />
    </svg>
  );
}

export function PixelMailIcon({ className = 'w-4 h-4' }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="2" y="3" width="12" height="10" />
      <rect x="3" y="4" width="2" height="2" fill="#FFFFFF" />
      <rect x="11" y="4" width="2" height="2" fill="#FFFFFF" />
      <rect x="5" y="6" width="2" height="2" fill="#FFFFFF" />
      <rect x="9" y="6" width="2" height="2" fill="#FFFFFF" />
      <rect x="7" y="8" width="2" height="2" fill="#FFFFFF" />
    </svg>
  );
}

export function PixelEyeIcon({ className = 'w-4 h-4' }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="4" y="4" width="8" height="2" />
      <rect x="2" y="6" width="12" height="4" />
      <rect x="4" y="10" width="8" height="2" />
      <rect x="6" y="6" width="4" height="4" fill="#FFFFFF" />
      <rect x="7" y="7" width="2" height="2" />
    </svg>
  );
}

export function PixelShieldIcon({ className = 'w-4 h-4' }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <rect x="3" y="2" width="10" height="6" />
      <rect x="4" y="8" width="8" height="3" />
      <rect x="6" y="11" width="4" height="2" />
      <rect x="7" y="13" width="2" height="1" />
    </svg>
  );
}

export function PixelSnowPattern({ className = '' }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" aria-hidden="true">
      <defs>
        <pattern id="pixel-snow" width="32" height="32" patternUnits="userSpaceOnUse">
          <rect x="4" y="4" width="2" height="2" fill="currentColor" />
          <rect x="2" y="6" width="2" height="2" fill="currentColor" />
          <rect x="6" y="6" width="2" height="2" fill="currentColor" />
          <rect x="4" y="8" width="2" height="2" fill="currentColor" />
          <rect x="20" y="18" width="2" height="2" fill="currentColor" />
          <rect x="18" y="20" width="2" height="2" fill="currentColor" />
          <rect x="22" y="20" width="2" height="2" fill="currentColor" />
          <rect x="20" y="22" width="2" height="2" fill="currentColor" />
          <rect x="26" y="4" width="2" height="2" fill="currentColor" opacity="0.6" />
          <rect x="8" y="24" width="2" height="2" fill="currentColor" opacity="0.6" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#pixel-snow)" />
    </svg>
  );
}
