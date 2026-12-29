import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Official MRW TECH Logo presentation:
 * Preserves the native 16:9 (1672x941) aspect ratio with object-contain—no cropping or distortion.
 */
export default function Logo({
  className = '',
  isLink = true,
  size = 'md',
  collapsed = false,
}) {
  const sizeConfig = collapsed
    ? { box: 'w-10 max-h-[32px]', img: 'max-h-[32px]' }
    : size === 'lg'
      ? { box: 'w-44 sm:w-48 max-h-[96px]', img: 'max-h-[96px]' }
      : size === 'sm'
        ? { box: 'w-[112px] max-h-[36px]', img: 'max-h-[36px]' }
        : { box: 'w-[135px] max-h-[42px]', img: 'max-h-[42px]' };

  const content = (
    <div
      className={`inline-flex items-center group select-none cursor-pointer ${className}`}
    >
      <div
        className={`relative ${sizeConfig.box} flex items-center justify-center rounded-lg bg-[#050706] overflow-hidden shrink-0`}
      >
        <img
          src="/assets/branding/mrw-tech-logo.png"
          alt="MRW TECH — Build • Innovate • Create"
          className={`w-full h-auto ${sizeConfig.img} object-contain block`}
        />
      </div>
    </div>
  );

  if (isLink) {
    return (
      <Link to="/" aria-label="MRW TECH Home" className="inline-flex items-center">
        {content}
      </Link>
    );
  }

  return content;
}
