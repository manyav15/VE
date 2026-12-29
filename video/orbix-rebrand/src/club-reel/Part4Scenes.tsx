import React from "react";
import { OrbixLogo } from "../components/OrbixLogo";
import {
  FONT_DISPLAY,
  FONT_SANS,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  easeOutQuart,
  lerp,
  prog,
} from "./motion";
import { OrbixLockup } from "./Shared";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/**
 * Scene 12 (66.80s - 74.00s):
 * Hard cut into deep royal purple radial spotlight.
 * 3D extruded glowing purple coin with white OrbixLogo.
 * 4 satellite discs pop out and rotate around: HOST / CHECK-IN / CERTIFY / TEAM.
 * Collapse back -> 3D Y-axis coin flip -> stretches horizontally into glowing ORBIX pill!
 */
export const Scene12RoyalCoin: React.FC<{ t: number }> = ({ t }) => {
  const lt = t - 66.8;
  const coinIn = easeOutBack(prog(lt, 0.0, 0.65), 1.3);

  const satOut = easeOutBack(prog(t, 67.6, 68.35), 1.25);
  const satIn = easeInOutCubic(prog(t, 69.3, 70.0));
  const satRadius = lerp(0, 385, Math.min(1, satOut)) * (1 - satIn);
  const satSpin = lerp(0, 120, prog(t, 67.8, 70.2));

  // 3D Y-axis coin flip (70.0s - 72.0s)
  const flipDeg = lerp(0, 360, easeInOutCubic(prog(t, 69.95, 71.75)));

  // Stretch coin into glowing horizontal capsule pill (72.1s - 73.2s)
  const stretchP = easeInOutCubic(prog(t, 72.1, 73.05));
  const liftTopP = easeInOutCubic(prog(t, 73.65, 74.05));

  const sats = [
    { label: "HOST", baseAngle: -90 },
    { label: "CHECK-IN", baseAngle: 0 },
    { label: "CERTIFY", baseAngle: 90 },
    { label: "TEAM", baseAngle: 180 },
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(circle at 50% 48%, #470E8F 0%, #24044C 52%, #0B0117 100%)",
        overflow: "hidden",
      }}
    >
      {/* Subtle Starfield Dots */}
      {Array.from({ length: 28 }).map((_, i) => {
        const sx = (i * 197 + 80) % 1080;
        const sy = (i * 313 + 110) % 1920;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: sx,
              top: sy,
              width: i % 4 === 0 ? 4 : 2.5,
              height: i % 4 === 0 ? 4 : 2.5,
              borderRadius: "50%",
              backgroundColor: "rgba(216,180,254,0.45)",
            }}
          />
        );
      })}

      {/* 4 Orbiting Satellite Discs */}
      {satRadius > 4 &&
        sats.map((s) => {
          const rad = ((s.baseAngle + satSpin) * Math.PI) / 180;
          const x = 540 + Math.cos(rad) * satRadius;
          const y = 960 + Math.sin(rad) * satRadius;
          return (
            <div
              key={s.label}
              style={{
                position: "absolute",
                left: x,
                top: y,
                width: 215,
                height: 215,
                borderRadius: "50%",
                transform: `translate(-50%, -50%) scale(${clamp01(satOut) * (1 - satIn * 0.5)})`,
                background:
                  "linear-gradient(145deg, #6D28D9 0%, #4C1D95 55%, #2E1065 100%)",
                border: "3px solid rgba(216,180,254,0.45)",
                boxShadow:
                  "0 0 42px rgba(139,92,246,0.55), inset 0 4px 12px rgba(255,255,255,0.28)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                fontFamily: FONT_SANS,
                fontWeight: 800,
                fontSize: 30,
                letterSpacing: "0.04em",
                color: "#FFFFFF",
              }}
            >
              {s.label}
            </div>
          );
        })}

      {/* Central 3D Coin -> Capsule Pill */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: lerp(960, 210, liftTopP),
          width: lerp(440, 680, stretchP),
          height: lerp(440, 146, stretchP),
          borderRadius: 999,
          transform: `translate(-50%, -50%) scale(${Math.max(0.01, coinIn * lerp(1, 0.72, liftTopP))}) perspective(1400px) rotateY(${flipDeg}deg)`,
          background:
            "linear-gradient(145deg, #9333EA 0%, #6D28D9 52%, #4C1D95 100%)",
          border: "5px solid rgba(233,213,255,0.68)",
          boxShadow:
            "0 0 80px rgba(147,51,234,0.62), inset 0 8px 24px rgba(255,255,255,0.34), inset 0 -10px 26px rgba(24,0,64,0.55)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: lerp(0, 26, stretchP),
          overflow: "hidden",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
          <OrbixLogo size={lerp(220, 88, stretchP)} color="#FFFFFF" />
        </div>
        {stretchP > 0.3 && (
          <div
            style={{
              fontFamily: FONT_SANS,
              fontWeight: 900,
              fontSize: 82,
              letterSpacing: "0.08em",
              color: "#FFFFFF",
              opacity: easeOutCubic(prog(stretchP, 0.32, 0.9)),
            }}
          >
            ORBIX
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Scene 13 (74.00s - 79.90s):
 * Pinned glowing ORBIX lockup at top.
 * 74.00 - 76.90: "THE COMPLETE CAMPUS / CLUB OPERATING SYSTEM"
 * 76.90 - 79.90: "EVENTS BEYOND / BOUNDARIES"
 */
export const Scene13Taglines: React.FC<{ t: number }> = ({ t }) => {
  const lt = t - 74.0;
  const line1In = easeOutQuart(prog(lt, 0.15, 0.85));
  const line1Out = easeInOutCubic(prog(t, 76.55, 77.05));
  const line2In = easeOutQuart(prog(t, 76.9, 77.6));

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(circle at 50% 42%, #3B097A 0%, #1D033D 58%, #090114 100%)",
        overflow: "hidden",
      }}
    >
      {/* Top Pinned Orbix Header Pill */}
      <div
        style={{
          position: "absolute",
          top: 150,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          alignItems: "center",
          gap: 20,
          padding: "20px 52px",
          borderRadius: 999,
          background: "linear-gradient(145deg, rgba(147,51,234,0.42), rgba(76,29,149,0.52))",
          border: "2.5px solid rgba(233,213,255,0.45)",
          boxShadow: "0 0 42px rgba(147,51,234,0.38)",
        }}
      >
        <OrbixLogo size={62} color="#FFFFFF" />
        <div
          style={{
            fontFamily: FONT_SANS,
            fontWeight: 900,
            fontSize: 54,
            letterSpacing: "0.08em",
            color: "#FFFFFF",
          }}
        >
          ORBIX
        </div>
      </div>

      {/* Headline 1 */}
      {t < 77.15 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 60px",
            textAlign: "center",
            opacity: line1In * (1 - line1Out),
            transform: `translateX(${lerp(0, -140, line1Out)}px) translateY(${lerp(36, 0, line1In)}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 80,
              lineHeight: 1.04,
              letterSpacing: "0.02em",
              color: "#FFFFFF",
            }}
          >
            THE COMPLETE CAMPUS
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 94,
              lineHeight: 1.02,
              letterSpacing: "0.02em",
              background: "linear-gradient(90deg, #E9D5FF 0%, #A855F7 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginTop: 12,
            }}
          >
            CLUB OPERATING
            <br />
            SYSTEM
          </div>
        </div>
      )}

      {/* Headline 2 */}
      {t >= 76.85 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 60px",
            textAlign: "center",
            opacity: line2In,
            transform: `translateX(${lerp(140, 0, line2In)}px)`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 96,
              lineHeight: 1.02,
              letterSpacing: "0.02em",
              color: "#FFFFFF",
            }}
          >
            EVENTS BEYOND
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 156,
              lineHeight: 0.96,
              letterSpacing: "0.02em",
              background: "linear-gradient(90deg, #F3E8FF 0%, #A855F7 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginTop: 8,
            }}
          >
            BOUNDARIES
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * Scene 14 (79.90s - 86.92s):
 * Bright white studio sweep with giant rotated embossed 3D white OrbixLogo + ORBIX.
 * -> Resolves cleanly to purple OrbixLockup + "Campus Clubs, Unified."
 * -> Slides slightly up revealing:
 *    theorbix.world
 *    theorbixworld@gmail.com
 *    +91 98385 68742
 *    PAN-COLLEGE | PAN-COUNTRY | PAN-GLOBE
 *    @theorbixworld
 */
export const Scene14FinaleCard: React.FC<{ t: number }> = ({ t }) => {
  const lt = t - 79.9;
  const sweepOut = easeInOutCubic(prog(t, 81.45, 82.05));
  const sweepX = lerp(-260, 220, prog(lt, 0.0, 2.0));
  const logoIn = easeOutBack(prog(t, 81.75, 82.45), 1.2);
  const shiftUp = easeInOutCubic(prog(t, 82.75, 83.45));
  const contactIn = easeOutQuart(prog(t, 82.95, 83.65));

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(circle at 50% 44%, #FFFFFF 0%, #F5F2FB 70%, #EAE4F6 100%)",
        overflow: "hidden",
      }}
    >
      {/* Subtle Light Rays Behind Logo */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: lerp(960, 620, shiftUp),
          transform: "translate(-50%, -50%)",
          width: 1400,
          height: 1400,
          borderRadius: "50%",
          background:
            "repeating-conic-gradient(from 0deg, rgba(124,58,237,0.05) 0deg 12deg, transparent 12deg 24deg)",
          WebkitMaskImage:
            "radial-gradient(circle, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 70%)",
          maskImage:
            "radial-gradient(circle, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 70%)",
          opacity: easeOutCubic(prog(t, 81.7, 82.5)),
        }}
      />

      {/* Embossed 3D White Sweeping Logo & Wordmark */}
      {t < 82.2 && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: `translate(-50%, -50%) translateX(${sweepX}px) rotate(-18deg) scale(${lerp(1.45, 1.15, sweepOut)})`,
            opacity: 1 - sweepOut,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
            filter:
              "drop-shadow(18px 26px 28px rgba(45,16,95,0.22)) drop-shadow(-8px -8px 18px rgba(255,255,255,0.95))",
          }}
        >
          <OrbixLogo size={680} color="#F8F7FC" />
          <div
            style={{
              fontFamily: FONT_SANS,
              fontWeight: 900,
              fontSize: 220,
              letterSpacing: "0.08em",
              color: "#F3F1FA",
              lineHeight: 0.9,
              textShadow:
                "0 10px 24px rgba(45,16,95,0.18), 0 -4px 10px rgba(255,255,255,0.95)",
            }}
          >
            ORBIX
          </div>
        </div>
      )}

      {/* Final Crisp Brand Lockup */}
      {t >= 81.65 && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: lerp(960, 620, shiftUp),
            transform: `translate(-50%, -50%) scale(${Math.max(0.01, logoIn * lerp(1.0, 0.94, shiftUp))})`,
            opacity: clamp01(logoIn),
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <OrbixLockup
            logoSize={250}
            fontSize={124}
            color="#5B14B8"
            tagline="Campus Clubs, Unified."
            taglineColor="#2E1547"
            gap={26}
          />
        </div>
      )}

      {/* Contact & Scope CTA Block */}
      {t >= 82.9 && (
        <div
          style={{
            position: "absolute",
            left: 72,
            right: 72,
            top: 1090,
            textAlign: "center",
            opacity: contactIn,
            transform: `translateY(${lerp(42, 0, contactIn)}px)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 64,
              fontWeight: 900,
              color: "#1B0733",
              letterSpacing: "-0.02em",
            }}
          >
            theorbix.world
          </div>

          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 40,
              fontWeight: 700,
              color: "#3F127A",
            }}
          >
            +91 98385 68742
          </div>

          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 34,
              fontWeight: 600,
              color: "#4B3A63",
            }}
          >
            theorbixworld@gmail.com
          </div>

          <div
            style={{
              marginTop: 76,
              padding: "20px 38px",
              borderRadius: 999,
              backgroundColor: "#5B14B8",
              color: "#FFFFFF",
              fontFamily: FONT_DISPLAY,
              fontSize: 34,
              letterSpacing: "0.06em",
              boxShadow: "0 18px 40px rgba(91,20,184,0.28)",
            }}
          >
            PAN-COLLEGE &nbsp;|&nbsp; PAN-COUNTRY &nbsp;|&nbsp; PAN-GLOBE
          </div>

          <div
            style={{
              marginTop: 18,
              fontFamily: FONT_SANS,
              fontSize: 28,
              fontWeight: 700,
              color: "#6B5B82",
              letterSpacing: "0.04em",
            }}
          >
            @theorbixworld &nbsp;•&nbsp; @vineet_chandelk06
          </div>
        </div>
      )}
    </div>
  );
};
