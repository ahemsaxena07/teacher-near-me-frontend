import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
  Check,
  Mail,
  Shield,
  Sparkles,
  UserPlus,
  Search,
  Send,
  PhoneCall,
  Radar,
  Navigation,
  Smartphone,
} from 'lucide-react';

/**
 * Brand Logo Component
 * Houses the white `drope` wordmark inside a crisp #070F2B rounded pill
 * so it remains unaltered and legible on #FFFFFF surfaces.
 */
const DropeLogo = ({ className = 'h-9' }) => (
  <span
    className={`inline-flex items-center justify-center rounded-xl bg-[#070F2B] px-3.5 py-1.5 select-none shadow-[0_6px_16px_rgba(7,15,43,0.12)] ${className}`}
    aria-label="drope"
  >
    <svg
      viewBox="-0.5 0 107.2 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-auto block"
      aria-hidden="true"
    >
      {/* d */}
      <path
        d="M19.5 4V29.5H16.2V26.4C14.8 28.6 12.4 30 9.4 30C4.2 30 0.5 25.9 0.5 20.5C0.5 15.1 4.2 11 9.4 11C12.4 11 14.8 12.4 16.2 14.6V4H19.5ZM10 26.9C13.8 26.9 16.3 24.2 16.3 20.5C16.3 16.8 13.8 14.1 10 14.1C6.2 14.1 3.8 16.8 3.8 20.5C3.8 24.2 6.2 26.9 10 26.9Z"
        fill="#FFFFFF"
      />
      {/* r */}
      <path
        d="M25.5 11.5H28.8V14.7C29.8 12.4 31.9 11.1 34.6 11.1C35.3 11.1 35.9 11.2 36.4 11.4V14.7C35.7 14.4 35.0 14.3 34.1 14.3C30.9 14.3 28.8 16.6 28.8 20.2V29.5H25.5V11.5Z"
        fill="#FFFFFF"
      />
      {/* o (radar target mark) */}
      <g transform="translate(49.5, 20.5)">
        <path
          d="M-9.2 -2.2A9.5 9.5 0 0 1 9.2 -2.2H5.8A6.2 6.2 0 0 0 -5.8 -2.2H-9.2Z"
          fill="#FFFFFF"
        />
        <path
          d="M9.2 2.2A9.5 9.5 0 0 1 -9.2 2.2H-5.8A6.2 6.2 0 0 0 5.8 2.2H9.2Z"
          fill="#FFFFFF"
        />
        <circle cx="0" cy="0" r="3.8" fill="#FFFFFF" />
      </g>
      {/* p */}
      <path
        d="M64.5 11.5H67.8V14.6C69.2 12.4 71.6 11 74.6 11C79.8 11 83.5 15.1 83.5 20.5C83.5 25.9 79.8 30 74.6 30C71.6 30 69.2 28.6 67.8 26.4V36.5H64.5V11.5ZM74 26.9C77.8 26.9 80.2 24.2 80.2 20.5C80.2 16.8 77.8 14.1 74 14.1C70.2 14.1 67.7 16.8 67.7 20.5C67.7 24.2 70.2 26.9 74 26.9Z"
        fill="#FFFFFF"
      />
      {/* e */}
      <path
        d="M96.8 30C91.1 30 87.2 25.9 87.2 20.5C87.2 15.1 91.1 11 96.6 11C102.1 11 105.7 15.0 105.7 20.2C105.7 20.7 105.7 21.2 105.6 21.6H90.6C91.0 24.9 93.4 27.0 96.9 27.0C99.5 27.0 101.4 25.9 102.4 24.1L105.2 25.7C103.6 28.4 100.6 30 96.8 30ZM90.7 19.0H102.3C101.9 15.9 99.7 13.9 96.6 13.9C93.5 13.9 91.2 15.9 90.7 19.0Z"
        fill="#FFFFFF"
      />
    </svg>
  </span>
);

/**
 * Isometric Architectural Building & Neighborhood Home Helpers
 * Renders realistic pitched-roof family homes, mid-rise apartment blocks,
 * stepped terraced townhouses, and streetscape trees strictly in #FFFFFF
 * and #070F2B opacity levels.
 */
const ISO_COS = 0.866;
const ISO_SIN = 0.5;

const isoPt = (x, y, u, v, z = 0) => [
  x + (v - u) * ISO_COS,
  y - (u + v) * ISO_SIN - z,
];

const ptsStr = (pts) => pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');

const IsoArchitecturalStructure = ({
  type = 'house',
  x,
  y,
  w = 28,
  d = 24,
  h = 26,
  stories = 3,
  accent = false,
  delay = 0,
  floatAmp = 2.2,
  prefersReducedMotion = false,
}) => {
  const wallLeft = accent ? 'rgba(7, 15, 43, 0.24)' : 'rgba(7, 15, 43, 0.085)';
  const wallRight = accent ? 'rgba(7, 15, 43, 0.14)' : 'rgba(7, 15, 43, 0.045)';
  const roofMain = accent ? 'rgba(7, 15, 43, 0.19)' : 'rgba(255, 255, 255, 0.98)';
  const roofShade = accent ? 'rgba(7, 15, 43, 0.30)' : 'rgba(7, 15, 43, 0.13)';
  const strokeCol = accent ? 'rgba(7, 15, 43, 0.30)' : 'rgba(7, 15, 43, 0.14)';
  const winGlow = accent ? 'rgba(255, 224, 130, 0.85)' : 'rgba(253, 216, 112, 0.72)';
  const winGlowStroke = accent ? 'rgba(245, 180, 50, 0.5)' : 'rgba(235, 175, 55, 0.42)';
  const winDim = accent ? 'rgba(255, 255, 255, 0.35)' : 'rgba(7, 15, 43, 0.09)';

  // Helper to project a rectangular window quad onto the left face (v = 0)
  const renderLeftWindow = (u0, u1, z0, z1, lit = true, key) => (
    <polygon
      key={key}
      points={ptsStr([
        isoPt(x, y, u0, 0, z0),
        isoPt(x, y, u1, 0, z0),
        isoPt(x, y, u1, 0, z1),
        isoPt(x, y, u0, 0, z1),
      ])}
      fill={lit ? winGlow : winDim}
      stroke={lit ? winGlowStroke : 'none'}
      strokeWidth={lit ? '0.6' : '0'}
      filter={lit ? 'url(#warmWindowGlow)' : undefined}
    />
  );

  // Helper to project a rectangular window quad onto the right face (u = 0)
  const renderRightWindow = (v0, v1, z0, z1, lit = true, key) => (
    <polygon
      key={key}
      points={ptsStr([
        isoPt(x, y, 0, v0, z0),
        isoPt(x, y, 0, v1, z0),
        isoPt(x, y, 0, v1, z1),
        isoPt(x, y, 0, v0, z1),
      ])}
      fill={lit ? winGlow : winDim}
      stroke={lit ? winGlowStroke : 'none'}
      strokeWidth={lit ? '0.6' : '0'}
      filter={lit ? 'url(#warmWindowGlow)' : undefined}
    />
  );

  const renderShape = () => {
    // 1. PITCHED-ROOF FAMILY HOME (Gable roof, chimney, doorway & warm windows)
    if (type === 'house') {
      const roofH = Math.round(h * 0.56);
      const b0 = isoPt(x, y, 0, 0, 0);
      const bL = isoPt(x, y, w, 0, 0);
      const bR = isoPt(x, y, 0, d, 0);

      const t0 = isoPt(x, y, 0, 0, h);
      const tL = isoPt(x, y, w, 0, h);
      const tR = isoPt(x, y, 0, d, h);
      const tBack = isoPt(x, y, w, d, h);

      // Gable ridge running along the d (right) axis centered on w/2
      const ridgeFront = isoPt(x, y, w * 0.5, 0, h + roofH);
      const ridgeBack = isoPt(x, y, w * 0.5, d, h + roofH);

      // Slight roof overhang
      const ov = 2.2;
      const eaveFrontR = isoPt(x, y, -ov, -ov, h - 0.8);
      const eaveBackR = isoPt(x, y, -ov, d + ov, h - 0.8);
      const eaveFrontL = isoPt(x, y, w + ov, -ov, h - 0.8);
      const rPeakFront = isoPt(x, y, w * 0.5, -ov, h + roofH);
      const rPeakBack = isoPt(x, y, w * 0.5, d + ov, h + roofH);

      // Small chimney on rear slope
      const chBase0 = isoPt(x, y, w * 0.25, d * 0.65, h + roofH * 0.45);
      const chBaseL = isoPt(x, y, w * 0.38, d * 0.65, h + roofH * 0.45);
      const chBaseR = isoPt(x, y, w * 0.25, d * 0.78, h + roofH * 0.45);
      const chTop0 = isoPt(x, y, w * 0.25, d * 0.65, h + roofH + 5);
      const chTopL = isoPt(x, y, w * 0.38, d * 0.65, h + roofH + 5);
      const chTopB = isoPt(x, y, w * 0.38, d * 0.78, h + roofH + 5);
      const chTopR = isoPt(x, y, w * 0.25, d * 0.78, h + roofH + 5);

      return (
        <g>
          {/* Left gable wall (pentagon) */}
          <polygon
            points={ptsStr([bL, b0, t0, ridgeFront, tL])}
            fill={wallLeft}
            stroke={strokeCol}
            strokeWidth="0.85"
            strokeLinejoin="round"
          />
          {/* Right side wall */}
          <polygon
            points={ptsStr([b0, bR, tR, t0])}
            fill={wallRight}
            stroke={strokeCol}
            strokeWidth="0.85"
            strokeLinejoin="round"
          />

          {/* Front door on right or left wall + windows */}
          {renderLeftWindow(w * 0.18, w * 0.40, h * 0.28, h * 0.64, true, 'hl1')}
          {renderLeftWindow(w * 0.58, w * 0.80, h * 0.28, h * 0.64, false, 'hl2')}
          {/* Gable attic round/square window */}
          {renderLeftWindow(w * 0.42, w * 0.58, h * 0.88, h + roofH * 0.42, true, 'hl-attic')}

          {/* Doorway on right wall */}
          <polygon
            points={ptsStr([
              isoPt(x, y, 0, d * 0.22, 0),
              isoPt(x, y, 0, d * 0.42, 0),
              isoPt(x, y, 0, d * 0.42, h * 0.58),
              isoPt(x, y, 0, d * 0.22, h * 0.58),
            ])}
            fill={accent ? 'rgba(255,255,255,0.55)' : 'rgba(7,15,43,0.28)'}
          />
          {renderRightWindow(d * 0.56, d * 0.80, h * 0.30, h * 0.64, true, 'hr1')}

          {/* Back roof slope peek */}
          <polygon
            points={ptsStr([tL, ridgeFront, ridgeBack, tBack])}
            fill={roofShade}
            stroke={strokeCol}
            strokeWidth="0.85"
            strokeLinejoin="round"
          />
          {/* Front sunlit roof slope */}
          <polygon
            points={ptsStr([eaveFrontR, eaveBackR, rPeakBack, rPeakFront])}
            fill={roofMain}
            stroke={strokeCol}
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
          {/* Gable fascia trim */}
          <polyline
            points={ptsStr([eaveFrontL, rPeakFront, eaveFrontR])}
            fill="none"
            stroke={strokeCol}
            strokeWidth="1.15"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Chimney */}
          <polygon
            points={ptsStr([chBaseL, chBase0, chTop0, chTopL])}
            fill={wallLeft}
            stroke={strokeCol}
            strokeWidth="0.7"
          />
          <polygon
            points={ptsStr([chBase0, chBaseR, chTopR, chTop0])}
            fill={wallRight}
            stroke={strokeCol}
            strokeWidth="0.7"
          />
          <polygon
            points={ptsStr([chTopL, chTopB, chTopR, chTop0])}
            fill={roofMain}
            stroke={strokeCol}
            strokeWidth="0.7"
          />
        </g>
      );
    }

    // 2. MID-RISE RESIDENTIAL APARTMENT BLOCK (Parapet roof, cornice & window grid)
    if (type === 'apartment') {
      const b0 = isoPt(x, y, 0, 0, 0);
      const bL = isoPt(x, y, w, 0, 0);
      const bR = isoPt(x, y, 0, d, 0);

      const t0 = isoPt(x, y, 0, 0, h);
      const tL = isoPt(x, y, w, 0, h);
      const tR = isoPt(x, y, 0, d, h);
      const tB = isoPt(x, y, w, d, h);

      // Recessed rooftop parapet inner well
      const pInset = 3.2;
      const p0 = isoPt(x, y, pInset, pInset, h);
      const pL = isoPt(x, y, w - pInset, pInset, h);
      const pR = isoPt(x, y, pInset, d - pInset, h);
      const pB = isoPt(x, y, w - pInset, d - pInset, h);

      // Rooftop stairwell / utility penthouse
      const ph0 = isoPt(x, y, w * 0.35, d * 0.35, h);
      const phL = isoPt(x, y, w * 0.68, d * 0.35, h);
      const phR = isoPt(x, y, w * 0.35, d * 0.68, h);
      const pht0 = isoPt(x, y, w * 0.35, d * 0.35, h + 7);
      const phtL = isoPt(x, y, w * 0.68, d * 0.35, h + 7);
      const phtR = isoPt(x, y, w * 0.35, d * 0.68, h + 7);
      const phtB = isoPt(x, y, w * 0.68, d * 0.68, h + 7);

      const leftWindows = [];
      const rightWindows = [];
      const floorStep = (h - 10) / stories;

      for (let s = 0; s < stories; s++) {
        const z0 = 7 + s * floorStep + floorStep * 0.22;
        const z1 = 7 + s * floorStep + floorStep * 0.72;
        leftWindows.push(
          renderLeftWindow(w * 0.16, w * 0.42, z0, z1, (s + 1) % 2 === 1, `al-${s}-1`),
          renderLeftWindow(w * 0.58, w * 0.84, z0, z1, s % 2 === 0, `al-${s}-2`)
        );
        rightWindows.push(
          renderRightWindow(d * 0.16, d * 0.42, z0, z1, s % 2 === 0, `ar-${s}-1`),
          renderRightWindow(d * 0.58, d * 0.84, z0, z1, (s + 1) % 3 !== 0, `ar-${s}-2`)
        );
      }

      return (
        <g>
          {/* Main left & right facades */}
          <polygon
            points={ptsStr([bL, b0, t0, tL])}
            fill={wallLeft}
            stroke={strokeCol}
            strokeWidth="0.85"
            strokeLinejoin="round"
          />
          <polygon
            points={ptsStr([b0, bR, tR, t0])}
            fill={wallRight}
            stroke={strokeCol}
            strokeWidth="0.85"
            strokeLinejoin="round"
          />

          {/* Subtle horizontal cornice band near roofline */}
          <polyline
            points={ptsStr([
              isoPt(x, y, w, 0, h - 3.5),
              isoPt(x, y, 0, 0, h - 3.5),
              isoPt(x, y, 0, d, h - 3.5),
            ])}
            fill="none"
            stroke={strokeCol}
            strokeWidth="0.8"
          />

          {/* Ground-floor entrance canopy on right wall */}
          <polygon
            points={ptsStr([
              isoPt(x, y, 0, d * 0.36, 0),
              isoPt(x, y, 0, d * 0.64, 0),
              isoPt(x, y, 0, d * 0.64, 6),
              isoPt(x, y, 0, d * 0.36, 6),
            ])}
            fill={accent ? 'rgba(255,255,255,0.48)' : 'rgba(7,15,43,0.22)'}
          />

          {leftWindows}
          {rightWindows}

          {/* Roof deck & parapet */}
          <polygon
            points={ptsStr([tL, tB, tR, t0])}
            fill={roofMain}
            stroke={strokeCol}
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
          <polygon
            points={ptsStr([pL, pB, pR, p0])}
            fill={roofShade}
            stroke={strokeCol}
            strokeWidth="0.65"
            strokeLinejoin="round"
          />

          {/* Rooftop stairwell penthouse */}
          <polygon
            points={ptsStr([phL, ph0, pht0, phtL])}
            fill={wallLeft}
            stroke={strokeCol}
            strokeWidth="0.7"
          />
          <polygon
            points={ptsStr([ph0, phR, phtR, pht0])}
            fill={wallRight}
            stroke={strokeCol}
            strokeWidth="0.7"
          />
          <polygon
            points={ptsStr([phtL, phtB, phtR, pht0])}
            fill={roofMain}
            stroke={strokeCol}
            strokeWidth="0.7"
          />
        </g>
      );
    }

    // 3. STEPPED TERRACED TOWNHOUSE (Two-tier split-level residence with balcony terrace)
    const lowerH = Math.round(h * 0.62);
    const splitU = w * 0.54;

    const b0 = isoPt(x, y, 0, 0, 0);
    const bL = isoPt(x, y, w, 0, 0);
    const bR = isoPt(x, y, 0, d, 0);

    // Upper tower (u: 0 -> splitU, height: h)
    const ut0 = isoPt(x, y, 0, 0, h);
    const utSplit = isoPt(x, y, splitU, 0, h);
    const utR = isoPt(x, y, 0, d, h);
    const utBack = isoPt(x, y, splitU, d, h);

    // Lower terrace wing (u: splitU -> w, height: lowerH)
    const ltSplitTop = isoPt(x, y, splitU, 0, lowerH);
    const ltL = isoPt(x, y, w, 0, lowerH);
    const ltBack = isoPt(x, y, w, d, lowerH);
    const ltInnerBack = isoPt(x, y, splitU, d, lowerH);

    return (
      <g>
        {/* Full Left Wall (stepped silhouette) */}
        <polygon
          points={ptsStr([bL, b0, ut0, utSplit, ltSplitTop, ltL])}
          fill={wallLeft}
          stroke={strokeCol}
          strokeWidth="0.85"
          strokeLinejoin="round"
        />
        {/* Right Wall */}
        <polygon
          points={ptsStr([b0, bR, utR, ut0])}
          fill={wallRight}
          stroke={strokeCol}
          strokeWidth="0.85"
          strokeLinejoin="round"
        />

        {/* Lower terrace roof deck */}
        <polygon
          points={ptsStr([ltL, ltBack, ltInnerBack, ltSplitTop])}
          fill={roofMain}
          stroke={strokeCol}
          strokeWidth="0.85"
          strokeLinejoin="round"
        />
        {/* Upper roof deck */}
        <polygon
          points={ptsStr([utSplit, utBack, utR, ut0])}
          fill={roofMain}
          stroke={strokeCol}
          strokeWidth="0.85"
          strokeLinejoin="round"
        />

        {/* Windows across both tiers */}
        {renderLeftWindow(w * 0.14, w * 0.40, h * 0.68, h * 0.88, true, 'tw-u1')}
        {renderLeftWindow(w * 0.14, w * 0.40, lowerH * 0.34, lowerH * 0.68, false, 'tw-l1')}
        {renderLeftWindow(w * 0.62, w * 0.86, lowerH * 0.34, lowerH * 0.68, true, 'tw-l2')}

        {renderRightWindow(d * 0.20, d * 0.46, h * 0.68, h * 0.88, true, 'tw-ru1')}
        {renderRightWindow(d * 0.56, d * 0.82, h * 0.68, h * 0.88, false, 'tw-ru2')}
        {renderRightWindow(d * 0.20, d * 0.46, lowerH * 0.34, lowerH * 0.68, true, 'tw-rl1')}
        {renderRightWindow(d * 0.56, d * 0.82, lowerH * 0.34, lowerH * 0.68, true, 'tw-rl2')}
      </g>
    );
  };

  return (
    <motion.g
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
      animate={
        prefersReducedMotion
          ? { opacity: 1, y: 0 }
          : {
              opacity: 1,
              y: [0, -floatAmp, 0],
            }
      }
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : {
              opacity: { duration: 0.65, delay },
              y: {
                duration: 5.2 + (delay % 2) * 1.5,
                delay: delay + 0.35,
                repeat: Infinity,
                ease: 'easeInOut',
              },
            }
      }
    >
      {renderShape()}
    </motion.g>
  );
};

