import React from "react";
import { OrbixLogo } from "../components/OrbixLogo";
import { FONT_SANS } from "./motion";

export const SquareGridBg: React.FC<{
  lineColor?: string;
  size?: number;
  opacity?: number;
}> = ({ lineColor = "rgba(255,255,255,0.14)", size = 90, opacity = 1 }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      backgroundImage: `linear-gradient(to right, ${lineColor} 1.5px, transparent 1.5px), linear-gradient(to bottom, ${lineColor} 1.5px, transparent 1.5px)`,
      backgroundSize: `${size}px ${size}px`,
      opacity,
      pointerEvents: "none",
    }}
  />
);

export const GlassPill: React.FC<{
  children: React.ReactNode;
  width?: number | string;
  height?: number;
  fontSize?: number;
  style?: React.CSSProperties;
  variant?: "dark-glass" | "outline-glass" | "white-card";
}> = ({
  children,
  width = "auto",
  height = 96,
  fontSize = 36,
  style = {},
  variant = "dark-glass",
}) => {
  const isDark = variant === "dark-glass";
  const isOutline = variant === "outline-glass";

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width,
        minHeight: height,
        padding: "14px 44px",
        borderRadius: 999,
        fontFamily: FONT_SANS,
        fontWeight: 700,
        fontSize,
        color: isDark || isOutline ? "#FFFFFF" : "#1F0942",
        letterSpacing: "-0.015em",
        textAlign: "center",
        background: isDark
          ? "linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(16,4,40,0.48) 55%, rgba(12,2,32,0.62) 100%)"
          : isOutline
          ? "linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.06) 100%)"
          : "linear-gradient(180deg, #FFFFFF 0%, #F5F1FC 100%)",
        border: isDark
          ? "2.5px solid rgba(255,255,255,0.58)"
          : isOutline
          ? "2px solid rgba(255,255,255,0.48)"
          : "2px solid rgba(120,60,220,0.12)",
        boxShadow: isDark
          ? "inset 0 2px 12px rgba(255,255,255,0.45), inset 0 -4px 16px rgba(10,0,30,0.55), 0 18px 40px rgba(18,0,50,0.38)"
          : isOutline
          ? "inset 0 1px 10px rgba(255,255,255,0.32), 0 10px 26px rgba(20,0,60,0.25)"
          : "0 18px 42px rgba(55,14,120,0.22)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        boxSizing: "border-box",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const PhoneMockup: React.FC<{
  width?: number;
  height?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ width = 560, height = 1140, children, style = {} }) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: Math.round(width * 0.125),
        padding: 15,
        background:
          "linear-gradient(145deg, #2D2A38 0%, #0D0B12 45%, #3B354D 100%)",
        boxShadow:
          "0 44px 100px rgba(24,4,60,0.42), inset 0 0 0 2px rgba(255,255,255,0.22)",
        position: "relative",
        boxSizing: "border-box",
        ...style,
      }}
    >
      {/* Side Buttons */}
      <div
        style={{
          position: "absolute",
          left: -5,
          top: height * 0.19,
          width: 5,
          height: height * 0.05,
          borderRadius: "4px 0 0 4px",
          background: "#262233",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -5,
          top: height * 0.27,
          width: 5,
          height: height * 0.08,
          borderRadius: "4px 0 0 4px",
          background: "#262233",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: -5,
          top: height * 0.25,
          width: 5,
          height: height * 0.1,
          borderRadius: "0 4px 4px 0",
          background: "#262233",
        }}
      />
      {/* Screen */}
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: Math.round(width * 0.103),
          overflow: "hidden",
          position: "relative",
          backgroundColor: "#000000",
        }}
      >
        {children}
        {/* Dynamic Island */}
        <div
          style={{
            position: "absolute",
            top: 20,
            left: "50%",
            transform: "translateX(-50%)",
            width: Math.round(width * 0.29),
            height: 36,
            borderRadius: 999,
            backgroundColor: "#050408",
            boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08)",
            zIndex: 20,
          }}
        />
      </div>
    </div>
  );
};

export const OrbixLockup: React.FC<{
  logoSize?: number;
  fontSize?: number;
  color?: string;
  tagline?: string;
  taglineColor?: string;
  direction?: "row" | "column";
  gap?: number;
  style?: React.CSSProperties;
}> = ({
  logoSize = 110,
  fontSize = 84,
  color = "#FFFFFF",
  tagline,
  taglineColor,
  direction = "column",
  gap = 18,
  style = {},
}) => (
  <div
    style={{
      display: "flex",
      flexDirection: direction,
      alignItems: "center",
      justifyContent: "center",
      gap,
      ...style,
    }}
  >
    <OrbixLogo size={logoSize} color={color} />
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: direction === "column" ? "center" : "flex-start",
      }}
    >
      <div
        style={{
          fontFamily: FONT_SANS,
          fontWeight: 900,
          fontSize,
          lineHeight: 0.96,
          letterSpacing: "0.06em",
          color,
        }}
      >
        ORBIX
      </div>
      {tagline && (
        <div
          style={{
            fontFamily: FONT_SANS,
            fontWeight: 600,
            fontSize: Math.round(fontSize * 0.29),
            letterSpacing: "0.04em",
            color: taglineColor ?? color,
            opacity: 0.88,
            marginTop: 8,
          }}
        >
          {tagline}
        </div>
      )}
    </div>
  </div>
);

export const AppIconTile: React.FC<{
  icon: React.ReactNode;
  accent: string;
  size?: number;
  x: number;
  y: number;
  rot?: number;
  blur?: number;
  opacity?: number;
  scale?: number;
}> = ({
  icon,
  accent,
  size = 132,
  x,
  y,
  rot = 0,
  blur = 0,
  opacity = 1,
  scale = 1,
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: size,
      height: size,
      borderRadius: Math.round(size * 0.24),
      background: "#FFFFFF",
      border: "1.5px solid rgba(22,7,43,0.06)",
      boxShadow: `0 22px 44px rgba(38,14,88,0.12), inset 0 2px 4px rgba(255,255,255,0.9)`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: accent,
      transform: `translate(-50%, -50%) scale(${scale}) rotate(${rot}deg)`,
      filter: blur > 0 ? `blur(${blur}px)` : "none",
      opacity,
      pointerEvents: "none",
    }}
  >
    {icon}
  </div>
);