/**
 * Subtle Isometric Neighborhood Tree Accent
 * Layered diamond/octagonal canopy rendered purely in #FFFFFF & #070F2B opacities.
 */
const IsoTree = ({ x, y, scale = 1 }) => {
  const s = scale;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      {/* Ground shadow */}
      <ellipse cx="0" cy="1" rx="8" ry="4.5" fill="#070F2B" fillOpacity="0.08" />
      {/* Trunk */}
      <rect x="-1.2" y="-7" width="2.4" height="7" fill="#070F2B" fillOpacity="0.32" />
      {/* Lower foliage tier */}
      <polygon
        points="0,-19 -9,-12 0,-7 9,-12"
        fill="#FFFFFF"
        stroke="#070F2B"
        strokeOpacity="0.18"
        strokeWidth="0.8"
      />
      <polygon points="0,-19 -9,-12 0,-7" fill="#070F2B" fillOpacity="0.11" />
      {/* Upper foliage crown */}
      <polygon
        points="0,-25 -6.5,-19 0,-15 6.5,-19"
        fill="#FFFFFF"
        stroke="#070F2B"
        strokeOpacity="0.18"
        strokeWidth="0.8"
      />
      <polygon points="0,-25 -6.5,-19 0,-15" fill="#070F2B" fillOpacity="0.08" />
    </g>
  );
};

/**
 * Animated Earth Horizon & Realistic Isometric Neighborhood Background
 * Features pitched-roof family homes, mid-rise residential apartment blocks,
 * stepped townhouses, subtle neighborhood pathways, and trees across the Earth dome,
 * rendered strictly in #FFFFFF and #070F2B opacity shades.
 */
const EarthCityscapeHeroBg = () => {
  const prefersReducedMotion = useReducedMotion();

  // Architectural neighborhood structures arranged back-to-front across the curved Earth dome
  const structures = [
    // Far horizon row (soft atmospheric silhouettes)
    { type: 'house', x: 425, y: 318, w: 22, d: 18, h: 16, accent: false, delay: 0.05, floatAmp: 1.5 },
    { type: 'apartment', x: 505, y: 304, w: 24, d: 22, h: 38, stories: 3, accent: true, delay: 0.1, floatAmp: 2.0 },
    { type: 'townhouse', x: 590, y: 294, w: 28, d: 22, h: 32, accent: false, delay: 0.14, floatAmp: 1.8 },
    { type: 'apartment', x: 685, y: 288, w: 26, d: 24, h: 52, stories: 4, accent: true, delay: 0.18, floatAmp: 2.4 },
    { type: 'house', x: 775, y: 288, w: 26, d: 22, h: 20, accent: false, delay: 0.22, floatAmp: 1.6 },
    { type: 'apartment', x: 865, y: 295, w: 24, d: 22, h: 44, stories: 3, accent: true, delay: 0.26, floatAmp: 2.2 },
    { type: 'house', x: 950, y: 308, w: 24, d: 20, h: 18, accent: false, delay: 0.3, floatAmp: 1.5 },
    { type: 'townhouse', x: 1030, y: 325, w: 24, d: 20, h: 24, accent: false, delay: 0.34, floatAmp: 1.5 },

    // Mid-back neighborhood row
    { type: 'house', x: 355, y: 356, w: 24, d: 20, h: 18, accent: false, delay: 0.12, floatAmp: 1.8 },
    { type: 'townhouse', x: 450, y: 342, w: 30, d: 24, h: 38, accent: true, delay: 0.16, floatAmp: 2.2 },
    { type: 'apartment', x: 545, y: 332, w: 30, d: 26, h: 58, stories: 4, accent: false, delay: 0.2, floatAmp: 2.4 },
    { type: 'apartment', x: 640, y: 326, w: 32, d: 28, h: 72, stories: 5, accent: false, delay: 0.24, floatAmp: 2.8 },
    { type: 'apartment', x: 738, y: 324, w: 30, d: 26, h: 64, stories: 4, accent: true, delay: 0.28, floatAmp: 2.6 },
    { type: 'house', x: 832, y: 334, w: 28, d: 24, h: 22, accent: false, delay: 0.32, floatAmp: 2.0 },
    { type: 'townhouse', x: 920, y: 346, w: 28, d: 22, h: 36, accent: true, delay: 0.36, floatAmp: 2.2 },
    { type: 'house', x: 1012, y: 362, w: 24, d: 20, h: 19, accent: false, delay: 0.4, floatAmp: 1.6 },

    // Center hero row
    { type: 'townhouse', x: 305, y: 398, w: 28, d: 22, h: 30, accent: true, delay: 0.18, floatAmp: 2.0 },
    { type: 'house', x: 405, y: 386, w: 30, d: 24, h: 22, accent: false, delay: 0.22, floatAmp: 2.2 },
    { type: 'apartment', x: 505, y: 374, w: 32, d: 28, h: 54, stories: 4, accent: true, delay: 0.26, floatAmp: 2.6 },
    { type: 'townhouse', x: 605, y: 368, w: 34, d: 28, h: 46, accent: false, delay: 0.3, floatAmp: 2.4 },
    { type: 'apartment', x: 705, y: 366, w: 34, d: 30, h: 76, stories: 5, accent: true, delay: 0.34, floatAmp: 2.8 },
    { type: 'house', x: 812, y: 374, w: 30, d: 26, h: 24, accent: false, delay: 0.38, floatAmp: 2.2 },
    { type: 'apartment', x: 902, y: 386, w: 28, d: 26, h: 46, stories: 3, accent: true, delay: 0.42, floatAmp: 2.4 },
    { type: 'house', x: 992, y: 402, w: 26, d: 22, h: 20, accent: false, delay: 0.46, floatAmp: 1.8 },
    { type: 'townhouse', x: 1075, y: 420, w: 24, d: 20, h: 26, accent: true, delay: 0.5, floatAmp: 1.8 },

    // Foreground residential street blocks
    { type: 'house', x: 365, y: 434, w: 28, d: 22, h: 21, accent: false, delay: 0.28, floatAmp: 2.0 },
    { type: 'townhouse', x: 465, y: 422, w: 30, d: 24, h: 36, accent: false, delay: 0.32, floatAmp: 2.2 },
    { type: 'house', x: 568, y: 416, w: 32, d: 26, h: 24, accent: true, delay: 0.36, floatAmp: 2.4 },
    { type: 'house', x: 668, y: 414, w: 32, d: 26, h: 23, accent: false, delay: 0.4, floatAmp: 2.0 },
    { type: 'townhouse', x: 768, y: 418, w: 32, d: 26, h: 42, accent: true, delay: 0.44, floatAmp: 2.5 },
    { type: 'house', x: 868, y: 428, w: 28, d: 24, h: 21, accent: false, delay: 0.48, floatAmp: 2.0 },
    { type: 'house', x: 956, y: 442, w: 26, d: 22, h: 19, accent: true, delay: 0.52, floatAmp: 1.8 },
  ];

  const trees = [
    { x: 415, y: 348, scale: 0.85 },
    { x: 588, y: 330, scale: 0.9 },
    { x: 792, y: 328, scale: 0.95 },
    { x: 462, y: 382, scale: 1.0 },
    { x: 656, y: 366, scale: 0.95 },
    { x: 862, y: 378, scale: 1.0 },
    { x: 522, y: 418, scale: 1.05 },
    { x: 622, y: 414, scale: 0.95 },
    { x: 822, y: 422, scale: 1.05 },
    { x: 916, y: 432, scale: 0.9 },
  ];

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Main SVG Earth Dome + Realistic Isometric Neighborhood */}
      <svg
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full"
      >
        <defs>
          {/* Soft warm ambient glow filter for lit building & home windows */}
          <filter id="warmWindowGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="1.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Soft radial Earth glow */}
          <radialGradient id="dropeEarthSurface" cx="50%" cy="22%" r="72%">
            <stop offset="0%" stopColor="#070F2B" stopOpacity="0.065" />
            <stop offset="55%" stopColor="#070F2B" stopOpacity="0.035" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>

          {/* Top-to-bottom fade mask so content & adjacent white sections blend seamlessly */}
          <linearGradient id="dropeVerticalFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.94" />
            <stop offset="28%" stopColor="#FFFFFF" stopOpacity="0.18" />
            <stop offset="76%" stopColor="#FFFFFF" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
          </linearGradient>

          <clipPath id="earthHorizonClip">
            <ellipse cx="720" cy="790" rx="1080" ry="540" />
          </clipPath>
        </defs>

        {/* Curved Earth Horizon Sphere */}
        <g clipPath="url(#earthHorizonClip)">
          <ellipse cx="720" cy="790" rx="1080" ry="540" fill="url(#dropeEarthSurface)" />

          {/* Subtle stylized continent silhouettes on the right/left horizon */}
          <motion.g
            animate={prefersReducedMotion ? {} : { x: [-8, 8, -8] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
            fill="#070F2B"
            fillOpacity="0.045"
          >
            <path d="M1060 310 C1110 295, 1175 305, 1220 335 C1255 360, 1280 410, 1245 445 C1210 475, 1160 455, 1130 420 C1105 390, 1040 355, 1060 310 Z" />
            <path d="M1190 475 C1235 465, 1295 495, 1310 545 C1320 585, 1275 620, 1230 600 C1195 585, 1170 515, 1190 475 Z" />
            <path d="M160 355 C210 335, 275 350, 295 395 C315 435, 275 480, 225 470 C180 460, 130 390, 160 355 Z" />
          </motion.g>

          {/* Subtle Isometric Street Grid Lines across the neighbourhood */}
          <g stroke="#070F2B" strokeOpacity="0.055" strokeWidth="1">
            <line x1="270" y1="455" x2="770" y2="275" />
            <line x1="340" y1="485" x2="885" y2="288" />
            <line x1="445" y1="505" x2="995" y2="306" />
            <line x1="345" y1="315" x2="985" y2="475" />
            <line x1="455" y1="292" x2="1095" y2="452" />
          </g>

          {/* Subtle Earth Latitude / Longitude Arcs */}
          <ellipse
            cx="720"
            cy="790"
            rx="940"
            ry="460"
            fill="none"
            stroke="#070F2B"
            strokeOpacity="0.06"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          <ellipse
            cx="720"
            cy="790"
            rx="760"
            ry="365"
            fill="none"
            stroke="#070F2B"
            strokeOpacity="0.05"
            strokeWidth="1"
          />
        </g>

        {/* Crisp Earth Horizon Rim Line */}
        <path
          d="M -260 560 A 1080 540 0 0 1 1700 560"
          fill="none"
          stroke="#070F2B"
          strokeOpacity="0.12"
          strokeWidth="1.5"
        />

        {/* Expanding Radar Pulse Waves centered on the local neighbourhood */}
        {!prefersReducedMotion && (
          <g transform="translate(705, 375)">
            <motion.ellipse
              cx="0"
              cy="0"
              rx="40"
              ry="20"
              fill="none"
              stroke="#070F2B"
              strokeWidth="1.4"
              initial={{ rx: 36, ry: 18, opacity: 0.32 }}
              animate={{ rx: 340, ry: 170, opacity: 0 }}
              transition={{ duration: 4.4, repeat: Infinity, ease: 'easeOut' }}
            />
            <motion.ellipse
              cx="0"
              cy="0"
              rx="40"
              ry="20"
              fill="none"
              stroke="#070F2B"
              strokeWidth="1.2"
              initial={{ rx: 36, ry: 18, opacity: 0.25 }}
              animate={{ rx: 340, ry: 170, opacity: 0 }}
              transition={{ duration: 4.4, delay: 2.2, repeat: Infinity, ease: 'easeOut' }}
            />
          </g>
        )}

        {/* Realistic Isometric Homes, Townhouses & Residential Buildings */}
        <g>
          {structures.map((b, idx) => (
            <IsoArchitecturalStructure
              key={idx}
              type={b.type}
              x={b.x}
              y={b.y}
              w={b.w}
              d={b.d}
              h={b.h}
              stories={b.stories}
              accent={b.accent}
              delay={b.delay}
              floatAmp={b.floatAmp}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </g>

        {/* Subtle Isometric Streetscape Trees */}
        <g>
          {trees.map((t, idx) => (
            <IsoTree key={idx} x={t.x} y={t.y} scale={t.scale} />
          ))}
        </g>

        {/* Center "You" Anchor Dot on the Neighbourhood Grid */}
        <g transform="translate(705, 376)">
          <circle r="10" fill="#070F2B" fillOpacity="0.12" />
          <circle r="4.5" fill="#070F2B" />
        </g>

        {/* Smooth White Edge Fade Overlay */}
        <rect x="0" y="0" width="1440" height="760" fill="url(#dropeVerticalFade)" />
      </svg>

      {/* Radial white vignette behind centered hero headline & store buttons for crisp contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 34%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.72) 34%, rgba(255,255,255,0) 72%)',
        }}
      />
    </div>
  );
};

/**
 * Interactive Mobile App Preview Frame with Floating Feature Cards
 * Inspired by the sleek device showcase layout, strictly using #070F2B & #FFFFFF
 * and zero invented statistics or fake user profiles.
 */
const MobileAppShowcase = ({ activeSubjectId, setActiveSubjectId, onActionClick }) => {
  const prefersReducedMotion = useReducedMotion();

  const subjects = [
    {
      id: 'piano',
      label: 'Piano',
      areaNote: 'Closest to your neighbourhood',
      x: 34,
      y: 34,
    },
    {
      id: 'physics',
      label: 'Physics',
      areaNote: 'Within your local radius',
      x: 68,
      y: 28,
    },
    {
      id: 'guitar',
      label: 'Guitar',
      areaNote: 'Nearby instructor area',
      x: 72,
      y: 66,
    },
    {
      id: 'vocals',
      label: 'Vocals',
      areaNote: 'In your immediate locality',
      x: 28,
      y: 68,
    },
  ];

  const selectedSubject =
    subjects.find((item) => item.id === activeSubjectId) || subjects[0];

  return (
    <div className="relative mx-auto w-full max-w-[440px] sm:max-w-[490px] py-4 sm:py-6">
      {/* Top-Left Floating White Card: Radius discovery */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, x: -18, y: 8 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="hidden sm:flex items-center gap-3.5 absolute -left-4 lg:-left-8 top-14 z-20 rounded-2xl bg-[#FFFFFF]/95 backdrop-blur-md border border-[#070F2B]/12 px-4 py-3.5 shadow-[0_18px_40px_rgba(7,15,43,0.1)]"
      >
        <div className="h-10 w-10 rounded-full border-2 border-[#070F2B] flex items-center justify-center bg-[#070F2B]/[0.04] text-[#070F2B]">
          <Radar className="h-5 w-5" />
        </div>
        <div>
          <div className="text-[11px] font-semibold text-[#070F2B]/55">Radius discovery</div>
          <div className="text-sm font-extrabold text-[#070F2B]">Teachers closest to you</div>
        </div>
      </motion.div>

      {/* Middle-Left Floating Deep Navy Pill Card: Direct contact */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="hidden sm:flex items-center gap-3.5 absolute -left-6 lg:-left-10 top-[53%] z-20 rounded-2xl bg-[#070F2B] text-[#FFFFFF] px-4 py-3 shadow-[0_18px_40px_rgba(7,15,43,0.22)]"
      >
        <span className="text-xs font-bold tracking-tight">Direct contact</span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFFFF]/15 px-2.5 py-1 text-[10px] font-bold text-[#FFFFFF]">
          <span>Protected</span>
          <span className="h-3.5 w-3.5 rounded-full bg-[#FFFFFF] inline-block" />
        </span>
      </motion.div>

      {/* Middle-Right Floating White Card: 1-tap request */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, x: 18, y: -6 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.6, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="hidden sm:flex items-center gap-3 absolute -right-4 lg:-right-7 top-[36%] z-20 rounded-2xl bg-[#FFFFFF]/95 backdrop-blur-md border border-[#070F2B]/12 px-4 py-3.5 shadow-[0_18px_40px_rgba(7,15,43,0.1)]"
      >
        <div className="h-9 w-9 rounded-full bg-[#070F2B]/[0.06] text-[#070F2B] flex items-center justify-center">
          <Navigation className="h-4 w-4" />
        </div>
        <div>
          <div className="text-[11px] font-semibold text-[#070F2B]/55">1-tap request</div>
          <div className="text-sm font-extrabold text-[#070F2B]">Connect once accepted</div>
        </div>
      </motion.div>

      {/* Bottom-Right Floating Deep Navy Card: Early Access iOS & Android */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, x: 20, y: 12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="hidden sm:block absolute -right-4 lg:-right-8 bottom-14 z-20 rounded-2xl bg-[#070F2B] text-[#FFFFFF] px-5 py-4 shadow-[0_22px_48px_rgba(7,15,43,0.24)] border border-[#FFFFFF]/10"
      >
        <div className="flex items-center justify-between gap-5">
          <span className="text-[11px] font-semibold text-[#FFFFFF]/70">Early Access</span>
          <Smartphone className="h-3.5 w-3.5 text-[#FFFFFF]/80" />
        </div>
        <div className="mt-1 text-lg font-extrabold tracking-tight">iOS &amp; Android</div>
        <div className="mt-0.5 text-[11px] font-medium text-[#FFFFFF]/75">
          Free during early access
        </div>
      </motion.div>

      {/* Center Sleek Rounded Phone Frame */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto w-[290px] sm:w-[316px] rounded-[42px] bg-[#FFFFFF] border-[6px] border-[#070F2B]/[0.08] shadow-[0_28px_70px_rgba(7,15,43,0.14)] overflow-hidden"
      >
        {/* Top Phone Speaker Notch & Status Bar */}
        <div className="bg-[#FFFFFF] pt-3 pb-2 px-6 flex items-center justify-between">
          <span className="text-[11px] font-extrabold text-[#070F2B]">drope</span>
          <div className="h-1.5 w-14 rounded-full bg-[#070F2B]/15" />
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#070F2B]/70">
            <span className="h-1.5 w-1.5 rounded-full bg-[#070F2B]" />
            Nearby
          </span>
        </div>

        {/* Interactive Radar Map Screen Area */}
        <div className="relative h-[240px] sm:h-[256px] mx-3 rounded-[28px] bg-[#070F2B]/[0.035] border border-[#070F2B]/10 overflow-hidden">
          {/* Top Overlay Pill inside Map */}
          <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#070F2B] text-[#FFFFFF] px-3 py-1.5 text-[11px] font-bold shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFFFFF] animate-pulse" />
              <span>Nearby teachers</span>
            </div>
            <span className="rounded-full bg-[#FFFFFF]/90 border border-[#070F2B]/10 px-2.5 py-1 text-[10px] font-bold text-[#070F2B]/75">
              Tap a pin
            </span>
          </div>

          {/* Concentric Radar Rings & Crosshairs SVG */}
          <svg
            viewBox="0 0 260 240"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <circle
              cx="130"
              cy="128"
              r="38"
              fill="none"
              stroke="#070F2B"
              strokeOpacity="0.12"
              strokeWidth="1"
            />
            <circle
              cx="130"
              cy="128"
              r="74"
              fill="none"
              stroke="#070F2B"
              strokeOpacity="0.1"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <circle
              cx="130"
              cy="128"
              r="110"
              fill="none"
              stroke="#070F2B"
              strokeOpacity="0.08"
              strokeWidth="1"
            />
            <line
              x1="130"
              y1="18"
              x2="130"
              y2="238"
              stroke="#070F2B"
              strokeOpacity="0.06"
              strokeWidth="1"
            />
            <line
              x1="20"
              y1="128"
              x2="240"
              y2="128"
              stroke="#070F2B"
              strokeOpacity="0.06"
              strokeWidth="1"
            />
          </svg>

          {/* Animated Radar Pulse Ring */}
          {!prefersReducedMotion && (
            <motion.div
              className="pointer-events-none absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#070F2B]/30"
              initial={{ width: 28, height: 28, opacity: 0.7 }}
              animate={{ width: 210, height: 210, opacity: 0 }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeOut' }}
            />
          )}

          {/* Center "You" Anchor */}
          <div className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
            <div className="h-8 w-8 rounded-full bg-[#070F2B] text-[#FFFFFF] border-2 border-[#FFFFFF] shadow-md flex items-center justify-center text-[10px] font-extrabold">
              You
            </div>
          </div>

          {/* Interactive Subject Pins */}
          {subjects.map((subj) => {
            const isSelected = subj.id === selectedSubject.id;
            return (
              <button
                key={subj.id}
                type="button"
                onClick={() => setActiveSubjectId(subj.id)}
                style={{ left: `${subj.x}%`, top: `${subj.y}%` }}
                aria-pressed={isSelected}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold transition-all duration-200 border ${
                  isSelected
                    ? 'bg-[#070F2B] text-[#FFFFFF] border-[#070F2B] scale-105 shadow-[0_8px_18px_rgba(7,15,43,0.22)]'
                    : 'bg-[#FFFFFF] text-[#070F2B] border-[#070F2B]/20 hover:border-[#070F2B]/50 shadow-sm'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isSelected ? 'bg-[#FFFFFF]' : 'bg-[#070F2B]'
                  }`}
                />
                <span>{subj.label}</span>
              </button>
            );
          })}
        </div>

        {/* Bottom Phone Sheet Card */}
        <div className="p-5 bg-[#FFFFFF]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-[#070F2B]/55">Selected subject</span>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#070F2B]/70">
              <Shield className="h-3 w-3" />
              Private until accepted
            </span>
          </div>

          <div className="mt-1 flex items-baseline justify-between">
            <div className="text-xl font-extrabold tracking-tight text-[#070F2B]">
              {selectedSubject.label}
            </div>
            <div className="text-[11px] font-semibold text-[#070F2B]/60">
              {selectedSubject.areaNote}
            </div>
          </div>

          {/* Mini 3-step micro-indicators */}
          <div className="mt-3.5 grid grid-cols-3 gap-2">
            <div className="rounded-xl bg-[#070F2B]/[0.04] p-2 text-center">
              <div className="text-[10px] font-semibold text-[#070F2B]/55">Profile</div>
              <div className="text-[11px] font-extrabold text-[#070F2B] mt-0.5">Quick</div>
            </div>
            <div className="rounded-xl bg-[#070F2B]/[0.04] p-2 text-center">
              <div className="text-[10px] font-semibold text-[#070F2B]/55">Radius</div>
              <div className="text-[11px] font-extrabold text-[#070F2B] mt-0.5">Nearby</div>
            </div>
            <div className="rounded-xl bg-[#070F2B]/[0.04] p-2 text-center">
              <div className="text-[10px] font-semibold text-[#070F2B]/55">Access</div>
              <div className="text-[11px] font-extrabold text-[#070F2B] mt-0.5">Free</div>
            </div>
          </div>

          <button
            type="button"
            onClick={onActionClick}
            className="mt-4 w-full rounded-full bg-[#070F2B] text-[#FFFFFF] py-3 px-4 text-xs font-extrabold tracking-wide transition-all duration-200 hover:bg-[#070F2B]/90 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#070F2B]"
          >
            Send contact request
          </button>
        </div>
      </motion.div>
    </div>
  );
};

/**
 * Interactive Card with subtle cursor-following spotlight glow,
 * upward lift, and soft shadow on pure #FFFFFF surface.
 */
const SpotlightCard = ({ children, variant = 'light', className = '' }) => {
  const cardRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const isDark = variant === 'dark';

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className={`relative overflow-hidden rounded-3xl p-8 sm:p-10 transition-shadow duration-300 bg-[#FFFFFF] text-[#070F2B] ${
        isDark
          ? 'border-2 border-[#070F2B] shadow-[0_18px_45px_rgba(7,15,43,0.08)] hover:shadow-[0_26px_65px_rgba(7,15,43,0.14)]'
          : 'border border-[#070F2B]/15 shadow-[0_14px_40px_rgba(7,15,43,0.05)] hover:shadow-[0_24px_60px_rgba(7,15,43,0.1)]'
      } ${className}`}
    >
      {/* Cursor-following radial glow */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(420px circle at ${mousePos.x}px ${mousePos.y}px, rgba(7, 15, 43, 0.06), transparent 70%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [formNotice, setFormNotice] = useState(null);
  const [activeSubjectId, setActiveSubjectId] = useState('piano');
  const [selectedRoleTab, setSelectedRoleTab] = useState('learner');

  // Load Manrope & Playfair Display fonts cleanly in head
  useEffect(() => {
    const existingLink = document.getElementById('drope-manrope-font');
    if (!existingLink) {
      const link = document.createElement('link');
      link.id = 'drope-manrope-font';
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,600&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  // Track scroll position for translucent blurred navbar
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const heroWords = ['Get', 'your', 'teacher'];

  const steps = [
    {
      num: '01',
      title: 'Create your profile',
      description:
        'Tell us what you want to learn or teach and set your neighbourhood area in a few taps.',
      icon: UserPlus,
    },
    {
      num: '02',
      title: 'Find teachers nearby',
      description:
        'Explore teachers located closest to your area across music, academics, and everyday skills.',
      icon: Search,
    },
    {
      num: '03',
      title: 'Send a request',
      description:
        'Found someone who fits what you need? Send a quick contact request directly from the app.',
      icon: Send,
    },
    {
      num: '04',
      title: 'Connect once accepted',
      description:
        'Once your request is accepted, contact details are shared so you can plan your sessions directly.',
      icon: PhoneCall,
    },
  ];

  const learnerBenefits = [
    {
      title: 'Teachers right in your neighbourhood',
      detail: 'Cut out long commutes by discovering instructors close to where you live.',
    },
    {
      title: 'Simple request flow in a few taps',
      detail: 'Create your profile, browse nearby options, and send a contact request effortlessly.',
    },
    {
      title: 'Private until you connect',
      detail: 'Your phone number stays hidden until a teacher accepts your request.',
    },
  ];

  const teacherBenefits = [
    {
      title: 'Connect with learners near you',
      detail: 'Be discovered by students in your local area looking for what you teach.',
    },
    {
      title: 'Full control over every request',
      detail: 'Review incoming learner requests and accept only the ones that suit your schedule.',
    },
    {
      title: 'Free during early access',
      detail: 'Join our founding teacher community at zero cost while we grow together.',
    },
  ];

  const faqs = [
    {
      topic: 'About',
      question: 'What is Drope?',
      answer:
        'Drope helps learners find teachers near them and send a contact request. Teachers can create a profile to be discovered by nearby learners.',
    },
    {
      topic: 'Pricing',
      question: 'Is Drope free?',
      answer:
        "Yes, it's free during early access. If that changes, we'll tell you beforehand.",
    },
    {
      topic: 'Subjects',
      question: 'What can I learn?',
      answer:
        "Music, academics and everyday skills. What's available depends on the teachers near you.",
    },
    {
      topic: 'Learners',
      question: 'How do I find a teacher?',
      answer:
        'Create your profile, set your area, browse nearby teachers and send a request.',
    },
    {
      topic: 'Privacy',
      question: 'When is my phone number shared?',
      answer:
        "Only after a teacher accepts your request. Then you both receive each other's contact details.",
    },
    {
      topic: 'Availability',
      question: "What if there's no teacher near me?",
      answer:
        'Tell us what you want to learn and where. It helps us decide where to add teachers next.',
    },
    {
      topic: 'Safety',
      question: 'Are teachers verified?',
      answer:
        "Not yet as a guarantee. Please check a teacher's experience and references, and meet or take a trial before committing.",
    },
    {
      topic: 'Pricing',
      question: 'Who decides fees and timings?',
      answer:
        "You and your teacher agree on these directly. Drope doesn't handle payments during early access.",
    },
    {
      topic: 'Safety',
      question: 'Can under-18s use Drope?',
      answer:
        'A parent or guardian should create the account, send requests and stay involved, including during classes.',
    },
    {
      topic: 'Teachers',
      question: 'How do I join as a teacher?',
      answer:
        'Create a teacher profile with your subject, area, experience and available timings.',
    },
  ];

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  // Intercept placeholder link clicks so users testing the preview get immediate feedback
  const handleFormLinkClick = (e, role, href) => {
    if (!href || href.startsWith('[')) {
      e.preventDefault();
      setFormNotice({ role, href });
    }
  };

  const sectionRevealProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.18 },
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <div
      style={{ fontFamily: "'Manrope', -apple-system, BlinkMacSystemFont, sans-serif" }}
      className="min-h-screen bg-[#FFFFFF] text-[#070F2B] antialiased selection:bg-[#070F2B] selection:text-[#FFFFFF]"
    >
      {/* 1. STICKY NAVBAR ON WHITE */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FFFFFF]/85 backdrop-blur-md border-b border-[#070F2B]/10 py-3.5 shadow-[0_8px_28px_rgba(7,15,43,0.06)]'
            : 'bg-[#FFFFFF]/70 backdrop-blur-sm border-b border-transparent py-5'
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          {/* Left: Logo Pill */}
          <div className="flex items-center">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
              }}
              className="rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#070F2B]"
            >
              <DropeLogo className="h-9 sm:h-10" />
            </a>
          </div>

          {/* Center: Clean Horizontal Navigation Links */}
          <nav className="hidden md:flex items-center gap-9" aria-label="Primary Navigation">
            <button
              type="button"
              onClick={() => scrollToSection('how-it-works')}
              className="text-sm font-semibold text-[#070F2B]/75 hover:text-[#070F2B] transition-colors rounded-lg px-2 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#070F2B]"
            >
              How it works
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('for-teachers')}
              className="text-sm font-semibold text-[#070F2B]/75 hover:text-[#070F2B] transition-colors rounded-lg px-2 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#070F2B]"
            >
              For teachers
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('faq')}
              className="text-sm font-semibold text-[#070F2B]/75 hover:text-[#070F2B] transition-colors rounded-lg px-2 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#070F2B]"
            >
              FAQ
            </button>
          </nav>

          {/* Right: Solid #070F2B Rounded Button "Join" */}
          <div className="hidden md:flex items-center">
            <button
              type="button"
              onClick={() => scrollToSection('early-access')}
              className="inline-flex items-center justify-center rounded-full bg-[#070F2B] text-[#FFFFFF] border-2 border-[#070F2B] px-6 py-2 text-sm font-bold transition-all duration-200 hover:bg-[#FFFFFF] hover:text-[#070F2B] hover:-translate-y-0.5 shadow-[0_6px_18px_rgba(7,15,43,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#070F2B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]"
            >
              Join
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2.5 md:hidden">
            <button
              type="button"
              onClick={() => scrollToSection('early-access')}
              className="rounded-full bg-[#070F2B] text-[#FFFFFF] px-4 py-2 text-xs font-bold transition-transform active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#070F2B]"
            >
              Join
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="p-2.5 rounded-xl border border-[#070F2B]/15 bg-[#FFFFFF] text-[#070F2B] hover:bg-[#070F2B]/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#070F2B]"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="md:hidden overflow-hidden bg-[#FFFFFF] border-t border-[#070F2B]/10 shadow-lg"
            >
              <div className="px-5 py-5 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('how-it-works')}
                  className="w-full text-left px-4 py-3 rounded-2xl text-base font-semibold text-[#070F2B] hover:bg-[#070F2B]/5 transition-colors"
                >
                  How it works
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('for-teachers')}
                  className="w-full text-left px-4 py-3 rounded-2xl text-base font-semibold text-[#070F2B] hover:bg-[#070F2B]/5 transition-colors"
                >
                  For teachers
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('faq')}
                  className="w-full text-left px-4 py-3 rounded-2xl text-base font-semibold text-[#070F2B] hover:bg-[#070F2B]/5 transition-colors"
                >
                  FAQ
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('early-access')}
                  className="mt-2 w-full text-center px-5 py-3.5 rounded-full bg-[#070F2B] text-[#FFFFFF] text-base font-bold"
                >
                  Join Early Access
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2 & 3. CENTERED EDITORIAL HERO WITH RISING MOBILE POCKET & ANIMATED EARTH CITYSCAPE */}
      <section
        id="top"
        className="relative bg-[#FFFFFF] text-[#070F2B] pt-32 sm:pt-40 lg:pt-44 pb-0 overflow-hidden border-b border-[#070F2B]/10"
      >
        {/* Full-bleed Animated Curved Earth & Isometric Cityscape Backdrop */}
        <EarthCityscapeHeroBg />

        {/* Centered Editorial Stack */}
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
          {/* Word-by-word animated headline with organic #070F2B brushstroke underline under "nearby!" */}
          <h1 className="text-4xl sm:text-6xl lg:text-[72px] font-extrabold tracking-tight leading-[1.06] text-[#070F2B] max-w-3xl mx-auto">
            {heroWords.map((word, idx) => (
              <motion.span
                key={idx}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: prefersReducedMotion ? 0 : 0.08 + idx * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block mr-3 sm:mr-4"
              >
                {word}
              </motion.span>
            ))}
            <motion.span
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: prefersReducedMotion ? 0 : 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative inline-block"
            >
              <span>nearby!</span>
              {/* Hand-drawn organic brushstroke underline strictly in #070F2B */}
              <svg
                viewBox="0 0 260 22"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="pointer-events-none absolute -bottom-2.5 sm:-bottom-3.5 left-0 w-full h-3.5 sm:h-4 overflow-visible"
                aria-hidden="true"
              >
                <motion.path
                  d="M4 15.5C68 7.2 178 5.5 256 13.8"
                  stroke="#070F2B"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                  initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.75, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.path
                  d="M28 19.2C96 14.5 182 14.2 238 17.5"
                  stroke="#070F2B"
                  strokeOpacity="0.35"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.65, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
            </motion.span>
          </h1>

          {/* Centered Subheading */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.45 }}
            className="mt-8 sm:mt-9 text-lg sm:text-2xl text-[#070F2B]/80 max-w-xl mx-auto leading-relaxed font-semibold"
          >
            Piano, guitar, physics and more. Find a teacher close to you.
          </motion.p>

          {/* Centered Paired "Coming soon" Store Badges */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.55 }}
            className="mt-8 sm:mt-9 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4"
          >
            {/* Badge 1: Coming soon on App Store */}
            <button
              type="button"
              onClick={() => scrollToSection('early-access')}
              aria-label="Coming soon on App Store — join early access"
              className="group inline-flex items-center gap-3.5 rounded-2xl bg-[#070F2B] text-[#FFFFFF] border-2 border-[#070F2B] px-5 py-3.5 text-left transition-all duration-200 hover:bg-[#FFFFFF] hover:text-[#070F2B] hover:-translate-y-1 shadow-[0_14px_32px_rgba(7,15,43,0.16)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#070F2B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]"
            >
              <svg
                className="h-6 w-6 flex-shrink-0 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
              </svg>
              <div>
                <div className="text-[11px] font-semibold leading-tight opacity-75">
                  Coming soon on
                </div>
                <div className="text-base font-extrabold leading-tight tracking-tight">
                  App Store
                </div>
              </div>
            </button>

            {/* Badge 2: Coming soon on Google Play */}
            <button
              type="button"
              onClick={() => scrollToSection('early-access')}
              aria-label="Coming soon on Google Play — join early access"
              className="group inline-flex items-center gap-3.5 rounded-2xl bg-[#FFFFFF]/95 backdrop-blur-sm text-[#070F2B] border-2 border-[#070F2B]/20 px-5 py-3.5 text-left transition-all duration-200 hover:bg-[#070F2B] hover:text-[#FFFFFF] hover:border-[#070F2B] hover:-translate-y-1 shadow-[0_10px_28px_rgba(7,15,43,0.06)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#070F2B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]"
            >
              <svg
                className="h-5 w-5 flex-shrink-0 fill-current"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.485-1.216V3.03c0-.476.185-.907.485-1.216zm11.24 11.242l2.804 2.804-11.53 6.56 8.726-9.364zm3.94-2.242l2.31 1.314c.66.376.66 1.368 0 1.744l-2.31 1.314-3.084-3.186 3.084-1.186zM6.124 1.58l11.53 6.56-2.804 2.804L6.124 1.58z" />
              </svg>
              <div>
                <div className="text-[11px] font-semibold leading-tight opacity-65">
                  Coming soon on
                </div>
                <div className="text-base font-extrabold leading-tight tracking-tight">
                  Google Play
                </div>
              </div>
            </button>
          </motion.div>

          {/* Subtle Editorial Caption */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.65 }}
            className="mt-4 text-xs sm:text-sm font-semibold text-[#070F2B]/55"
          >
            Free during early access — mobile app launching soon.
          </motion.p>
        </div>

        {/* CENTERED RISING MOBILE SHOWCASE IN SCULPTED #070F2B POCKET SLEEVE */}
        <div className="relative z-10 mt-12 sm:mt-16 pt-4">
          {/* Subtle Horizon Floor Strip at Base of Hero (inspired by LinkLetter base band) */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 sm:h-36 bg-[#070F2B]/[0.03] border-t border-[#070F2B]/[0.08]"
            aria-hidden="true"
          />

          {/* Decorative Curved Radar Arcs flanking the sleeve on the floor strip */}
          <svg
            viewBox="0 0 900 150"
            className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[780px] sm:w-[900px] h-28 sm:h-36 overflow-hidden"
            aria-hidden="true"
          >
            <circle
              cx="235"
              cy="165"
              r="118"
              fill="#070F2B"
              fillOpacity="0.07"
            />
            <circle
              cx="235"
              cy="165"
              r="88"
              fill="none"
              stroke="#070F2B"
              strokeOpacity="0.14"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <circle
              cx="665"
              cy="165"
              r="118"
              fill="#070F2B"
              fillOpacity="0.07"
            />
            <circle
              cx="665"
              cy="165"
              r="88"
              fill="none"
              stroke="#070F2B"
              strokeOpacity="0.14"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
          </svg>

          {/* Centered Pocket + Emerging Interactive Mobile Container */}
          <div className="relative mx-auto w-[326px] sm:w-[376px] px-3 sm:px-4">
            {/* Pure Warm Ambient Bottom Shadow Glow Pooling Outside the Base of the Blue Sleeve */}
            <div
              className="pointer-events-none absolute -inset-x-24 sm:-inset-x-36 bottom-0 h-28 z-0 overflow-visible"
              aria-hidden="true"
            >
              {/* Soft Wide Warm Mist Pool */}
              <div
                className="absolute inset-x-0 -bottom-5 h-24 rounded-full blur-2xl"
                style={{
                  background:
                    'radial-gradient(ellipse 68% 85% at 50% 100%, rgba(245, 166, 56, 0.58) 0%, rgba(251, 198, 92, 0.28) 52%, rgba(255, 224, 145, 0) 88%)',
                }}
              />
              {/* Concentrated Inner Warm Contact Shadow */}
              <div
                className="absolute inset-x-12 -bottom-2 h-12 rounded-full blur-xl"
                style={{
                  background:
                    'radial-gradient(ellipse 75% 90% at 50% 100%, rgba(245, 158, 11, 0.65) 0%, rgba(251, 191, 36, 0.22) 65%, transparent 100%)',
                }}
              />
              {/* Crisp Warm Glowing Horizon Seam Flanking the Bottom Edge */}
              <div
                className="absolute inset-x-6 bottom-0 h-[2.5px]"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 0%, rgba(245, 166, 56, 0.55) 22%, rgba(251, 198, 92, 0.95) 50%, rgba(245, 166, 56, 0.55) 78%, transparent 100%)',
                  boxShadow: '0 0 20px 5px rgba(245, 166, 56, 0.45)',
                }}
              />
            </div>

            {/* Back Layer of the #070F2B Sleeve Pocket */}
            <div
              className="absolute inset-x-0 bottom-0 h-[250px] sm:h-[280px] rounded-t-[34px] bg-[#070F2B] shadow-[0_-12px_45px_rgba(7,15,43,0.14)]"
              aria-hidden="true"
            />

            {/* Rising Interactive Mobile Device */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 42 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 mx-auto w-[288px] sm:w-[322px] rounded-t-[40px] bg-[#FFFFFF] border-x-[6px] border-t-[6px] border-[#070F2B]/[0.1] shadow-[0_-10px_40px_rgba(7,15,43,0.12)] overflow-hidden pb-36 sm:pb-40"
            >
              {/* Phone Status Bar */}
              <div className="bg-[#FFFFFF] pt-3.5 pb-2.5 px-6 flex items-center justify-between">
                <span className="text-xs font-extrabold tracking-tight text-[#070F2B]">
                  drope
                </span>
                <div className="h-1.5 w-14 rounded-full bg-[#070F2B]/15" />
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#070F2B]/75">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#070F2B]" />
                  Nearby
                </span>
              </div>

              {/* Interactive Radar Radius Map inside Phone */}
              <div className="relative h-[228px] sm:h-[246px] mx-3 rounded-[26px] bg-[#E8EFEA] border border-[#070F2B]/10 overflow-hidden">
                {/* Text-Free Soft Green & Blue Cartographic Map Backdrop (muted tone, zero labels) */}
                <svg
                  viewBox="0 0 260 240"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  {/* Soft muted off-white/sage land base */}
                  <rect width="260" height="240" fill="#EFF4F0" />

                  {/* Muted soft blue coastal waterway / bay & river channel (no labels) */}
                  <path
                    d="M0 0 H155 C145 34, 122 50, 96 62 C68 74, 42 78, 0 92 Z"
                    fill="#B9D7EA"
                    fillOpacity="0.65"
                  />
                  <path
                    d="M210 0 H260 V135 C238 124, 224 102, 220 75 C216 48, 206 24, 210 0 Z"
                    fill="#B9D7EA"
                    fillOpacity="0.6"
                  />
                  <path
                    d="M0 198 C35 190, 62 204, 88 240 H0 Z"
                    fill="#B9D7EA"
                    fillOpacity="0.55"
                  />

                  {/* Muted soft sage-green park & botanical polygons */}
                  <polygon
                    points="34,132 82,126 86,154 38,160"
                    fill="#C6DFC6"
                    fillOpacity="0.72"
                  />
                  <polygon
                    points="158,158 202,150 212,184 166,192"
                    fill="#C6DFC6"
                    fillOpacity="0.72"
                  />
                  <polygon
                    points="126,64 168,58 174,84 132,90"
                    fill="#C6DFC6"
                    fillOpacity="0.65"
                  />
                  <polygon
                    points="8,98 44,92 48,116 12,122"
                    fill="#C6DFC6"
                    fillOpacity="0.6"
                  />

                  {/* Neighbourhood street grid & secondary roads */}
                  <g stroke="#FFFFFF" strokeOpacity="0.9" strokeWidth="2.2" fill="none">
                    {/* Horizontal / angled cross streets */}
                    <path d="M12 108 L248 92" />
                    <path d="M8 134 L252 118" />
                    <path d="M14 162 L254 146" />
                    <path d="M22 188 L248 174" />
                    <path d="M68 214 L244 202" />
                    <path d="M96 76 L216 68" />

                    {/* Vertical / diagonal avenues */}
                    <path d="M46 84 L62 224" />
                    <path d="M84 68 L104 234" />
                    <path d="M122 54 L142 236" />
                    <path d="M162 44 L182 234" />
                    <path d="M198 62 L222 228" />
                  </g>

                  {/* Primary arterial highways & bridge span */}
                  <g
                    stroke="#9FB5C4"
                    strokeOpacity="0.55"
                    strokeWidth="4.4"
                    strokeLinecap="round"
                    fill="none"
                  >
                    <path d="M92 18 C102 58, 114 96, 130 130 C148 168, 174 202, 204 236" />
                    <path d="M10 148 C68 142, 126 134, 184 124 C216 118, 240 112, 258 106" />
                    <path d="M36 226 C78 194, 112 162, 130 130 C152 92, 182 54, 218 22" />
                  </g>

                  {/* Crisp white inner centerlines on primary roads */}
                  <g
                    stroke="#FFFFFF"
                    strokeOpacity="0.95"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                  >
                    <path d="M92 18 C102 58, 114 96, 130 130 C148 168, 174 202, 204 236" />
                    <path d="M10 148 C68 142, 126 134, 184 124 C216 118, 240 112, 258 106" />
                    <path d="M36 226 C78 194, 112 162, 130 130 C152 92, 182 54, 218 22" />
                  </g>

                  {/* Subtle road intersection roundabouts */}
                  <circle
                    cx="130"
                    cy="130"
                    r="6.5"
                    fill="#FFFFFF"
                    stroke="#8EA8B8"
                    strokeOpacity="0.65"
                    strokeWidth="1.8"
                  />
                  <circle
                    cx="184"
                    cy="124"
                    r="4.5"
                    fill="#FFFFFF"
                    stroke="#8EA8B8"
                    strokeOpacity="0.55"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="88"
                    cy="140"
                    r="4.5"
                    fill="#FFFFFF"
                    stroke="#8EA8B8"
                    strokeOpacity="0.55"
                    strokeWidth="1.5"
                  />
                </svg>

                {/* Top Map Overlay Header */}
                <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-[#070F2B] text-[#FFFFFF] px-3 py-1 text-[11px] font-bold shadow-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FFFFFF] animate-pulse" />
                    <span>Teachers nearby</span>
                  </div>
                  <span className="rounded-full bg-[#FFFFFF]/95 border border-[#070F2B]/10 px-2.5 py-1 text-[10px] font-bold text-[#070F2B]/75">
                    Tap a pin
                  </span>
                </div>

                {/* Concentric Radar Rings SVG */}
                <svg
                  viewBox="0 0 260 240"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  <circle
                    cx="130"
                    cy="130"
                    r="38"
                    fill="none"
                    stroke="#070F2B"
                    strokeOpacity="0.12"
                    strokeWidth="1"
                  />
                  <circle
                    cx="130"
                    cy="130"
                    r="74"
                    fill="none"
                    stroke="#070F2B"
                    strokeOpacity="0.1"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx="130"
                    cy="130"
                    r="110"
                    fill="none"
                    stroke="#070F2B"
                    strokeOpacity="0.08"
                    strokeWidth="1"
                  />
                </svg>

                {/* Animated Radar Pulse Ring */}
                {!prefersReducedMotion && (
                  <motion.div
                    className="pointer-events-none absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#070F2B]/30"
                    initial={{ width: 28, height: 28, opacity: 0.7 }}
                    animate={{ width: 205, height: 205, opacity: 0 }}
                    transition={{ duration: 3.4, repeat: Infinity, ease: 'easeOut' }}
                  />
                )}

                {/* Center "You" Anchor */}
                <div className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 z-10">
                  <div className="h-8 w-8 rounded-full bg-[#070F2B] text-[#FFFFFF] border-2 border-[#FFFFFF] shadow-md flex items-center justify-center text-[10px] font-extrabold">
                    You
                  </div>
                </div>

                {/* Interactive Subject Pins */}
                {[
                  { id: 'piano', label: 'Piano', x: 32, y: 34 },
                  { id: 'physics', label: 'Physics', x: 69, y: 30 },
                  { id: 'guitar', label: 'Guitar', x: 72, y: 68 },
                  { id: 'vocals', label: 'Vocals', x: 28, y: 70 },
                ].map((subj) => {
                  const isSelected = subj.id === activeSubjectId;
                  return (
                    <button
                      key={subj.id}
                      type="button"
                      onClick={() => setActiveSubjectId(subj.id)}
                      style={{ left: `${subj.x}%`, top: `${subj.y}%` }}
                      aria-pressed={isSelected}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold transition-all duration-200 border ${
                        isSelected
                          ? 'bg-[#070F2B] text-[#FFFFFF] border-[#070F2B] scale-105 shadow-[0_8px_18px_rgba(7,15,43,0.22)]'
                          : 'bg-[#FFFFFF] text-[#070F2B] border-[#070F2B]/20 hover:border-[#070F2B]/50 shadow-sm'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isSelected ? 'bg-[#FFFFFF]' : 'bg-[#070F2B]'
                        }`}
                      />
                      <span>{subj.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Selected Subject Preview Strip */}
              <div className="px-5 pt-4 pb-2 bg-[#FFFFFF]">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[#070F2B]/55">
                    Selected subject
                  </span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#070F2B]/70">
                    <Shield className="h-3 w-3" />
                    Private until accepted
                  </span>
                </div>
                <div className="mt-1 flex items-baseline justify-between">
                  <div className="text-lg font-extrabold tracking-tight text-[#070F2B] capitalize">
                    {activeSubjectId}
                  </div>
                  <div className="text-[11px] font-semibold text-[#070F2B]/60">
                    Closest to your locality
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Front Curved #070F2B Pocket Sleeve (with subtle semicircular notch & Drope brand emblem) */}
            <div className="relative z-20 -mt-32 sm:-mt-36 h-[156px] sm:h-[172px] rounded-t-[28px] bg-[#070F2B] border-t border-[#FFFFFF]/15 shadow-[0_-14px_34px_rgba(7,15,43,0.22)] flex flex-col items-center justify-end pb-6 sm:pb-7 overflow-hidden">
              {/* Top Semicircular Pocket Cutout */}
              <div
                className="absolute -top-9 left-1/2 -translate-x-1/2 w-36 sm:w-40 h-16 rounded-b-full bg-[#FFFFFF] border-b border-[#070F2B]/10 shadow-inner"
                aria-hidden="true"
              />
              {/* Brand Logo Emblem on Front of Pocket */}
              <div className="relative z-10 flex flex-col items-center gap-1.5">
                <DropeLogo className="h-7 sm:h-8 shadow-none" />
                <span className="text-[11px] font-bold tracking-widest uppercase text-[#FFFFFF]/65">
                  early access
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS — ISOMETRIC PIXEL COUNTRYSIDE DIORAMA & TRANSLUCENT FROSTED-GLASS STEP CARDS */}
      <section
        id="how-it-works"
        className="relative py-24 sm:py-32 bg-[#070F2B] text-[#FFFFFF] overflow-hidden border-b border-[#FFFFFF]/10"
      >
        {/* High-Detail Isometric Pixel-Art Countryside Hillside & Drifting Pixel Clouds Background */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden select-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full"
            style={{ shapeRendering: 'crispEdges' }}
          >
            <defs>
              <radialGradient id="countrysideVignette" cx="50%" cy="50%" r="60%">
                <stop offset="56%" stopColor="#070F2B" stopOpacity="0" />
                <stop offset="88%" stopColor="#070F2B" stopOpacity="0.58" />
                <stop offset="100%" stopColor="#070F2B" stopOpacity="0.95" />
              </radialGradient>
              <linearGradient id="meadowGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#466844" />
                <stop offset="48%" stopColor="#5D8451" />
                <stop offset="100%" stopColor="#385437" />
              </linearGradient>
              <linearGradient id="waterfallGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C9E8F2" />
                <stop offset="50%" stopColor="#8BBCD0" />
                <stop offset="100%" stopColor="#5A8CA3" />
              </linearGradient>
            </defs>

            {/* Deep Navy Base Frame */}
            <rect width="1440" height="900" fill="#070F2B" />

            {/* Isometric Diamond Hillside Diorama */}
            <g>
              {/* Left & Right Earth Cliff Cutaway Walls with Layered Soil Strata */}
              <polygon points="90,470 720,848 720,900 90,522" fill="#2B2220" />
              <polygon points="1350,470 720,848 720,900 1350,522" fill="#1E1818" />
              <polygon points="90,486 720,864 720,876 90,498" fill="#3B2E2A" />
              <polygon points="1350,486 720,864 720,876 1350,498" fill="#29201E" />
              {/* Overhanging Moss & Grass Rim Lip */}
              <polygon points="90,470 720,848 720,860 90,482" fill="#3D5C3B" />
              <polygon points="1350,470 720,848 720,860 1350,482" fill="#2E472D" />

              {/* Main Lush Isometric Hillside Meadow */}
              <polygon
                points="720,82 1350,470 720,848 90,470"
                fill="url(#meadowGrad)"
              />

              {/* Multi-layered Sunlit Clearing & Contour Terraces */}
              <polygon points="720,210 1055,412 720,614 385,412" fill="#6B925B" fillOpacity="0.52" />
              <polygon points="560,340 790,478 635,572 405,434" fill="#7AA366" fillOpacity="0.42" />
              <polygon points="760,265 965,388 860,452 655,329" fill="#517647" fillOpacity="0.45" />

              {/* Dappled Tree Canopy Ground Shadows */}
              {[
                [310, 345, 58], [235, 445, 66], [440, 445, 44], [545, 415, 38],
                [355, 605, 56], [895, 200, 52], [990, 260, 58], [1135, 390, 54],
                [1220, 490, 46], [885, 675, 56], [625, 650, 48], [485, 550, 42],
              ].map(([sx, sy, sr], idx) => (
                <ellipse
                  key={`canopy-shadow-${idx}`}
                  cx={sx}
                  cy={sy}
                  rx={sr}
                  ry={sr * 0.52}
                  fill="#243823"
                  fillOpacity="0.34"
                />
              ))}

              {/* Pixel Grass Tufts & Wildflower Clusters scattered across the Meadow */}
              {[
                [490, 275, '#E8B84B'], [515, 290, '#D96B52'], [625, 215, '#F2E8CF'],
                [655, 200, '#E8B84B'], [810, 225, '#D96B52'], [845, 245, '#F2E8CF'],
                [420, 370, '#E8B84B'], [395, 505, '#D96B52'], [530, 515, '#F2E8CF'],
                [565, 545, '#E8B84B'], [745, 585, '#D96B52'], [815, 555, '#F2E8CF'],
                [965, 485, '#E8B84B'], [1045, 445, '#D96B52'], [1110, 480, '#F2E8CF'],
                [660, 355, '#E8B84B'], [710, 385, '#F2E8CF'], [495, 465, '#D96B52'],
              ].map(([fx, fy, fcol], idx) => (
                <g key={`wildflower-${idx}`}>
                  <rect x={fx - 3} y={fy + 2} width="2" height="5" fill="#355233" />
                  <rect x={fx + 2} y={fy + 1} width="2" height="6" fill="#355233" />
                  <rect x={fx - 2} y={fy - 1} width="3" height="3" fill={fcol} />
                  <rect x={fx + 3} y={fy - 2} width="3" height="3" fill="#FFFFFF" fillOpacity="0.8" />
                </g>
              ))}

              {/* Fallen Mossy Logs in Upper & Lower Woods */}
              <g>
                <polygon points="395,245 435,221 443,227 403,251" fill="#593A27" />
                <polygon points="395,245 403,251 403,256 395,250" fill="#3E2618" />
                <circle cx="408" cy="242" r="3" fill="#669454" />
                <polygon points="275,540 318,514 326,520 283,546" fill="#593A27" />
                <circle cx="304" cy="527" r="3.5" fill="#669454" />
              </g>

              {/* Pond, Lily Pads, Swimming Duck, Wooden Footbridge & Cascading Waterfall */}
              <g>
                <ellipse cx="1040" cy="585" rx="124" ry="72" fill="#3B6675" />
                <ellipse cx="1038" cy="583" rx="112" ry="63" fill="#558999" />
                <ellipse cx="1030" cy="579" rx="92" ry="49" fill="#6CA2B2" />
                {/* Water Ripples */}
                <rect x="995" y="566" width="24" height="2" fill="#B5DFEC" fillOpacity="0.6" />
                <rect x="1042" y="592" width="28" height="2" fill="#B5DFEC" fillOpacity="0.55" />
                {/* Lily Pads */}
                <ellipse cx="988" cy="592" rx="7" ry="4" fill="#4D7D48" />
                <ellipse cx="1002" cy="598" rx="6" ry="3.5" fill="#5D9154" />
                <ellipse cx="1068" cy="558" rx="7" ry="4" fill="#4D7D48" />
                {/* Little Pond Duck */}
                <g transform="translate(1022, 582)">
                  <rect x="0" y="3" width="9" height="5" fill="#E8DFC8" />
                  <rect x="6" y="0" width="4" height="4" fill="#5C7A4E" />
                  <rect x="10" y="2" width="3" height="2" fill="#E69D35" />
                </g>
                {/* Pond Reeds */}
                <rect x="965" y="552" width="3" height="14" fill="#2A442D" />
                <rect x="973" y="558" width="3" height="12" fill="#355438" />
                <rect x="1082" y="570" width="3" height="13" fill="#2A442D" />
                {/* Wooden Footbridge with Posts & Railings */}
                <polygon points="1036,618 1122,567 1140,578 1054,629" fill="#8D5B3C" />
                <polygon points="1036,618 1054,629 1054,635 1036,624" fill="#5E3922" />
                <polyline points="1038,608 1122,558" stroke="#683F26" strokeWidth="3" fill="none" />
                <polyline points="1054,618 1138,568" stroke="#683F26" strokeWidth="3" fill="none" />
                <rect x="1038" y="608" width="3" height="11" fill="#5E3922" />
                <rect x="1080" y="583" width="3" height="11" fill="#5E3922" />
                <rect x="1120" y="559" width="3" height="11" fill="#5E3922" />
                {/* Cascading Waterfall over Cliff Edge */}
                <polygon points="1098,625 1184,574 1184,686 1098,737" fill="url(#waterfallGrad)" />
                <rect x="1114" y="618" width="5" height="106" fill="#EBF8FC" fillOpacity="0.72" />
                <rect x="1136" y="605" width="4" height="106" fill="#FFFFFF" fillOpacity="0.62" />
                <rect x="1158" y="592" width="6" height="106" fill="#EBF8FC" fillOpacity="0.75" />
              </g>

              {/* Upper Stone Terrace & Descending Stone Staircase */}
              <g>
                <polygon points="535,212 615,165 655,189 575,236" fill="#8C918A" />
                <polygon points="535,212 575,236 575,248 535,224" fill="#686D67" />
                {Array.from({ length: 12 }).map((_, sIdx) => {
                  const sx = 548 + sIdx * 11;
                  const sy = 236 + sIdx * 11;
                  return (
                    <g key={`step-stone-${sIdx}`}>
                      <polygon
                        points={`${sx},${sy} ${sx + 36},${sy - 21} ${sx + 47},${sy - 14} ${sx + 11},${sy + 7}`}
                        fill={sIdx % 2 === 0 ? '#AEB3AC' : '#9FA49D'}
                      />
                      <polygon
                        points={`${sx},${sy} ${sx + 11},${sy + 7} ${sx + 11},${sy + 13} ${sx},${sy + 6}`}
                        fill="#737872"
                      />
                    </g>
                  );
                })}
              </g>

              {/* Stepping Stone Garden Pathway & Warm Lantern Post */}
              {[
                [778, 412], [752, 428], [726, 443], [700, 459],
                [674, 474], [648, 490], [622, 505], [596, 521], [570, 536],
              ].map(([px, py], idx) => (
                <g key={`path-stone-${idx}`}>
                  <polygon
                    points={`${px},${py + 2} ${px + 19},${py - 9} ${px + 34},${py} ${px + 15},${py + 11}`}
                    fill="#7A6D5B"
                  />
                  <polygon
                    points={`${px},${py} ${px + 19},${py - 11} ${px + 34},${py - 2} ${px + 15},${py + 9}`}
                    fill="#CFC0A5"
                  />
                </g>
              ))}

              {/* Cozy Glowing Garden Lantern Post */}
              <g transform="translate(716, 405)">
                <rect x="3" y="8" width="3" height="24" fill="#3B2A20" />
                <rect x="1" y="2" width="7" height="7" fill="#FFE082" />
                <rect x="0" y="0" width="9" height="2" fill="#3B2A20" />
              </g>

              {/* Raised Garden Beds with Crops */}
              {[
                [632, 536],
                [686, 504],
              ].map(([gx, gy], idx) => (
                <g key={`garden-bed-${idx}`}>
                  <polygon
                    points={`${gx},${gy} ${gx + 46},${gy - 27} ${gx + 80},${gy - 7} ${gx + 34},${gy + 20}`}
                    fill="#5C3D28"
                    stroke="#3E2718"
                    strokeWidth="2"
                  />
                  <polygon
                    points={`${gx + 4},${gy} ${gx + 46},${gy - 24} ${gx + 75},${gy - 7} ${gx + 33},${gy + 17}`}
                    fill="#472E1E"
                  />
                  {/* Crop Rows */}
                  <circle cx={gx + 24} cy={gy - 4} r="4.5" fill="#5D8C48" />
                  <circle cx={gx + 38} cy={gy - 12} r="4.5" fill="#73A65A" />
                  <circle cx={gx + 42} cy={gy + 4} r="4.5" fill="#5D8C48" />
                  <circle cx={gx + 56} cy={gy - 4} r="4.5" fill="#73A65A" />
                  <circle cx={gx + 32} cy={gy + 9} r="3.5" fill="#E07A4F" />
                </g>
              ))}

              {/* Main Timber Cottage with Half-Timber Beams, Flower Boxes & Warm Glowing Windows */}
              <g transform="translate(742, 308)">
                {/* Cottage Ground Shadow */}
                <polygon points="-4,84 52,118 114,82 58,48" fill="#243823" fillOpacity="0.45" />
                {/* Cottage Walls */}
                <polygon points="0,44 54,76 54,118 0,86" fill="#DDD3C3" />
                <polygon points="54,76 112,42 112,84 54,118" fill="#C2B6A3" />
                {/* Half-Timber Framing */}
                <polyline points="0,44 54,76 112,42" stroke="#5A3D2B" strokeWidth="4" fill="none" />
                <line x1="54" y1="76" x2="54" y2="118" stroke="#5A3D2B" strokeWidth="4" />
                <line x1="0" y1="64" x2="54" y2="96" stroke="#5A3D2B" strokeWidth="2.5" />
                {/* Warm Glowing Windows & Flower Box */}
                <polygon points="14,64 36,77 36,94 14,81" fill="#FFE082" />
                <line x1="25" y1="70" x2="25" y2="88" stroke="#5A3D2B" strokeWidth="2" />
                <polygon points="12,81 38,96 38,101 12,86" fill="#6E4730" />
                {/* Wooden Door & Right Window */}
                <polygon points="66,84 82,75 82,102 66,111" fill="#5A3D2B" />
                <polygon points="90,64 104,56 104,72 90,80" fill="#FFE082" />
                {/* Pitched Shingle Roof & Chimney */}
                <polygon points="-10,46 56,82 78,24 14,-8" fill="#A65A46" />
                <polygon points="56,82 122,44 78,24" fill="#824232" />
                <polygon points="84,12 96,5 96,26 84,33" fill="#736B66" />
                <polygon points="74,8 84,12 84,33 74,27" fill="#57514D" />
              </g>
            </g>

            {/* Edge Vignette for Text Contrast */}
            <rect width="1440" height="900" fill="url(#countrysideVignette)" />
          </svg>

          {/* Drifting Pixel Clouds */}
          {!prefersReducedMotion && (
            <>
              <motion.div
                animate={{ x: [-40, 60, -40] }}
                transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-14 left-[12%] opacity-25"
              >
                <div className="h-4 w-24 bg-[#FFFFFF]" />
                <div className="h-3 w-14 bg-[#FFFFFF] -mt-5 ml-4" />
              </motion.div>
              <motion.div
                animate={{ x: [40, -55, 40] }}
                transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-24 right-[14%] opacity-20"
              >
                <div className="h-4 w-28 bg-[#FFFFFF]" />
                <div className="h-3 w-16 bg-[#FFFFFF] -mt-5 ml-6" />
              </motion.div>
            </>
          )}
        </div>

        {/* Section Header + 4 Frosted-Glass Step Cards */}
        <motion.div {...sectionRevealProps} className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block rounded-full bg-[#FFFFFF]/12 border border-[#FFFFFF]/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#FFFFFF]">
              How it works
            </span>
            <h2 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#FFFFFF]">
              Four simple steps to start learning
            </h2>
          </div>

          <div className="mt-14 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {steps.map((step) => {
              const IconComponent = step.icon;
              return (
                <div
                  key={step.num}
                  className="rounded-3xl bg-[#070F2B]/70 backdrop-blur-md border border-[#FFFFFF]/15 p-6 sm:p-7 shadow-[0_18px_40px_rgba(0,0,0,0.28)] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFFFFF] text-[#070F2B]">
                        <IconComponent className="h-5 w-5" />
                      </span>
                      <span className="text-xs font-extrabold tracking-widest text-[#FFFFFF]/55">
                        {step.num}
                      </span>
                    </div>
                    <h3 className="mt-6 text-lg sm:text-xl font-extrabold text-[#FFFFFF]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#FFFFFF]/75 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* 5. FOR LEARNERS & FOR TEACHERS — ATMOSPHERIC #070F2B WASH, PILL SWITCHER & CLICKABLE EXPANDABLE SQUIRCLE CARDS */}
      <section
        id="for-teachers"
        className="relative py-24 sm:py-32 bg-[#FFFFFF] text-[#070F2B] overflow-hidden border-b border-[#070F2B]/10"
      >
        {/* Top Atmospheric Aura Transitioning Directly from Slide 2's Exact #070F2B Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[250px]"
          style={{
            background:
              'linear-gradient(180deg, #070F2B 0%, rgba(7, 15, 43, 0.34) 36%, rgba(7, 15, 43, 0.08) 72%, rgba(255, 255, 255, 0) 100%)',
          }}
        />

        <motion.div {...sectionRevealProps} className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
          {/* Centered Editorial Serif Headline */}
          <div className="text-center max-w-2xl mx-auto">
            <h2
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.08] text-[#070F2B]"
            >
              How will you
              <br />
              use Drope?
            </h2>

            {/* Tactile Segmented Toggle Pill (For learners · For teachers) */}
            <div className="mt-8 inline-flex items-center rounded-full bg-[#070F2B]/[0.06] border border-[#070F2B]/10 p-1 shadow-inner">
              {[
                { id: 'learner', label: 'For learners' },
                { id: 'teacher', label: 'For teachers' },
              ].map((tab) => {
                const isActive = selectedRoleTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedRoleTab(tab.id)}
                    className={`rounded-full px-5 py-2 text-xs sm:text-sm font-bold transition-all duration-200 ${
                      isActive
                        ? 'bg-[#FFFFFF] text-[#070F2B] shadow-[0_4px_14px_rgba(7,15,43,0.1)]'
                        : 'text-[#070F2B]/65 hover:text-[#070F2B]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Two Side-by-Side Cards with Overlapping Top Squircle Medallions (Click either box to open) */}
          <div className="mt-24 sm:mt-28 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-9 items-start">
            {/* CARD 1: FOR LEARNERS */}
            <motion.div
              role="button"
              tabIndex={0}
              aria-expanded={selectedRoleTab === 'learner'}
              onClick={() => setSelectedRoleTab('learner')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedRoleTab('learner');
                }
              }}
              animate={
                prefersReducedMotion
                  ? {}
                  : {
                      y: selectedRoleTab === 'learner' ? -10 : 0,
                      opacity: selectedRoleTab === 'teacher' ? 0.72 : 1,
                    }
              }
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#070F2B] rounded-3xl"
            >
              {/* Overlapping Top Squircle Medallion (Custom Radar-Compass Emblem in #070F2B & #FFFFFF) */}
              <div className="mx-auto -mb-14 relative z-20 h-28 w-28 sm:h-32 sm:w-32 rounded-[28px] bg-[#FFFFFF] border border-[#070F2B]/12 shadow-[0_18px_38px_rgba(7,15,43,0.12)] flex items-center justify-center overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at 30% 25%, rgba(7, 15, 43, 0.04), rgba(7, 15, 43, 0.14))',
                  }}
                />
                <svg
                  viewBox="0 0 100 100"
                  className="relative z-10 w-20 h-20"
                  aria-hidden="true"
                >
                  <circle cx="50" cy="50" r="34" fill="none" stroke="#070F2B" strokeOpacity="0.14" strokeWidth="1.5" />
                  <circle cx="50" cy="50" r="22" fill="none" stroke="#070F2B" strokeOpacity="0.24" strokeWidth="1.5" strokeDasharray="3 3" />
                  {/* Sculpted minimal learner figure + nearby pin */}
                  <circle cx="44" cy="40" r="9" fill="#070F2B" />
                  <path
                    d="M27 72C27 60.5 34.5 53 44 53C53.5 53 61 60.5 61 72"
                    fill="#070F2B"
                  />
                  <circle cx="70" cy="34" r="7" fill="#070F2B" fillOpacity="0.88" />
                  <circle cx="70" cy="34" r="2.5" fill="#FFFFFF" />
                </svg>
              </div>

              <SpotlightCard
                variant={selectedRoleTab === 'learner' ? 'dark' : 'light'}
                className="flex-1 pt-20 sm:pt-24 flex flex-col justify-between"
              >
                <div>
                  <div className="text-center">
                    <h3
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                      className="text-3xl sm:text-4xl font-bold tracking-tight text-[#070F2B]"
                    >
                      For learners
                    </h3>
                    <div className="mt-1.5 text-sm font-extrabold tracking-wide text-[#070F2B]/65">
                      Free during early access
                    </div>
                    <p className="mt-4 text-sm sm:text-[15px] text-[#070F2B]/70 max-w-sm mx-auto leading-relaxed">
                      Skip long travel across town. Discover teachers closest to your location and
                      reach out only when you are ready.
                    </p>
                  </div>

                  <ul className="mt-8 pt-7 border-t border-[#070F2B]/10 space-y-4">
                    {learnerBenefits.map((benefit) => (
                      <li key={benefit.title} className="flex items-start gap-3.5">
                        <span className="mt-0.5 flex-shrink-0 h-5 w-5 rounded-full bg-[#070F2B] text-[#FFFFFF] flex items-center justify-center">
                          <Check className="h-3 w-3 stroke-[2.75]" />
                        </span>
                        <div>
                          <div className="font-bold text-[#070F2B] text-sm sm:text-base">
                            {benefit.title}
                          </div>
                          <div className="text-xs sm:text-sm text-[#070F2B]/70 mt-0.5 leading-relaxed">
                            {benefit.detail}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div
                    className="mt-9 pt-6 border-t border-[#070F2B]/10 text-center"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <a
                      href="https://docs.google.com/forms/d/e/1FAIpQLSfTKG-19sh5CRGnsUgoXAWBUsdK-EXoQNk3zKrMq1TY_NVORw/viewform?usp=dialog"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) =>
                        handleFormLinkClick(
                          e,
                          'Learner',
                          'https://docs.google.com/forms/d/e/1FAIpQLSfTKG-19sh5CRGnsUgoXAWBUsdK-EXoQNk3zKrMq1TY_NVORw/viewform?usp=dialog'
                        )
                      }
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#070F2B] text-[#FFFFFF] border-2 border-[#070F2B] px-6 py-3 text-sm font-bold transition-all duration-200 hover:bg-[#FFFFFF] hover:text-[#070F2B] group"
                    >
                      <span>Join early access as a learner</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>

            {/* CARD 2: FOR TEACHERS */}
            <motion.div
              role="button"
              tabIndex={0}
              aria-expanded={selectedRoleTab === 'teacher'}
              onClick={() => setSelectedRoleTab('teacher')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedRoleTab('teacher');
                }
              }}
              animate={
                prefersReducedMotion
                  ? {}
                  : {
                      y: selectedRoleTab === 'teacher' ? -10 : 0,
                      opacity: selectedRoleTab === 'learner' ? 0.72 : 1,
                    }
              }
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#070F2B] rounded-3xl"
            >
              {/* Overlapping Top Squircle Medallion (Custom Deep-Navy Chrome Emblem in #070F2B & #FFFFFF) */}
              <div className="mx-auto -mb-14 relative z-20 h-28 w-28 sm:h-32 sm:w-32 rounded-[28px] bg-[#070F2B] border border-[#070F2B] shadow-[0_20px_42px_rgba(7,15,43,0.22)] flex items-center justify-center overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at 28% 22%, rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0.04) 48%, rgba(7, 15, 43, 0.95) 100%)',
                  }}
                />
                <svg
                  viewBox="0 0 100 100"
                  className="relative z-10 w-20 h-20"
                  aria-hidden="true"
                >
                  <circle cx="50" cy="50" r="35" fill="none" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1.5" />
                  <circle cx="50" cy="50" r="24" fill="none" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="4 3" />
                  {/* Sculpted minimal mentor emblem */}
                  <circle cx="50" cy="38" r="10" fill="#FFFFFF" />
                  <path
                    d="M30 73C30 60.5 38.5 52 50 52C61.5 52 70 60.5 70 73"
                    fill="#FFFFFF"
                  />
                  {/* Subtle specular highlight arc */}
                  <path
                    d="M45 33A6 6 0 0 1 53 31"
                    fill="none"
                    stroke="#070F2B"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <SpotlightCard
                variant={selectedRoleTab === 'learner' ? 'light' : 'dark'}
                className="flex-1 pt-20 sm:pt-24 flex flex-col justify-between"
              >
                <div>
                  <div className="text-center">
                    <h3
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                      className="text-3xl sm:text-4xl font-bold tracking-tight text-[#070F2B]"
                    >
                      For teachers
                    </h3>
                    <div className="mt-1.5 text-sm font-extrabold tracking-wide text-[#070F2B]/65">
                      Free during early access
                    </div>
                    <p className="mt-4 text-sm sm:text-[15px] text-[#070F2B]/75 max-w-sm mx-auto leading-relaxed">
                      We are building our founding teacher community. Share what you teach and
                      connect with nearby learners on your terms.
                    </p>
                  </div>

                  <ul className="mt-8 pt-7 border-t border-[#070F2B]/12 space-y-4">
                    {teacherBenefits.map((benefit) => (
                      <li key={benefit.title} className="flex items-start gap-3.5">
                        <span className="mt-0.5 flex-shrink-0 h-5 w-5 rounded-full bg-[#070F2B] text-[#FFFFFF] flex items-center justify-center">
                          <Check className="h-3 w-3 stroke-[2.75]" />
                        </span>
                        <div>
                          <div className="font-bold text-[#070F2B] text-sm sm:text-base">
                            {benefit.title}
                          </div>
                          <div className="text-xs sm:text-sm text-[#070F2B]/75 mt-0.5 leading-relaxed">
                            {benefit.detail}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div
                    className="mt-9 pt-6 border-t border-[#070F2B]/12 text-center"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <a
                      href="https://docs.google.com/forms/d/e/1FAIpQLSe84EpCEbTKxjxq-pq7Mdlj6Y3j8TTF-h-XGAglkH-jqfPy3Q/viewform?usp=publish-editor"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) =>
                        handleFormLinkClick(
                          e,
                          'Teacher',
                          'https://docs.google.com/forms/d/e/1FAIpQLSe84EpCEbTKxjxq-pq7Mdlj6Y3j8TTF-h-XGAglkH-jqfPy3Q/viewform?usp=publish-editor'
                        )
                      }
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#070F2B] text-[#FFFFFF] border-2 border-[#070F2B] px-6 py-3 text-sm font-bold transition-all duration-200 hover:bg-[#FFFFFF] hover:text-[#070F2B] group"
                    >
                      <span>Join early access as a teacher</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 6. EARLY ACCESS CALLOUT — FULL-SCREEN PIXEL SKYLINE & FLOATING HEARTS / SPEECH BUBBLES */}
      <section
        id="early-access"
        className="relative w-full min-h-[88vh] flex flex-col items-center justify-center overflow-hidden bg-[#070F2B] text-[#FFFFFF] py-28 sm:py-36"
      >
        {/* Top Pixel-Star Canopy & Bottom Pixel-Art Illuminated City Skyline */}
        <svg
          viewBox="0 0 1440 820"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 w-full h-full select-none"
          style={{ shapeRendering: 'crispEdges' }}
          aria-hidden="true"
        >
          {/* Top Pixel Dust / Star Canopy */}
          <g fill="#FFFFFF">
            {[
              [42, 12], [68, 22], [95, 8], [134, 28], [168, 14], [210, 19], [248, 9],
              [286, 26], [330, 12], [374, 21], [412, 7], [458, 18], [496, 11], [540, 25],
              [588, 14], [632, 9], [676, 22], [720, 11], [764, 20], [810, 8], [854, 17],
              [898, 26], [942, 12], [988, 19], [1034, 9], [1078, 24], [1122, 14], [1168, 22],
              [1212, 10], [1256, 27], [1302, 15], [1348, 21], [1394, 11], [1422, 24],
              [55, 38], [118, 44], [192, 34], [268, 42], [352, 36], [435, 45], [518, 33],
              [610, 41], [698, 35], [786, 44], [875, 34], [965, 42], [1055, 36], [1145, 45],
              [1235, 33], [1325, 41], [1380, 36],
            ].map(([sx, sy], idx) => (
              <rect
                key={`star-top-${idx}`}
                x={sx}
                y={sy}
                width={idx % 3 === 0 ? '4' : '3'}
                height={idx % 3 === 0 ? '4' : '3'}
                fillOpacity={idx % 2 === 0 ? '0.85' : '0.45'}
              />
            ))}

            {/* Mid-sky faint twinkling pixels */}
            {[
              [140, 145], [290, 195], [460, 160], [980, 150], [1150, 185], [1310, 140],
              [210, 290], [1240, 280], [340, 430], [1095, 420],
            ].map(([mx, my], idx) => (
              <rect key={`star-mid-${idx}`} x={mx} y={my} width="3" height="3" fillOpacity="0.22" />
            ))}
          </g>

          {/* Pixel-Art City Skyline Silhouette & Lit Windows across Bottom Edge */}
          <g>
            {[
              { x: 0, w: 62, h: 255, shade: 0.34, cols: 3, rows: 14 },
              { x: 58, w: 48, h: 175, shade: 0.24, cols: 2, rows: 9 },
              { x: 102, w: 66, h: 268, shade: 0.38, cols: 3, rows: 15 },
              { x: 164, w: 54, h: 210, shade: 0.28, cols: 2, rows: 11 },
              { x: 214, w: 60, h: 245, shade: 0.36, cols: 3, rows: 13 },
              { x: 270, w: 46, h: 155, shade: 0.22, cols: 2, rows: 8 },
              { x: 312, w: 64, h: 230, shade: 0.32, cols: 3, rows: 12 },
              { x: 372, w: 52, h: 140, shade: 0.24, cols: 2, rows: 7 },
              { x: 420, w: 58, h: 168, shade: 0.30, cols: 3, rows: 9 },
              { x: 474, w: 48, h: 115, shade: 0.20, cols: 2, rows: 6 },
              { x: 518, w: 62, h: 92, shade: 0.26, cols: 3, rows: 4 },
              { x: 576, w: 54, h: 68, shade: 0.18, cols: 2, rows: 3 },
              { x: 626, w: 68, h: 84, shade: 0.24, cols: 3, rows: 4 },
              { x: 690, w: 64, h: 72, shade: 0.20, cols: 3, rows: 3 },
              { x: 750, w: 58, h: 88, shade: 0.26, cols: 3, rows: 4 },
              { x: 804, w: 52, h: 66, shade: 0.18, cols: 2, rows: 3 },
              { x: 852, w: 60, h: 96, shade: 0.28, cols: 3, rows: 5 },
              { x: 908, w: 54, h: 132, shade: 0.22, cols: 2, rows: 7 },
              { x: 958, w: 64, h: 178, shade: 0.32, cols: 3, rows: 9 },
              { x: 1018, w: 52, h: 148, shade: 0.24, cols: 2, rows: 8 },
              { x: 1066, w: 66, h: 225, shade: 0.36, cols: 3, rows: 12 },
              { x: 1128, w: 56, h: 262, shade: 0.40, cols: 3, rows: 14 },
              { x: 1180, w: 50, h: 195, shade: 0.26, cols: 2, rows: 10 },
              { x: 1226, w: 68, h: 248, shade: 0.34, cols: 3, rows: 13 },
              { x: 1290, w: 54, h: 215, shade: 0.28, cols: 2, rows: 11 },
              { x: 1340, w: 56, h: 264, shade: 0.38, cols: 3, rows: 14 },
              { x: 1392, w: 48, h: 190, shade: 0.25, cols: 2, rows: 10 },
            ].map((b, bIdx) => {
              const topY = 820 - b.h;
              const padX = Math.floor((b.w - b.cols * 9) / (b.cols + 1));
              return (
                <g key={`sky-bldg-${bIdx}`}>
                  {/* Deep layered tower body */}
                  <rect
                    x={b.x}
                    y={topY}
                    width={b.w}
                    height={b.h}
                    fill="#FFFFFF"
                    fillOpacity={b.shade * 0.22}
                  />
                  {/* Crisp pixel window grid */}
                  {Array.from({ length: b.rows }).map((_, r) =>
                    Array.from({ length: b.cols }).map((__, c) => {
                      const litSeed = (bIdx * 7 + r * 3 + c * 5) % 5;
                      if (litSeed === 0 || litSeed === 2) return null;
                      const wx = b.x + padX + c * (9 + padX);
                      const wy = topY + 12 + r * 15;
                      if (wy > 808) return null;
                      return (
                        <rect
                          key={`w-${r}-${c}`}
                          x={wx}
                          y={wy}
                          width="5"
                          height="8"
                          fill="#FFFFFF"
                          fillOpacity={litSeed === 1 ? '0.82' : '0.42'}
                        />
                      );
                    })
                  )}
                </g>
              );
            })}
          </g>
        </svg>

        {/* Continuous Upward-Hovering Pixel Hearts & Speech Bubbles Rising from the Skyline */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden select-none"
          aria-hidden="true"
        >
          {[
            { type: 'heart', left: '4%', bottom: '18%', size: 32, dur: 9.5, delay: 0, opacity: 0.35 },
            { type: 'bubble', left: '1.5%', bottom: '10%', size: 34, dur: 11, delay: 1.8, opacity: 0.42 },
            { type: 'heart', left: '7.5%', bottom: '28%', size: 30, dur: 10.2, delay: 3.1, opacity: 0.28 },
            { type: 'heart', left: '11%', bottom: '14%', size: 34, dur: 8.8, delay: 0.9, opacity: 0.48 },
            { type: 'bubble', left: '24%', bottom: '20%', size: 36, dur: 10.6, delay: 2.2, opacity: 0.5 },
            { type: 'bubble', left: '28%', bottom: '12%', size: 34, dur: 9.4, delay: 4.1, opacity: 0.46 },
            { type: 'heart', left: '33%', bottom: '16%', size: 32, dur: 11.4, delay: 1.3, opacity: 0.42 },
            { type: 'heart', left: '65%', bottom: '14%', size: 34, dur: 9.8, delay: 0.6, opacity: 0.52 },
            { type: 'bubble', left: '68.5%', bottom: '10%', size: 34, dur: 10.8, delay: 2.7, opacity: 0.48 },
            { type: 'heart', left: '69%', bottom: '28%', size: 30, dur: 11.2, delay: 3.8, opacity: 0.28 },
            { type: 'heart', left: '73%', bottom: '20%', size: 32, dur: 9.2, delay: 1.5, opacity: 0.42 },
            { type: 'bubble', left: '93%', bottom: '22%', size: 36, dur: 10.4, delay: 0.4, opacity: 0.5 },
            { type: 'heart', left: '96.5%', bottom: '27%', size: 32, dur: 9.6, delay: 2.9, opacity: 0.45 },
            { type: 'bubble', left: '94%', bottom: '36%', size: 32, dur: 11.6, delay: 1.9, opacity: 0.3 },
          ].map((item, idx) => (
            <motion.div
              key={`float-pixel-${idx}`}
              style={{ left: item.left, bottom: item.bottom }}
              initial={prefersReducedMotion ? { opacity: item.opacity, y: 0 } : { opacity: 0, y: 36 }}
              animate={
                prefersReducedMotion
                  ? { opacity: item.opacity, y: 0 }
                  : {
                      opacity: [0, item.opacity, item.opacity, 0],
                      y: [36, -34, -96, -155],
                    }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : {
                      duration: item.dur,
                      delay: item.delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
              }
              className="absolute"
            >
              {item.type === 'heart' ? (
                <svg
                  width={item.size}
                  height={item.size}
                  viewBox="0 0 11 10"
                  style={{ shapeRendering: 'crispEdges' }}
                  fill="#FFFFFF"
                >
                  <path d="M2 0h2v1h1v1h1V1h1V0h2v1h1v1h1v3h-1v1H9v1H8v1H7v1H6v1H5V9H4V8H3V7H2V6H1V5H0V2h1V1h1V0z" />
                </svg>
              ) : (
                <svg
                  width={item.size}
                  height={item.size}
                  viewBox="0 0 12 11"
                  style={{ shapeRendering: 'crispEdges' }}
                  fill="#FFFFFF"
                >
                  <path d="M2 0h8v1h1v1h1v5h-1v1h-1v1H6v1H5v1H4V9H2V8H1V7H0V2h1V1h1V0zm2 3v1h4V3H4zm0 2v1h3V5H4z" />
                </svg>
              )}
            </motion.div>
          ))}
        </div>

        {/* Centered Editorial Serif & Sans Hero Content */}
        <motion.div
          {...sectionRevealProps}
          className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 text-center"
        >
          {/* Floating Pixel Emblem Badge above Headline */}
          <div className="mx-auto mb-7 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFFFFF]/10 border border-[#FFFFFF]/20 shadow-[0_12px_30px_rgba(0,0,0,0.28)]">
            <svg
              width="24"
              height="24"
              viewBox="0 0 11 10"
              style={{ shapeRendering: 'crispEdges' }}
              fill="#FFFFFF"
              aria-hidden="true"
            >
              <path d="M2 0h2v1h1v1h1V1h1V0h2v1h1v1h1v3h-1v1H9v1H8v1H7v1H6v1H5V9H4V8H3V7H2V6H1V5H0V2h1V1h1V0z" />
            </svg>
          </div>

          <h2
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            className="text-4xl sm:text-6xl lg:text-[64px] font-bold tracking-tight leading-[1.08] text-[#FFFFFF]"
          >
            Join early access
            <br />
            for free.
          </h2>

          <p className="mt-6 text-base sm:text-xl text-[#FFFFFF]/80 max-w-xl mx-auto leading-relaxed font-medium">
            Join early access and we&apos;ll help connect you when teachers are available near you.
          </p>

          {/* Primary Paired Action Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSfTKG-19sh5CRGnsUgoXAWBUsdK-EXoQNk3zKrMq1TY_NVORw/viewform?usp=dialog"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) =>
                handleFormLinkClick(
                  e,
                  'Learner',
                  'https://docs.google.com/forms/d/e/1FAIpQLSfTKG-19sh5CRGnsUgoXAWBUsdK-EXoQNk3zKrMq1TY_NVORw/viewform?usp=dialog'
                )
              }
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FFFFFF] text-[#070F2B] border-2 border-[#FFFFFF] px-8 py-4 text-base font-extrabold transition-all duration-200 hover:bg-transparent hover:text-[#FFFFFF] hover:-translate-y-0.5 shadow-[0_14px_34px_rgba(0,0,0,0.25)] group"
            >
              <span>Join as Learner</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSe84EpCEbTKxjxq-pq7Mdlj6Y3j8TTF-h-XGAglkH-jqfPy3Q/viewform?usp=publish-editor"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) =>
                handleFormLinkClick(
                  e,
                  'Teacher',
                  'https://docs.google.com/forms/d/e/1FAIpQLSe84EpCEbTKxjxq-pq7Mdlj6Y3j8TTF-h-XGAglkH-jqfPy3Q/viewform?usp=publish-editor'
                )
              }
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-transparent text-[#FFFFFF] border-2 border-[#FFFFFF]/35 px-8 py-4 text-base font-extrabold transition-all duration-200 hover:border-[#FFFFFF] hover:bg-[#FFFFFF]/10 hover:-translate-y-0.5 group"
            >
              <span>Join as Teacher</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Grounded Early-Access Note */}
          <p className="mt-6 text-xs sm:text-sm font-medium text-[#FFFFFF]/65">
            Free during early access. No payments handled on Drope.
          </p>
        </motion.div>
      </section>

      {/* 7. FAQ — INTERACTIVE IPAD PRO SPLIT-VIEW EXPLORER */}
      <section
        id="faq"
        className="relative py-24 sm:py-32 bg-[#FFFFFF] text-[#070F2B] border-b border-[#070F2B]/10"
      >
        <motion.div {...sectionRevealProps} className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="inline-block rounded-full bg-[#070F2B]/[0.06] border border-[#070F2B]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#070F2B]">
              FAQ
            </span>
            <h2
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-[#070F2B]"
            >
              Common questions
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#070F2B]/70 font-medium">
              Explore answers inside the Drope tablet guide below.
            </p>
          </div>

          {/* Spacious Landscape iPad Pro Hardware Frame */}
          <div className="mt-12 sm:mt-14 mx-auto max-w-4xl rounded-[34px] sm:rounded-[42px] bg-[#070F2B] p-3.5 sm:p-5 shadow-[0_32px_80px_rgba(7,15,43,0.18)] border border-[#070F2B]/15">
            {/* Inner iPad Display Screen */}
            <div className="rounded-[24px] sm:rounded-[30px] bg-[#FFFFFF] overflow-hidden border border-[#070F2B]/10">
              {/* iPadOS Status Bar */}
              <div className="flex items-center justify-between px-5 sm:px-7 py-2.5 bg-[#070F2B]/[0.03] border-b border-[#070F2B]/10 text-[11px] font-bold text-[#070F2B]/70">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#070F2B]" />
                  <span>Drope Help Center</span>
                </div>
                <div className="h-1.5 w-16 rounded-full bg-[#070F2B]/15" />
                <span>10 Questions</span>
              </div>

              {/* iPad Split-View Layout: Left Topic Sidebar + Right Scrollable Accordion */}
              <div className="grid grid-cols-1 md:grid-cols-12 min-h-[480px]">
                {/* Left Sidebar: Topic Quick-Jump Index */}
                <div className="md:col-span-4 bg-[#070F2B]/[0.025] border-b md:border-b-0 md:border-r border-[#070F2B]/10 p-4 sm:p-5 flex flex-col justify-between">
                  <div>
                    <div className="px-2.5 pb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#070F2B]/45">
                      Topics
                    </div>
                    <div className="flex md:flex-col gap-1.5 overflow-x-auto pb-1 md:pb-0">
                      {[
                        'About',
                        'Pricing',
                        'Subjects',
                        'Learners',
                        'Privacy',
                        'Availability',
                        'Safety',
                        'Teachers',
                      ].map((topic) => {
                        const firstMatchIdx = faqs.findIndex((f) => f.topic === topic);
                        const isTopicActive =
                          openFaqIndex !== null &&
                          faqs[openFaqIndex] &&
                          faqs[openFaqIndex].topic === topic;
                        const count = faqs.filter((f) => f.topic === topic).length;

                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => {
                              if (firstMatchIdx !== -1) setOpenFaqIndex(firstMatchIdx);
                            }}
                            className={`flex-shrink-0 md:w-full flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-xs sm:text-sm font-bold transition-all duration-150 ${
                              isTopicActive
                                ? 'bg-[#070F2B] text-[#FFFFFF] shadow-sm'
                                : 'text-[#070F2B]/75 hover:bg-[#070F2B]/[0.06] hover:text-[#070F2B]'
                            }`}
                          >
                            <span>{topic}</span>
                            <span
                              className={`ml-2 rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                                isTopicActive
                                  ? 'bg-[#FFFFFF]/20 text-[#FFFFFF]'
                                  : 'bg-[#070F2B]/[0.08] text-[#070F2B]/65'
                              }`}
                            >
                              {count}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Direct Support Card at Bottom of iPad Sidebar */}
                  <div className="hidden md:block mt-6 rounded-2xl bg-[#FFFFFF] border border-[#070F2B]/10 p-4">
                    <div className="text-xs font-extrabold text-[#070F2B]">
                      Still have a question?
                    </div>
                    <p className="mt-1 text-[11px] text-[#070F2B]/65 leading-relaxed">
                      Write to our early-access team anytime.
                    </p>
                    <a
                      href="mailto:hey@drope.in"
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#070F2B] hover:underline"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>hey@drope.in</span>
                    </a>
                  </div>
                </div>

                {/* Right Pane: Scrollable Numbered FAQ Accordion (1 to 10) */}
                <div className="md:col-span-8 p-4 sm:p-6 max-h-[520px] overflow-y-auto divide-y divide-[#070F2B]/10">
                  {faqs.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div key={faq.question} className="py-3.5 first:pt-1 last:pb-1">
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          aria-expanded={isOpen}
                          className="w-full flex items-start justify-between gap-4 text-left py-1.5 group focus:outline-none"
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className={`mt-0.5 flex-shrink-0 inline-flex h-6 w-6 items-center justify-center rounded-lg text-xs font-extrabold transition-colors ${
                                isOpen
                                  ? 'bg-[#070F2B] text-[#FFFFFF]'
                                  : 'bg-[#070F2B]/[0.07] text-[#070F2B]/75 group-hover:bg-[#070F2B]/15'
                              }`}
                            >
                              {idx + 1}
                            </span>
                            <div>
                              <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#070F2B]/45">
                                {faq.topic}
                              </span>
                              <span className="mt-0.5 block text-sm sm:text-base font-extrabold text-[#070F2B]">
                                {faq.question}
                              </span>
                            </div>
                          </div>
                          <span
                            className={`mt-1 flex-shrink-0 h-7 w-7 rounded-full border border-[#070F2B]/15 flex items-center justify-center transition-transform duration-200 ${
                              isOpen
                                ? 'rotate-180 bg-[#070F2B] text-[#FFFFFF] border-[#070F2B]'
                                : 'text-[#070F2B]'
                            }`}
                          >
                            <ChevronDown className="h-4 w-4" />
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.22, ease: 'easeOut' }}
                              className="overflow-hidden"
                            >
                              <p className="pl-9 pr-4 pt-2 pb-1 text-xs sm:text-sm text-[#070F2B]/75 leading-relaxed font-medium">
                                {faq.answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 8. PAINTERLY ILLUSTRATED HORIZON FOOTER WITH SCROLL-DOWN PARALLAX & DRIFTING BAY MIST */}
      <footer className="relative overflow-hidden bg-[#FBF4E4] text-[#070F2B] border-t border-[#070F2B]/10">
        {/* Top White-to-Warm-Cream Atmospheric Sky Blend so Slide 5 Transitions Seamlessly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 z-10"
          style={{
            background:
              'linear-gradient(180deg, #FFFFFF 0%, rgba(251, 244, 228, 0.85) 55%, rgba(251, 244, 228, 0) 100%)',
          }}
        />

        {/* Painterly Illustrated Bay, Distant Skyline, Golden Gate Bridge & Drifting Mist Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden select-none"
        >
          <svg
            viewBox="0 0 1440 540"
            preserveAspectRatio="xMidYMax slice"
            className="w-full h-full"
          >
            <defs>
              {/* Warm Sunlit Cream-to-Peach Sky Gradient */}
              <linearGradient id="footerWarmSky" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFDF8" />
                <stop offset="35%" stopColor="#FBF1DC" />
                <stop offset="72%" stopColor="#F7E5C8" />
                <stop offset="100%" stopColor="#E9EEF4" />
              </linearGradient>

              {/* Soft Radial Sun Glow in Upper Left-Center */}
              <radialGradient id="footerSunHalo" cx="38%" cy="28%" r="48%">
                <stop offset="0%" stopColor="#FFF9EB" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#FBE6C2" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#FBF1DC" stopOpacity="0" />
              </radialGradient>

              {/* Soft Rolling Bay Fog Gradients */}
              <linearGradient id="bayFogBank" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="36%" stopColor="#FFFFFF" stopOpacity="0.82" />
                <stop offset="72%" stopColor="#FFFFFF" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="1" />
              </linearGradient>

              {/* Golden Hillside Grass Gradients */}
              <linearGradient id="goldenHillLeft" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E5B75B" />
                <stop offset="55%" stopColor="#D39D43" />
                <stop offset="100%" stopColor="#B8802E" />
              </linearGradient>
              <linearGradient id="goldenHillRight" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#DFAD4F" />
                <stop offset="65%" stopColor="#C89139" />
                <stop offset="100%" stopColor="#AE7829" />
              </linearGradient>
            </defs>

            {/* Sky Base */}
            <rect width="1440" height="540" fill="url(#footerWarmSky)" />
            <rect width="1440" height="540" fill="url(#footerSunHalo)" />

            {/* Distant Soft Marin / Coastal Ridges */}
            <motion.g
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <path
                d="M930 335 C1015 302, 1110 292, 1215 276 C1305 262, 1380 272, 1440 288 L1440 420 L930 420 Z"
                fill="#D6CFC2"
                fillOpacity="0.45"
                stroke="#8F887D"
                strokeOpacity="0.28"
                strokeWidth="1.2"
              />
              <path
                d="M1140 296 C1215 268, 1320 264, 1440 284 L1440 410 L1140 410 Z"
                fill="#C8C0B2"
                fillOpacity="0.4"
              />
            </motion.g>

            {/* Distant Misty City Skyline (Left-Center Horizon) */}
            <motion.g
              initial={prefersReducedMotion ? false : { opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              fill="#9AA2AE"
              fillOpacity="0.42"
              stroke="#687280"
              strokeOpacity="0.25"
              strokeWidth="0.9"
            >
              {/* Left waterfront low-rises */}
              <rect x="265" y="346" width="16" height="44" />
              <rect x="285" y="336" width="20" height="54" />
              <rect x="309" y="314" width="18" height="76" />
              <rect x="331" y="342" width="15" height="48" />
              <rect x="350" y="330" width="22" height="60" />
              <rect x="376" y="348" width="18" height="42" />
              {/* Iconic Tapered Pyramid Spire */}
              <polygon points="418,266 406,390 430,390" />
              <line x1="418" y1="252" x2="418" y2="266" stroke="#687280" strokeOpacity="0.35" strokeWidth="1.2" />
              {/* Downtown towers */}
              <rect x="436" y="324" width="20" height="66" />
              <rect x="460" y="312" width="22" height="78" />
              <rect x="486" y="334" width="18" height="56" />
              <rect x="508" y="344" width="24" height="46" />
              <rect x="536" y="328" width="17" height="62" />
              <rect x="558" y="352" width="22" height="38" />
              <rect x="586" y="358" width="26" height="32" />
              {/* Right bay tower */}
              <rect x="652" y="344" width="14" height="46" />
              <rect x="670" y="356" width="20" height="34" />
            </motion.g>

            {/* Iconic Terracotta-Red Suspension Bridge (Right Horizon) */}
            <motion.g
              initial={prefersReducedMotion ? false : { opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 1.05, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Distant left bridge approach & cable */}
              <path
                d="M745 352 Q835 344 926 244"
                fill="none"
                stroke="#B84A39"
                strokeOpacity="0.55"
                strokeWidth="2.5"
              />
              <line
                x1="745"
                y1="356"
                x2="1440"
                y2="394"
                stroke="#A83E2E"
                strokeOpacity="0.65"
                strokeWidth="5"
              />

              {/* Main Suspension Cables between Towers & Right Anchorage */}
              <path
                d="M926 244 Q1068 378 1212 186"
                fill="none"
                stroke="#B44332"
                strokeWidth="4.2"
              />
              <path
                d="M934 248 Q1074 380 1222 190"
                fill="none"
                stroke="#8F3123"
                strokeOpacity="0.65"
                strokeWidth="2.4"
              />
              <path
                d="M1212 186 Q1315 325 1418 392"
                fill="none"
                stroke="#B44332"
                strokeWidth="4.2"
              />
              <path
                d="M1222 190 Q1322 328 1426 394"
                fill="none"
                stroke="#8F3123"
                strokeOpacity="0.65"
                strokeWidth="2.4"
              />

              {/* Vertical Suspender Ropes */}
              {[
                [956, 282, 367], [982, 310, 369], [1008, 332, 370], [1034, 346, 372],
                [1060, 353, 373], [1086, 352, 375], [1112, 342, 376], [1138, 323, 378],
                [1164, 294, 379], [1188, 252, 381],
                [1246, 238, 384], [1272, 274, 386], [1298, 306, 387], [1324, 333, 389],
                [1350, 356, 390], [1376, 374, 392],
              ].map(([rx, ry1, ry2], idx) => (
                <line
                  key={`suspender-${idx}`}
                  x1={rx}
                  y1={ry1}
                  x2={rx}
                  y2={ry2}
                  stroke="#B44332"
                  strokeOpacity="0.55"
                  strokeWidth="1.2"
                />
              ))}

              {/* South Tower (Left-Mid Bridge Tower) */}
              <g fill="#BA4836" stroke="#6E2419" strokeWidth="1.2">
                <rect x="920" y="242" width="7" height="165" />
                <rect x="933" y="244" width="7" height="163" />
                {/* Horizontal Cross-Braces */}
                <rect x="920" y="256" width="20" height="5" />
                <rect x="920" y="286" width="20" height="5" />
                <rect x="920" y="318" width="20" height="5" />
                <rect x="920" y="352" width="20" height="6" />
                {/* X-Bracing */}
                <line x1="927" y1="261" x2="933" y2="286" stroke="#6E2419" strokeWidth="1" />
                <line x1="933" y1="261" x2="927" y2="286" stroke="#6E2419" strokeWidth="1" />
                <line x1="927" y1="291" x2="933" y2="318" stroke="#6E2419" strokeWidth="1" />
                <line x1="933" y1="291" x2="927" y2="318" stroke="#6E2419" strokeWidth="1" />
              </g>

              {/* North Tower (Taller Foreground-Right Bridge Tower) */}
              <g fill="#C24C39" stroke="#6E2419" strokeWidth="1.3">
                <rect x="1206" y="182" width="9" height="235" />
                <rect x="1223" y="185" width="9" height="232" />
                {/* Horizontal Cross-Braces */}
                <rect x="1206" y="198" width="26" height="7" />
                <rect x="1206" y="236" width="26" height="6" />
                <rect x="1206" y="276" width="26" height="6" />
                <rect x="1206" y="318" width="26" height="6" />
                <rect x="1206" y="362" width="26" height="7" />
                {/* X-Bracing */}
                <line x1="1215" y1="205" x2="1223" y2="236" stroke="#6E2419" strokeWidth="1.2" />
                <line x1="1223" y1="205" x2="1215" y2="236" stroke="#6E2419" strokeWidth="1.2" />
                <line x1="1215" y1="242" x2="1223" y2="276" stroke="#6E2419" strokeWidth="1.2" />
                <line x1="1223" y1="242" x2="1215" y2="276" stroke="#6E2419" strokeWidth="1.2" />
                <line x1="1215" y1="282" x2="1223" y2="318" stroke="#6E2419" strokeWidth="1.2" />
                <line x1="1223" y1="282" x2="1215" y2="318" stroke="#6E2419" strokeWidth="1.2" />
              </g>

              {/* Masonry Stone Anchorage Pier on Far Right */}
              <g fill="#B54635" stroke="#632016" strokeWidth="1.3">
                <rect x="1392" y="376" width="48" height="78" />
                <path d="M1406 454 V408 A10 10 0 0 1 1426 408 V454 Z" fill="#E8D8C3" />
                <rect x="1388" y="372" width="56" height="7" />
              </g>

              {/* Bridge Roadway Deck Truss */}
              <polygon
                points="745,355 1440,391 1440,400 745,361"
                fill="#9E392A"
                stroke="#5E1E15"
                strokeWidth="1"
              />
            </motion.g>

            {/* Drifting Soft White Bay Mist Layer */}
            <motion.g
              animate={prefersReducedMotion ? {} : { x: [-24, 24, -24] }}
              transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
            >
              <rect x="-80" y="325" width="1600" height="215" fill="url(#bayFogBank)" />
              <ellipse cx="380" cy="405" rx="340" ry="52" fill="#FFFFFF" fillOpacity="0.88" />
              <ellipse cx="860" cy="415" rx="420" ry="58" fill="#FFFFFF" fillOpacity="0.92" />
              <ellipse cx="1240" cy="402" rx="280" ry="46" fill="#FFFFFF" fillOpacity="0.82" />
            </motion.g>

            {/* Foreground Left Olive-Green Shrubbery Cluster & Golden Grassy Slope */}
            <motion.g
              initial={prefersReducedMotion ? false : { opacity: 0, y: 46 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Painterly Olive & Sage Foliage Bushes */}
              <g stroke="#4B4930" strokeWidth="1.3">
                <circle cx="38" cy="412" r="46" fill="#7D7B4A" />
                <circle cx="96" cy="392" r="54" fill="#928E56" />
                <circle cx="158" cy="410" r="48" fill="#84814E" />
                <circle cx="212" cy="428" r="38" fill="#9C965B" />
                <circle cx="256" cy="446" r="28" fill="#8C8752" />
                {/* Sunlit foliage highlights */}
                <circle cx="88" cy="376" r="28" fill="#B5AE6D" stroke="none" />
                <circle cx="152" cy="396" r="24" fill="#ADA667" stroke="none" />
                <circle cx="34" cy="398" r="22" fill="#A39C60" stroke="none" />
              </g>

              {/* Golden Sweeping Left Hillside */}
              <path
                d="M-20 434 C120 448, 285 482, 465 540 L-20 540 Z"
                fill="url(#goldenHillLeft)"
                stroke="#4D3B1E"
                strokeWidth="1.6"
              />
              {/* Hand-inked Grass Blades & Contour Lines */}
              <g stroke="#5C4623" strokeWidth="1.3" strokeLinecap="round" fill="none">
                <path d="M24 468 L28 456 M32 470 L38 458 M41 471 L44 461" />
                <path d="M118 486 L122 475 M126 488 L131 477 M195 504 L200 494" />
                <path d="M64 498 C135 508, 215 522, 285 538" strokeOpacity="0.45" />
              </g>
            </motion.g>

            {/* Foreground Right Golden Hillside Slope */}
            <motion.g
              initial={prefersReducedMotion ? false : { opacity: 0, y: 46 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.95, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <path
                d="M1075 540 C1205 496, 1330 468, 1460 456 L1460 540 Z"
                fill="url(#goldenHillRight)"
                stroke="#4D3B1E"
                strokeWidth="1.6"
              />
              <g stroke="#5C4623" strokeWidth="1.3" strokeLinecap="round" fill="none">
                <path d="M1260 512 L1264 501 M1269 510 L1275 499 M1355 492 L1359 481" />
                <path d="M1190 526 C1275 506, 1360 492, 1435 484" strokeOpacity="0.45" />
              </g>
            </motion.g>
          </svg>
        </div>

        {/* Scroll-Down Animated Editorial Content & Footer Links Floating Cleanly Over the Horizon */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 max-w-6xl mx-auto px-5 sm:px-8 pt-20 sm:pt-24 pb-16 sm:pb-20"
        >
          {/* Centered Top Action Pill Strip (Echoing the Reference Screenshot's Twin Floating Buttons) */}
          <div className="text-center max-w-xl mx-auto mb-28 sm:mb-36">
            <h3
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-[#070F2B]"
            >
              Ready to find your teacher?
            </h3>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSfTKG-19sh5CRGnsUgoXAWBUsdK-EXoQNk3zKrMq1TY_NVORw/viewform?usp=dialog"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) =>
                  handleFormLinkClick(
                    e,
                    'Learner',
                    'https://docs.google.com/forms/d/e/1FAIpQLSfTKG-19sh5CRGnsUgoXAWBUsdK-EXoQNk3zKrMq1TY_NVORw/viewform?usp=dialog'
                  )
                }
                className="inline-flex items-center justify-center rounded-xl bg-[#FFFDF8]/95 backdrop-blur-md text-[#070F2B] border border-[#070F2B]/15 px-6 py-3 text-sm font-bold shadow-[0_10px_25px_rgba(7,15,43,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF]"
              >
                Join as Learner
              </a>
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSe84EpCEbTKxjxq-pq7Mdlj6Y3j8TTF-h-XGAglkH-jqfPy3Q/viewform?usp=publish-editor"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) =>
                  handleFormLinkClick(
                    e,
                    'Teacher',
                    'https://docs.google.com/forms/d/e/1FAIpQLSe84EpCEbTKxjxq-pq7Mdlj6Y3j8TTF-h-XGAglkH-jqfPy3Q/viewform?usp=publish-editor'
                  )
                }
                className="inline-flex items-center justify-center rounded-xl bg-[#2E2D2B] text-[#FFFFFF] border border-[#2E2D2B] px-6 py-3 text-sm font-bold shadow-[0_12px_28px_rgba(7,15,43,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#070F2B]"
              >
                Join as Teacher
              </a>
            </div>
          </div>

          {/* Grounded Frosted-Mist Footer Bar */}
          <div className="rounded-3xl bg-[#FFFFFF]/82 backdrop-blur-md border border-[#070F2B]/12 px-6 sm:px-8 py-6 sm:py-7 shadow-[0_16px_42px_rgba(7,15,43,0.08)]">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              {/* Brand Pill + Tagline */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                <DropeLogo className="h-9" />
                <span className="text-sm font-semibold text-[#070F2B]/75">
                  Connecting learners with nearby teachers.
                </span>
              </div>

              {/* Contact & Social Links */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href="mailto:hey@drope.in"
                  className="inline-flex items-center gap-2 rounded-full border border-[#070F2B]/20 bg-[#FFFFFF] px-4 py-2 text-xs sm:text-sm font-bold text-[#070F2B] transition-all duration-200 hover:bg-[#070F2B] hover:text-[#FFFFFF] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#070F2B]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>hey@drope.in</span>
                </a>

                <a
                  href="https://www.instagram.com/in.drope?lqvp=YW9ucWNjODc2Mml6"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Drope on Instagram"
                  className="inline-flex items-center gap-2 rounded-full border border-[#070F2B]/20 bg-[#FFFFFF] px-4 py-2 text-xs sm:text-sm font-bold text-[#070F2B] transition-all duration-200 hover:bg-[#070F2B] hover:text-[#FFFFFF] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#070F2B]"
                >
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                  <span>Instagram</span>
                </a>

                <a
                  href="https://x.com/dropeforyou"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Drope on X (Twitter)"
                  className="inline-flex items-center gap-2 rounded-full border border-[#070F2B]/20 bg-[#FFFFFF] px-4 py-2 text-xs sm:text-sm font-bold text-[#070F2B] transition-all duration-200 hover:bg-[#070F2B] hover:text-[#FFFFFF] hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#070F2B]"
                >
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  <span>X (Twitter)</span>
                </a>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#070F2B]/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-semibold text-[#070F2B]/65">
              <span>© {new Date().getFullYear()} Drope. All rights reserved.</span>
              <span>Early Access · Neighbourhood Learning</span>
            </div>
          </div>
        </motion.div>
      </footer>

      {/* Interactive Preview Modal for Placeholder Form Links */}
      <AnimatePresence>
        {formNotice && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#070F2B]/70 backdrop-blur-sm p-4"
            onClick={() => setFormNotice(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl bg-[#FFFFFF] text-[#070F2B] p-7 shadow-2xl border border-[#070F2B]/15"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center rounded-full bg-[#070F2B]/8 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                  {formNotice.role} Early Access
                </span>
                <button
                  type="button"
                  onClick={() => setFormNotice(null)}
                  aria-label="Close modal"
                  className="h-8 w-8 rounded-full border border-[#070F2B]/15 flex items-center justify-center hover:bg-[#070F2B] hover:text-[#FFFFFF] transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <h3 className="mt-4 text-2xl font-extrabold tracking-tight">
                {formNotice.role} sign-up link ready
              </h3>
              <p className="mt-2 text-sm text-[#070F2B]/75 leading-relaxed">
                This button is currently wired to <code className="font-bold bg-[#070F2B]/8 px-1.5 py-0.5 rounded">{formNotice.href}</code>. Replace that placeholder URL in the code with your live Google Form, Tally, or Typeform link when deploying.
              </p>
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setFormNotice(null)}
                  className="rounded-full bg-[#070F2B] text-[#FFFFFF] px-6 py-2.5 text-sm font-bold hover:opacity-90 transition-opacity"
                >
                  Got it
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}